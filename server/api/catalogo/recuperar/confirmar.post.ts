import { z } from 'zod'

const input = z.strictObject({ token_hash: z.string().min(20).max(200) })

/** Spends the emailed link. The session it opens still needs the second factor. */
export default defineEventHandler(async (event) => {
  const { token_hash } = await readInput(event, input)
  if (!await withinRate(event, 'recover-link') || !takeAttempt(`recover-link:${clientIp(event)}`)) throw createError({ statusCode: 429 })
  const client = supabaseFor(event)
  const { error } = await client.auth.verifyOtp({ type: 'recovery', token_hash })
  if (error) throw createError({ statusCode: error.status && error.status < 500 ? 401 : 503 })
  const { stage } = await adminSession(client)
  if (stage === 'anonymous') {
    await client.auth.signOut({ scope: 'local' })
    throw createError({ statusCode: 401 })
  }
  return { stage }
})
