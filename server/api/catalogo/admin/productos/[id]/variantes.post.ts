export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const productId = routeId(event)
  const input = await readInput(event, variantInput)
  const { error } = await client.rpc('save_variant', saveVariantArgs(productId, null, input, null))
  if (error) dbError(error)
  return { saved: true }
})
