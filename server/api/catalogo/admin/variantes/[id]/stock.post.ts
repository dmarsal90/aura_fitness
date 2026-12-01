export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const id = routeId(event)
  const input = await readInput(event, stockInput)
  const { data, error } = await client.rpc('adjust_stock', { p_variant: id, p_delta: input.delta, p_reason: input.reason, p_note: input.note, p_key: input.key })
  if (error) dbError(error)
  return { stock: data as number }
})
