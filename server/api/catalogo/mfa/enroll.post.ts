export default defineEventHandler(async (event) => {
  const client = supabaseFor(event)
  const { stage, user } = await adminSession(client)
  if (stage !== 'enroll' || !user) throw createError({ statusCode: 401 })

  // An abandoned enrolment would block the new one.
  for (const factor of user.factors ?? []) {
    if (factor.status === 'unverified') await client.auth.mfa.unenroll({ factorId: factor.id })
  }
  const { data, error } = await client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'AURA', issuer: 'AURA' })
  if (error) throw createError({ statusCode: 503 })
  return { qr: data.totp.qr_code, secret: data.totp.secret }
})
