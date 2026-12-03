export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!email || !password || email.length > 254 || password.length > 200) throw createError({ statusCode: 400 })

  const key = `login:${clientIp(event)}:${email}`
  const who = maskEmail(email)
  if (!await withinRate(event, 'login') || !takeAttempt(key)) {
    logEvent(event, 'warn', 'login_blocked', { email: who })
    throw createError({ statusCode: 429 })
  }

  const client = supabaseFor(event)
  const { error } = await client.auth.signInWithPassword({ email, password })
  if (error) {
    logEvent(event, error.status && error.status < 500 ? 'warn' : 'error', 'login_failed', { email: who, reason: 'credentials', status: error.status })
    throw createError({ statusCode: error.status && error.status < 500 ? 401 : 503 })
  }

  // Same answer for a wrong password and for an account that is not an admin.
  const { stage } = await adminSession(client)
  if (stage === 'anonymous') {
    await client.auth.signOut({ scope: 'local' })
    logEvent(event, 'warn', 'login_failed', { email: who, reason: 'not_admin' })
    throw createError({ statusCode: 401 })
  }
  clearAttempts(key)
  logEvent(event, 'info', 'login_password_ok', { email: who, stage })
  return { stage }
})
