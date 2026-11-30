export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const product = routeId(event)
  // An image content type cannot be sent cross-site without a preflight.
  if (!/^image\/(webp|jpeg)$/.test(getRequestHeader(event, 'content-type') ?? '')) throw createError({ statusCode: 415 })
  if (!(Number(getRequestHeader(event, 'content-length')) <= MAX_PHOTO_BYTES)) throw createError({ statusCode: 413 })
  const body = await readRawBody(event, false)
  const photo = body && inspectPhoto(new Uint8Array(body))
  if (!photo) throw createError({ statusCode: 400 })

  const digest = await crypto.subtle.digest('SHA-256', new Uint8Array(photo.bytes))
  const sha = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('')
  const key = `products/${sha}.${photo.ext}`
  // shortcut: if the database refuses, the file stays in the bucket unused; add a cleanup job with the quota alerts.
  await mediaBucket(event).put(key, photo.bytes, { httpMetadata: { contentType: photo.type } })
  const { data, error } = await client.rpc('add_product_image', {
    p_product: product, p_key: key, p_sha: sha, p_type: photo.type, p_bytes: photo.bytes.length, p_width: photo.width, p_height: photo.height,
  })
  if (error) dbError(error)
  return { id: data as string }
})
