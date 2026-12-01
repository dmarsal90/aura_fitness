export default defineEventHandler(async (event) => {
  const client = storeClient(event)
  const slug = getRouterParam(event, 'slug') ?? ''
  if (!client || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw createError({ statusCode: 404 })
  const { data, error } = await client.from('products').select(PUBLIC_PRODUCT_COLUMNS).eq('slug', slug).eq('status', 'published').maybeSingle()
  if (error) dbError(error)
  const product = data ? toStoreProduct(data as unknown as PublicProductRow) : null
  if (!product?.variants.length) throw createError({ statusCode: 404 })
  return product
})
