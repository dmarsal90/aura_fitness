export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('products').select('id, name, slug, description, category_id, audience, featured, low_stock_threshold, status, updated_at').eq('id', routeId(event)).maybeSingle()
  if (error) dbError(error)
  if (!data) throw createError({ statusCode: 404 })
  return data as ProductDetail
})
