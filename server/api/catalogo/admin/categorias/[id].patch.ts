export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const id = routeId(event)
  const { updated_at, ...input } = await readInput(event, categoryInput.extend({ updated_at: version }))
  const slug = input.slug || slugify(input.name)
  if (!slug) throw createError({ statusCode: 400, data: { fields: ['slug'] } })
  const { data, error } = await client.from('categories').update({ ...input, slug }).eq('id', id).eq('updated_at', updated_at).select('id')
  if (error) dbError(error)
  if (!data.length) throw createError({ statusCode: 409, data: { reason: 'changed' } })
  return { id }
})
