export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('product_variants').select(VARIANT_COLUMNS).eq('product_id', routeId(event)).order('created_at')
  if (error) dbError(error)
  return (data as unknown as VariantRow[]).map(toVariant)
})
