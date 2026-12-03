import assert from 'node:assert/strict'
import { test } from 'node:test'
import { inspectPhoto, MAX_THUMB_BYTES, THUMB_EDGE } from '../server/utils/image.ts'

const le = (value: number, length: number) => Array.from({ length }, (_, i) => (value >> (8 * i)) & 255)
const text = (value: string) => [...Buffer.from(value)]
const chunk = (name: string, data: number[]) => [...text(name), ...le(data.length, 4), ...data, ...(data.length % 2 ? [0] : [])]
const webp = (...chunks: number[][]) => new Uint8Array([...text('RIFF'), ...le(4 + chunks.flat().length, 4), ...text('WEBP'), ...chunks.flat()])
const frame = (width: number, height: number) => chunk('VP8 ', [0, 0, 0, 0x9d, 1, 0x2a, ...le(width, 2), ...le(height, 2), ...Array(10).fill(0)])

test('accepts a still WebP within limits and rejects the rest', () => {
  assert.deepEqual([inspectPhoto(webp(frame(1024, 1280)))?.width, inspectPhoto(webp(frame(1024, 1280)))?.height], [1024, 1280])
  assert.equal(inspectPhoto(webp(frame(4000, 3000))), null)
  assert.equal(inspectPhoto(webp(frame(10, 10), chunk('EXIF', [1, 2]))), null)
  assert.equal(inspectPhoto(webp(frame(10, 10), chunk('ANMF', [1, 2]))), null)
  assert.equal(inspectPhoto(new Uint8Array(text('<svg onload=alert(1)></svg>      '))), null)
})

test('strips EXIF from a JPEG', () => {
  const segment = (marker: number, data: number[]) => [0xff, marker, 0, data.length + 2, ...data]
  const jpeg = new Uint8Array([0xff, 0xd8, ...segment(0xe1, text('Exif GPS')), ...segment(0xc0, [8, 0, 20, 0, 30, 1, 1, 17, 0]), ...segment(0xda, [1, 1, 0, 0, 63, 0]), 5, 5, 0xff, 0xd9])
  const photo = inspectPhoto(jpeg)
  assert.deepEqual([photo?.type, photo?.width, photo?.height], ['image/jpeg', 30, 20])
  assert.equal(Buffer.from(photo!.bytes).includes('GPS'), false)
})

test('the small copy has its own, tighter limits', () => {
  const limits = { bytes: MAX_THUMB_BYTES, edge: THUMB_EDGE }
  assert.equal(inspectPhoto(webp(frame(384, 480)), limits)?.height, 480)
  assert.equal(inspectPhoto(webp(frame(1024, 1280)), limits), null)
  assert.equal(inspectPhoto(webp(frame(384, 480), chunk('ICCP', Array(MAX_THUMB_BYTES).fill(0))), limits), null)
})
