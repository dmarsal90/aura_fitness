export default defineEventHandler(async (event) => {
  const client = supabaseFor(event)
  const { stage } = await adminSession(client)
  if (stage === 'ready') {
    const logged = await client.rpc('log_admin_event', { event: 'logout' })
    if (logged.error) console.error('audit log failed', 'logout', logged.error.code)
  }
  const { error } = await client.auth.signOut({ scope: 'local' })
  if (error) throw createError({ statusCode: 503 })
  return { stage: 'anonymous' }
})
