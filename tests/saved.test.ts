import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseSaved } from '../app/utils/savedItems.ts'

test('browser data is validated before use', () => {
  const line = { slug: 'top', variantId: 'v1', quantity: 2 }
  assert.deepEqual(parseSaved(JSON.stringify({ version: 1, favorites: ['top'], selection: [line] })), { favorites: ['top'], selection: [line], damaged: false })
  const mixed = parseSaved(JSON.stringify({ version: 1, favorites: [7, 'top'], selection: [{ ...line, quantity: -1 }, null] }))
  assert.deepEqual([mixed.favorites, mixed.selection, mixed.damaged], [['top'], [], true])
  assert.equal(parseSaved('{').damaged, true)
  assert.equal(parseSaved(null).damaged, false)
})
