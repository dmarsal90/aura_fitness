import { z } from 'zod'

export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const id = routeId(event)
  const body = await readBody(event)
  const meta = z.object({ product_id: z.uuid(), updated_at: version }).safeParse(body)
  if (!meta.success) throw createError({ statusCode: 400 })
  const { product_id, updated_at, ...rest } = body
  const input = variantInput.safeParse(rest)
  if (!input.success) throw createError({ statusCode: 400 })
  const { error } = await client.rpc('save_variant', saveVariantArgs(meta.data.product_id, id, input.data, meta.data.updated_at))
  if (error) dbError(error)
  return { saved: true }
})
