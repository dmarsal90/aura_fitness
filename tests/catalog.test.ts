import assert from 'node:assert/strict'
import { test } from 'node:test'
import { likePattern, productInput, slugify, toListItem } from '../server/utils/catalog.ts'
import { dailyCounts, stockState, stockSummary, thresholdFor } from '../server/utils/dashboard.ts'

test('slugs drop accents, symbols and edge dashes', () => {
  assert.equal(slugify('  Légging Niña — Alto 2.0! '), 'legging-nina-alto-2-0')
  assert.equal(slugify('¡¿?!'), '')
  assert.equal(slugify(`${'a'.repeat(79)} b`), 'a'.repeat(79))
})

test('products require a known audience and reject unknown fields', () => {
  const valid = { name: 'Top', slug: '', description: '', category_id: '00000000-0000-4000-8000-000000000000', audience: 'men', featured: false, status: 'draft' }
  assert.equal(productInput.safeParse(valid).success, true)
  assert.equal(productInput.safeParse({ ...valid, audience: 'kids' }).success, false)
  assert.equal(productInput.safeParse({ ...valid, published_at: '2026-01-01' }).success, false)
  assert.equal(productInput.safeParse({ ...valid, slug: 'Mal Slug' }).success, false)
})

test('search wildcards are literal', () => {
  assert.equal(likePattern(' 50%_a\\ '), '%50\\%\\_a\\\\%')
})

test('a product without active variants has no stock or price', () => {
  const row = { id: '1', name: 'n', slug: 's', status: 'draft', audience: 'men', updated_at: '', categories: { name: 'C' }, product_variants: [{ stock: 4, price_minor: 100, currency: 'USD', active: false }] }
  assert.deepEqual([toListItem(row).stock, toListItem(row).price], [null, null])
  row.product_variants.push({ stock: 2, price_minor: 300, currency: 'USD', active: true }, { stock: 0, price_minor: 200, currency: 'USD', active: true })
  assert.deepEqual([toListItem(row).stock, toListItem(row).price], [2, { minor: 200, currency: 'USD' }])
})

test('stock and daily counts', () => {
  assert.deepEqual(stockSummary([{ stock: 0 }, { stock: 3 }, { stock: 4 }]), { units: 7, low: 1, out: 1 })
  const counts = dailyCounts(['2026-11-30T01:00:00Z', '2026-11-30T23:00:00Z', '2026-11-28T12:00:00Z', '2026-11-01T00:00:00Z'], new Date('2026-11-30T12:00:00Z'), 3)
  assert.deepEqual(counts, [{ day: '2026-11-28', count: 1 }, { day: '2026-11-29', count: 0 }, { day: '2026-11-30', count: 2 }])
})

test('stock state follows the low stock threshold', () => {
  assert.deepEqual([0, 1, 3, 4].map(stock => stockState(stock)), ['out', 'low', 'low', 'ok'])
  assert.deepEqual([0, 5, 6].map(stock => stockState(stock, 5)), ['out', 'low', 'ok'])
  assert.equal(stockState(0, 0), 'out')
  assert.equal(stockState(1, 0), 'ok')
})

test('the product threshold wins over the category and the store default', () => {
  assert.deepEqual([thresholdFor(10, 5), thresholdFor(null, 5), thresholdFor(null, null), thresholdFor(0, 5)], [10, 5, 3, 0])
  assert.deepEqual(stockSummary([{ stock: 4, threshold: 5 }, { stock: 4, threshold: 2 }, { stock: 0, threshold: 5 }]), { units: 8, low: 1, out: 1 })
})
