import { z } from 'zod'

const gallery = z.object({ images: z.array(z.strictObject({ id: z.uuid(), alt: z.string().trim().max(200) })).max(10) })

export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const product = routeId(event)
  const { images } = await readInput(event, gallery)
  const { error } = await client.rpc('arrange_product_images', { p_product: product, p_items: images })
  if (error) dbError(error)
  return { ok: true }
})
