import type { H3Event } from 'h3'

// Photos live in the MEDIA_BUCKET R2 bucket (binding in wrangler.jsonc), emulated by `nuxt dev` and `wrangler dev`.
// Names are content hashes; the small copy of a photo is the same name plus -480.
export const PHOTO_KEY = /^products\/([0-9a-f]{64})(-480)?\.(webp|jpg)$/
export const thumbKey = (key: string) => key.replace(/(\.\w+)$/, '-480$1')

type Bucket = {
  put: (key: string, value: Uint8Array, options: { httpMetadata: { contentType: string } }) => Promise<unknown>
  get: (key: string) => Promise<{ body: ReadableStream, size: number, httpEtag: string, httpMetadata?: { contentType?: string } } | null>
  delete: (keys: string[]) => Promise<void>
}

export function mediaBucket(event: H3Event) {
  const bucket = (event.context.cloudflare?.env as { MEDIA_BUCKET?: Bucket } | undefined)?.MEDIA_BUCKET
  if (!bucket) throw createError({ statusCode: 503, statusMessage: 'Storage unavailable' })
  return bucket
}

export async function savePhoto(event: H3Event, key: string, bytes: Uint8Array, contentType: string) {
  if (!PHOTO_KEY.test(key)) throw createError({ statusCode: 400 })
  await mediaBucket(event).put(key, bytes, { httpMetadata: { contentType } })
}

/** Removes the photo and its small copy; deleting what is not there is not an error. */
export const deletePhoto = (event: H3Event, key: string) => {
  if (!PHOTO_KEY.test(key)) throw createError({ statusCode: 400 })
  return mediaBucket(event).delete([key, thumbKey(key)])
}
