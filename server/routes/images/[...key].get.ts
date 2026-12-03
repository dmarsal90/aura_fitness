// Serves photos from R2. A photo of a product that is not published is only for a signed-in administrator.
// shortcut: one database lookup per image request; cache published photos at the edge if the traffic grows.
export default defineEventHandler(async (event) => {
  const match = PHOTO_KEY.exec(getRouterParam(event, 'key') ?? '')
  if (!match) throw createError({ statusCode: 404 })
  const key = match[0]
  const bucket = mediaBucket(event)

  const client = storeClient(event)
  let published = false
  if (client) {
    // Anonymous on purpose: the policies only let it see photos linked to a product it can see.
    // The large photo's name is looked up, whether this is it or its small copy.
    const { data, error } = await client.from('media_assets').select('id, product_images!inner(id)').eq('object_key', `products/${match[1]}.${match[3]}`).limit(1)
    if (error) throw createError({ statusCode: 503 })
    published = Boolean(data?.length)
  }
  if (!published && (await adminSession(supabaseFor(event))).stage !== 'ready') throw createError({ statusCode: 404 })

  const object = await bucket.get(key)
  if (!object) throw createError({ statusCode: 404 })
  setResponseHeaders(event, {
    'Content-Type': object.httpMetadata?.contentType ?? 'application/octet-stream',
    'Content-Length': String(object.size),
    'ETag': object.httpEtag,
    'Cache-Control': published ? 'public, max-age=31536000, immutable' : 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  return object.body
})
