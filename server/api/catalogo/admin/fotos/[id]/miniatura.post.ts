export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const id = routeId(event)
  if (!/^image\/(webp|jpeg)$/.test(getRequestHeader(event, 'content-type') ?? '')) throw createError({ statusCode: 415 })
  if (!(Number(getRequestHeader(event, 'content-length')) <= MAX_THUMB_BYTES)) throw createError({ statusCode: 413 })
  const body = await readRawBody(event, false)
  const photo = body && inspectPhoto(new Uint8Array(body), { bytes: MAX_THUMB_BYTES, edge: THUMB_EDGE })
  if (!photo) throw createError({ statusCode: 400 })

  const { data, error } = await client.from('product_images').select('media_assets(object_key)').eq('id', id).maybeSingle()
  if (error) dbError(error)
  const base = (data as unknown as { media_assets: { object_key: string } } | null)?.media_assets.object_key
  if (!base) throw createError({ statusCode: 404 })
  const key = thumbKey(base)
  // Same format as the large photo, so the name the database expects stays valid.
  if (!key.endsWith(`.${photo.ext}`)) throw createError({ statusCode: 400 })
  await savePhoto(event, key, photo.bytes, photo.type)
  const saved = await client.rpc('set_product_image_thumb', { p_image: id, p_key: key })
  if (saved.error) dbError(saved.error)
  return { ok: true }
})
