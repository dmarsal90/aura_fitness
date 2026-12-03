export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('access_requests').select('id, name, email, status, created_at').order('created_at', { ascending: false }).limit(50)
  if (error) dbError(error)
  return (data ?? []).map(({ id, name, email, status, created_at }) => ({ id: id as string, name: name as string, email: email as string, status: status as string, created_at: created_at as string }))
})
