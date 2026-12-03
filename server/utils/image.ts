export const MAX_PHOTO_BYTES = 2_000_000
export const MAX_PHOTO_EDGE = 1280
export const MAX_THUMB_BYTES = 300_000
export const THUMB_EDGE = 480

type Photo = { type: 'image/webp' | 'image/jpeg', ext: 'webp' | 'jpg', width: number, height: number, bytes: Uint8Array }

// shortcut: checks the container, size and metadata but does not decode or re-encode (too costly for the
// Worker). Only admins upload; revisit before anyone else can.
export function inspectPhoto(input: Uint8Array, limits = { bytes: MAX_PHOTO_BYTES, edge: MAX_PHOTO_EDGE }): Photo | null {
  if (input.length < 30 || input.length > limits.bytes) return null
  const photo = inspectWebp(input) ?? inspectJpeg(input)
  if (!photo || !photo.width || !photo.height || Math.max(photo.width, photo.height) > limits.edge) return null
  return photo
}

const ascii = (bytes: Uint8Array, start: number) => String.fromCharCode(...bytes.subarray(start, start + 4))
const uint = (bytes: Uint8Array, start: number, length: number) => bytes.subarray(start, start + length).reduceRight((total, byte) => total * 256 + byte, 0)

/** Still images without EXIF or XMP only; the browser's canvas never writes those. */
function inspectWebp(bytes: Uint8Array): Photo | null {
  if (ascii(bytes, 0) !== 'RIFF' || ascii(bytes, 8) !== 'WEBP' || uint(bytes, 4, 4) !== bytes.length - 8) return null
  let width = 0
  let height = 0
  let hasImage = false
  for (let at = 12; at < bytes.length;) {
    const name = ascii(bytes, at)
    const size = uint(bytes, at + 4, 4)
    const data = at + 8
    if (data + size > bytes.length || !['VP8 ', 'VP8L', 'VP8X', 'ALPH', 'ICCP'].includes(name)) return null
    let found: [number, number] | null = null
    if (name === 'VP8X') found = [uint(bytes, data + 4, 3) + 1, uint(bytes, data + 7, 3) + 1]
    if (name === 'VP8 ') found = [uint(bytes, data + 6, 2) & 0x3fff, uint(bytes, data + 8, 2) & 0x3fff]
    if (name === 'VP8L') {
      const bits = uint(bytes, data + 1, 4)
      found = [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1]
    }
    hasImage ||= name === 'VP8 ' || name === 'VP8L'
    // The largest size declared anywhere is the one checked against the limit.
    if (found) [width, height] = [Math.max(width, found[0]), Math.max(height, found[1])]
    at = data + size + (size % 2)
  }
  return hasImage ? { type: 'image/webp', ext: 'webp', width, height, bytes } : null
}

/** Safari cannot write WebP. Drops APP1 (EXIF, GPS, XMP), APP13 and comments. */
function inspectJpeg(bytes: Uint8Array): Photo | null {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes.at(-2) !== 0xff || bytes.at(-1) !== 0xd9) return null
  const kept = [bytes.subarray(0, 2)]
  let width = 0
  let height = 0
  for (let at = 2; at + 4 <= bytes.length;) {
    const marker = bytes[at + 1]!
    const length = bytes[at + 2]! * 256 + bytes[at + 3]!
    if (bytes[at] !== 0xff || length < 2 || at + 2 + length > bytes.length) return null
    if (marker === 0xda) {
      kept.push(bytes.subarray(at))
      const clean = new Uint8Array(kept.reduce((total, part) => total + part.length, 0))
      kept.reduce((offset, part) => (clean.set(part, offset), offset + part.length), 0)
      return { type: 'image/jpeg', ext: 'jpg', width, height, bytes: clean }
    }
    if (marker >= 0xc0 && marker <= 0xc2) [height, width] = [bytes[at + 5]! * 256 + bytes[at + 6]!, bytes[at + 7]! * 256 + bytes[at + 8]!]
    if (![0xe1, 0xed, 0xfe].includes(marker)) kept.push(bytes.subarray(at, at + 2 + length))
    at += 2 + length
  }
  return null
}
