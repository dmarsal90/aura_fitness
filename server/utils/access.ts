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
  if (stage !== 'ready' || !user) {
    logEvent(event, 'warn', 'admin_denied', { stage })
    throw createError({ statusCode: 401 })
  }
  return user.id
}

/** Mail failures are logged, never thrown: the request is already saved and shows in the panel. */
export async function notifyAdmins(event: H3Event, service: ReturnType<typeof serviceClient>, name: string, email: string) {
  const { resendKey, mailFrom } = useRuntimeConfig(event)
  if (!resendKey || !mailFrom) return logEvent(event, 'error', 'access_mail_not_configured')
  const { data: admins, error } = await service.from('admin_users').select('user_id')
  if (error) return logEvent(event, 'error', 'admin_list_failed', { code: error.code })
  const found = await Promise.all((admins ?? []).map(async ({ user_id }) => (await service.auth.admin.getUserById(user_id)).data.user?.email))
  const to = found.filter((address): address is string => Boolean(address))
  if (!to.length) return
  // Never from request headers: the form is public, so a forged Host would poison the link.
  const base = siteUrl(event)
  if (!base) return logEvent(event, 'error', 'access_mail_no_site_url')
  const url = `${base}/catalogo/panel/solicitudes`
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    // Fixed subject: the requester's text only goes into the escaped body.
    body: JSON.stringify({ from: mailFrom, to: to.slice(0, 50), subject: 'Solicitud de acceso al panel de AURA', html: accessRequestMail(name, email, url) }),
  }).catch(() => null)
  if (!response?.ok) logEvent(event, 'error', 'access_mail_failed', { status: response?.status })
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

export async function logDecision(event: H3Event, service: ReturnType<typeof serviceClient>, by: string, action: 'access_approved' | 'access_rejected') {
  const { error } = await service.from('audit_log').insert({ actor_id: by, action })
  if (error) logEvent(event, 'error', 'audit_log_failed', { action, code: error.code })
  else logEvent(event, 'info', action, { actor: by })
}
