import type { H3Event } from 'h3'

type Bucket = {
  put: (key: string, value: Uint8Array, options: { httpMetadata: { contentType: string } }) => Promise<unknown>
  get: (key: string) => Promise<{ arrayBuffer: () => Promise<ArrayBuffer>, httpMetadata?: { contentType?: string } } | null>
  delete: (key: string) => Promise<void>
}

export function mediaBucket(event: H3Event): Bucket {
  const bucket = (event.context.cloudflare?.env as { MEDIA_BUCKET?: Bucket } | undefined)?.MEDIA_BUCKET
  if (!bucket) throw createError({ statusCode: 503, statusMessage: 'Storage unavailable' })
  return bucket
}

export const mediaUrl = (key: string) => `/media/${key}`
