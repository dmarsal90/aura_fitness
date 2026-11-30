import { mkdir, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// shortcut: photos live in public/images (ignored by git) until the owner chooses a storage. Only works
// on the local dev server, and anyone with the address can open a draft's photo. Replace before deploying.
function photoPath(key: string) {
  if (!import.meta.dev) throw createError({ statusCode: 503, statusMessage: 'Storage unavailable' })
  if (!/^products\/[0-9a-f]{64}\.(webp|jpg)$/.test(key)) throw createError({ statusCode: 400 })
  return resolve('public/images', key)
}

export async function savePhoto(key: string, bytes: Uint8Array) {
  const path = photoPath(key)
  await mkdir(resolve(path, '..'), { recursive: true })
  await writeFile(path, bytes)
}

export const deletePhoto = (key: string) => rm(photoPath(key), { force: true })
