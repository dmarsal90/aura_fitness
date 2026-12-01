export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('categories').delete().eq('id', routeId(event)).select('id')
  if (error) dbError(error)
  if (!data.length) throw createError({ statusCode: 404 })
  return { deleted: true }
})
