export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('categories').select('id, name, slug, description, status, sort_order, low_stock_threshold, updated_at, products(count)').order('sort_order').order('name')
  if (error) dbError(error)
  return (data as unknown as CategoryRow[]).map(({ products, ...category }) => ({ ...category, productCount: products[0]?.count ?? 0 }))
})
