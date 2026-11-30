export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const input = await readInput(event, categoryInput)
  const slug = input.slug || slugify(input.name)
  if (!slug) throw createError({ statusCode: 400, data: { fields: ['slug'] } })
  const { data, error } = await client.from('categories').insert({ ...input, slug }).select('id').single()
  if (error) dbError(error)
  return data
})
