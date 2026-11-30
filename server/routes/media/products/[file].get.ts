export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, 'file') ?? ''
  if (!/^[0-9a-f]{64}\.(webp|jpg)$/.test(file)) throw createError({ statusCode: 404 })
  const key = `products/${file}`

  // Anonymous row security only returns photos of published products; anything else needs the admin.
  const shop = storeClient(event)
  const { data } = shop ? await shop.from('product_images').select('id, media_assets!inner(object_key)').eq('media_assets.object_key', key).limit(1) : { data: null }
  const isPublic = Boolean(data?.length)
  if (!isPublic) await requireAdmin(event).catch(() => { throw createError({ statusCode: 404 }) })

  const object = await mediaBucket(event).get(key)
  if (!object) throw createError({ statusCode: 404 })
  setHeaders(event, {
    'Content-Type': file.endsWith('.webp') ? 'image/webp' : 'image/jpeg',
    'Cache-Control': isPublic ? 'public, max-age=3600' : 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  return new Uint8Array(await object.arrayBuffer())
})
