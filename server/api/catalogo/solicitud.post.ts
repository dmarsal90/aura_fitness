import { z } from 'zod'

const input = z.strictObject({
  name: z.string().trim().min(1).max(80).regex(/^[^\p{Cc}]+$/u),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
})
// Bounds the mail an anonymous visitor can cause: past this, requests wait until an admin decides.
const MAX_PENDING = 20

export default defineEventHandler(async (event) => {
  const { name, email } = await readInput(event, input)
  if (!await withinRate(event, 'access-request') || !takeAttempt(`access-request:${clientIp(event)}`)) throw createError({ statusCode: 429 })
  const service = serviceClient(event)
  const { count, error } = await service.from('access_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending')
  if (error) throw createError({ statusCode: 503 })
  if ((count ?? 0) < MAX_PENDING) {
    const saved = await service.from('access_requests').insert({ name, email })
    if (!saved.error) await notifyAdmins(event, service, name, email)
    else if (saved.error.code !== '23505') console.error('access request not saved', saved.error.code)
  }
  // Same answer for a new, repeated, rejected or capped request, so addresses cannot be probed.
  return { ok: true }
})
