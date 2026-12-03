import { z } from 'zod'

const input = z.strictObject({ password: z.string().min(12).max(72) })

export default defineEventHandler(async (event) => {
  const client = supabaseFor(event)
  const { stage } = await adminSession(client)
  // 'verify' has a second factor it has not shown yet; the email alone must not be enough.
  if (stage !== 'ready' && stage !== 'enroll') throw createError({ statusCode: 401 })
  const { password } = await readInput(event, input)

  const { error } = await client.auth.updateUser({ password })
  if (error) {
    logEvent(event, 'warn', 'password_change_failed', { reason: error.code, status: error.status })
    throw createError({ statusCode: error.status && error.status < 500 ? 422 : 503, data: { reason: error.code } })
  }
  logEvent(event, 'info', 'password_changed', { stage })
  if (stage === 'ready') {
    const logged = await client.rpc('log_admin_event', { event: 'password_changed' })
    if (logged.error) logEvent(event, 'error', 'audit_log_failed', { action: 'password_changed', code: logged.error.code })
  }
  // Every session ends, including any the old password opened.
  const out = await client.auth.signOut({ scope: 'global' })
  if (out.error) logEvent(event, 'error', 'signout_after_password_failed', { code: out.error.code })
  return { ok: true }
})
