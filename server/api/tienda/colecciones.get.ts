export default defineEventHandler(async (event) => {
  const client = storeClient(event)
  if (!client) return []
  // Row security leaves out links to products the public cannot see.
  const { data, error } = await client.from('collections').select('slug, name, description, product_collections(product_id)').eq('status', 'published').order('sort_order').order('name').limit(12)
  if (error) dbError(error)
  return (data as unknown as { slug: string, name: string, description: string, product_collections: unknown[] }[])
    .map(({ product_collections, ...collection }) => ({ ...collection, count: product_collections.length }))
    .filter(collection => collection.count)
})
