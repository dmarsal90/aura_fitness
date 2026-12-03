import { z } from 'zod'

const input = z.strictObject({ email: z.string().trim().toLowerCase().max(254).pipe(z.email()) })

export default defineEventHandler(async (event) => {
  const { email } = await readInput(event, input)
  if (!await withinRate(event, 'recover') || !takeAttempt(`recover:${clientIp(event)}`)) {
    logEvent(event, 'warn', 'recovery_blocked', { email: maskEmail(email) })
    throw createError({ statusCode: 429 })
  }
  // Same answer whether or not the account exists, so addresses cannot be probed.
  const { error } = await supabaseFor(event).auth.resetPasswordForEmail(email)
  if (error) logEvent(event, 'error', 'recovery_email_failed', { status: error.status, code: error.code })
  else logEvent(event, 'info', 'recovery_requested', { email: maskEmail(email) })
  return { ok: true }
})
