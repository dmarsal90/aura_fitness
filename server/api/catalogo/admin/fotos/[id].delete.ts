export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.rpc('remove_product_image', { p_image: routeId(event) })
  if (error) dbError(error)
  if (data) await deletePhoto(event, data as string)
  return { ok: true }
})
