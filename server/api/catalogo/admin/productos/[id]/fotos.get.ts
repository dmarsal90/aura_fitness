export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const id = routeId(event)
  const { data, error } = await client.from('product_images').select('id, alt_text, media_assets(object_key)').eq('product_id', id).order('sort_order').order('id')
  if (error) dbError(error)
  const photos = (data as unknown as { id: string, alt_text: string, media_assets: { object_key: string } }[])
    .map(image => ({ id: image.id, alt: image.alt_text, url: mediaUrl(image.media_assets.object_key), sample: false }))
  if (photos.length) return photos

  // What the list and the shop show for a demo product without uploads; it cannot be edited.
  const { data: product, error: productError } = await client.from('products').select('slug, name').eq('id', id).maybeSingle()
  if (productError) dbError(productError)
  return product ? demoImages(product.slug, product.name).map(image => ({ id: image.id, alt: image.alt, url: image.url, sample: true })) : []
})
