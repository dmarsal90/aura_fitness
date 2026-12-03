export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const { data, error } = await client.from('product_images').select('id, alt_text, media_assets(object_key, thumb_key)').eq('product_id', routeId(event)).order('sort_order').order('id')
  if (error) dbError(error)
  return (data as unknown as { id: string, alt_text: string, media_assets: { object_key: string, thumb_key: string | null } }[])
    .map(image => ({ id: image.id, alt: image.alt_text, url: mediaUrl(image.media_assets.object_key), thumb: image.media_assets.thumb_key ? mediaUrl(image.media_assets.thumb_key) : undefined }))
})
