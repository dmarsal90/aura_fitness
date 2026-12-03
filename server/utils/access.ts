import { createClient } from '@supabase/supabase-js'
import type { H3Event } from 'h3'

/** Bypasses row security: only the access-request routes use it, after checking who is asking. */
export function serviceClient(event: H3Event) {
  const { supabaseUrl, supabaseServiceKey } = useRuntimeConfig(event)
  if (!supabaseUrl || !supabaseServiceKey) throw createError({ statusCode: 503, statusMessage: 'Service unavailable' })
  return createClient(supabaseUrl, supabaseServiceKey, { auth: { persistSession: false, autoRefreshToken: false } })
}

/** The signed-in admin (past the second factor) who is deciding. */
export async function approver(event: H3Event) {
  const { stage, user } = await adminSession(supabaseFor(event))
  if (stage !== 'ready' || !user) throw createError({ statusCode: 401 })
  return user.id
}

/** Mail failures are logged, never thrown: the request is already saved and shows in the panel. */
export async function notifyAdmins(event: H3Event, service: ReturnType<typeof serviceClient>, name: string, email: string) {
  const { resendKey, mailFrom } = useRuntimeConfig(event)
  if (!resendKey || !mailFrom) return console.error('access request mail is not configured')
  const { data: admins, error } = await service.from('admin_users').select('user_id')
  if (error) return console.error('could not read the admin list', error.code)
  const found = await Promise.all((admins ?? []).map(async ({ user_id }) => (await service.auth.admin.getUserById(user_id)).data.user?.email))
  const to = found.filter((address): address is string => Boolean(address))
  if (!to.length) return
  // Never from request headers: the form is public, so a forged Host would poison the link.
  const base = siteUrl(event)
  if (!base) return console.error('NUXT_PUBLIC_SITE_URL is not set: access request mail not sent')
  const url = `${base}/catalogo/panel/solicitudes`
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    // Fixed subject: the requester's text only goes into the escaped body.
    body: JSON.stringify({ from: mailFrom, to: to.slice(0, 50), subject: 'Solicitud de acceso al panel de AURA', html: accessRequestMail(name, email, url) }),
  }).catch(() => null)
  if (!response?.ok) console.error('access request mail failed', response?.status)
}

/** Takes a pending request so two admins cannot decide the same one. */
export async function claimRequest(service: ReturnType<typeof serviceClient>, id: string, status: 'approved' | 'rejected', by: string) {
  const { data, error } = await service.from('access_requests')
    .update({ status, decided_by: by, decided_at: new Date().toISOString() })
    .eq('id', id).eq('status', 'pending').select('email').maybeSingle()
  if (error) throw createError({ statusCode: 503 })
  if (!data) throw createError({ statusCode: 409, data: { reason: 'decided' } })
  return data.email as string
}

export async function logDecision(service: ReturnType<typeof serviceClient>, by: string, action: 'access_approved' | 'access_rejected') {
  const { error } = await service.from('audit_log').insert({ actor_id: by, action })
  if (error) console.error('audit log write failed', error.code)
}
