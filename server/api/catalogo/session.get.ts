export default defineEventHandler(async (event) => {
  const { stage, user } = await adminSession(supabaseFor(event))
  return { stage, email: user?.email ?? null }
})
