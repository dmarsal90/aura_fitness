// shortcut: every published product in one response; paginate in the database before passing a few hundred.
export default defineEventHandler(async (event) => {
  const client = storeClient(event)
  // No database configured yet: the shop shows "being prepared".
  if (!client) return []
  const { data, error } = await client.from('products').select(PUBLIC_PRODUCT_COLUMNS).eq('status', 'published').order('published_at', { ascending: false }).limit(500)
  if (error) dbError(error)
  return (data as unknown as PublicProductRow[]).map(toStoreProduct).filter(product => product.variants.length)
})
