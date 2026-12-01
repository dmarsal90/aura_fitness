import { createServerClient } from '@supabase/ssr'
import type { H3Event } from 'h3'

// One client per request: sharing it would leak one session into another.
export function supabaseFor(event: H3Event) {
  const { supabaseUrl, supabaseKey } = useRuntimeConfig(event)
  if (!supabaseUrl || !supabaseKey) throw createError({ statusCode: 503, statusMessage: 'Service unavailable' })
  return createServerClient(supabaseUrl, supabaseKey, {
    cookieOptions: { name: 'aura-admin', httpOnly: true, sameSite: 'strict', secure: !import.meta.dev, path: '/' },
    cookies: {
      getAll: () => Object.entries(parseCookies(event)).map(([name, value]) => ({ name, value: value ?? '' })),
      setAll: cookies => cookies.forEach(({ name, value, options }) => setCookie(event, name, value, options)),
    },
  })
}

/** Checked against the Auth server on every call, so a revoked or removed admin loses access. */
export async function adminSession(client: ReturnType<typeof supabaseFor>) {
  const anonymous = { stage: 'anonymous' as const, user: null }
  const { data: { user } } = await client.auth.getUser()
  if (!user) return anonymous
  const { data: listed, error } = await client.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle()
  if (error) throw createError({ statusCode: 503, statusMessage: 'Service unavailable' })
  if (!listed) return anonymous
  const factor = user.factors?.find(item => item.factor_type === 'totp' && item.status === 'verified')
  const { data } = await client.auth.mfa.getAuthenticatorAssuranceLevel()
  return { stage: adminStage(Boolean(factor), data?.currentLevel), user }
}

export function clientIp(event: H3Event) {
  return getRequestHeader(event, 'cf-connecting-ip') ?? getRequestIP(event) ?? 'unknown'
}

// shortcut: Cloudflare counts per location and approximately, and `nuxt dev` has no binding; use a Durable Object if abuse gets through.
export async function withinRate(event: H3Event, scope: string) {
  const limiter = (event.context.cloudflare?.env as { RATE_LIMITER?: { limit: (options: { key: string }) => Promise<{ success: boolean }> } } | undefined)?.RATE_LIMITER
  return !limiter || (await limiter.limit({ key: `${scope}:${clientIp(event)}` })).success
}
