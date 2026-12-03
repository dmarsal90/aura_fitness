import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PHOTO_KEY, thumbKey } from '../server/utils/media.ts'

const sha = 'a'.repeat(64)

test('only hashed product photo names reach the bucket', () => {
  for (const key of [`products/${sha}.webp`, `products/${sha}.jpg`, `products/${sha}-480.webp`]) assert.ok(PHOTO_KEY.test(key), key)
  for (const key of [`products/${sha}.png`, `products/${sha}-960.webp`, `../products/${sha}.webp`, `products/../${sha}.webp`, `other/${sha}.webp`, `products/${'a'.repeat(63)}.webp`, `/products/${sha}.webp`, `products/${sha}.webp/x`]) assert.equal(PHOTO_KEY.test(key), false, key)
})

test('the small copy is the same name plus -480', () => {
  assert.equal(thumbKey(`products/${sha}.webp`), `products/${sha}-480.webp`)
  assert.equal(thumbKey(`products/${sha}.jpg`), `products/${sha}-480.jpg`)
  assert.ok(PHOTO_KEY.test(thumbKey(`products/${sha}.webp`)))
})
