export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const code = typeof body?.code === 'string' ? body.code.trim() : ''
  if (!/^\d{6}$/.test(code)) throw createError({ statusCode: 400 })

  const client = supabaseFor(event)
  const { stage, user } = await adminSession(client)
  if (!user || (stage !== 'enroll' && stage !== 'verify')) throw createError({ statusCode: 401 })

  const wanted = stage === 'enroll' ? 'unverified' : 'verified'
  const factor = user.factors?.find(item => item.factor_type === 'totp' && item.status === wanted)
  if (!factor) throw createError({ statusCode: 409 })

  const key = `code:${user.id}`
  if (!await withinRate(event, 'code') || !takeAttempt(key)) throw createError({ statusCode: 429 })
  const { error } = await client.auth.mfa.challengeAndVerify({ factorId: factor.id, code })
  if (error) throw createError({ statusCode: 401 })
  clearAttempts(key)

  for (const action of stage === 'enroll' ? ['mfa_enrolled', 'login'] : ['login']) {
    const logged = await client.rpc('log_admin_event', { event: action })
    if (logged.error) console.error('audit log failed', action, logged.error.code)
  }
  return { stage: 'ready' }
})
