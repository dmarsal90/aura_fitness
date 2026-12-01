import { z } from 'zod'

const interest = z.strictObject({
  key: z.uuid(),
  kind: z.enum(['interest', 'restock']),
  source: z.enum(['product', 'selection']),
  items: z.array(z.strictObject({ variant_id: z.uuid(), quantity: z.number().int().min(1).max(99) })).min(1).max(20),
})

export default defineEventHandler(async (event) => {
  // Before reading the body; the database keeps its own overall per-minute limit.
  if (!await withinRate(event, 'interest')) throw createError({ statusCode: 429 })
  const input = await readInput(event, interest)
  const client = storeClient(event)
  if (!client) throw createError({ statusCode: 503 })
  const { error } = await client.rpc('record_interest', { p_key: input.key, p_kind: input.kind, p_source: input.source, p_items: input.items })
  if (error?.code === 'AU007') throw createError({ statusCode: 429 })
  if (error) dbError(error)
  return { ok: true }
})
