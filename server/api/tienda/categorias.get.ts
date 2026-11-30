export default defineEventHandler(async (event) => {
  const client = storeClient(event)
  if (!client) return []
  const { data, error } = await client.from('categories').select('slug, name').eq('status', 'published').order('sort_order').order('name').limit(50)
  if (error) dbError(error)
  return data as { slug: string, name: string }[]
})
