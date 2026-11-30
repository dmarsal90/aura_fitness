import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parsePrice, priceText } from '../app/utils/money.ts'
import { toStoreProduct, variantInput } from '../server/utils/catalog.ts'

test('prices are read into cents without floating point drift', () => {
  assert.equal(parsePrice('29,99'), 2999)
  assert.equal(parsePrice(' 0.1 '), 10)
  assert.equal(parsePrice('19'), 1900)
  for (const bad of ['', '-1', '1.234', '1,2,3', 'abc']) assert.equal(parsePrice(bad), null)
  assert.equal(priceText(10), '0.10')
})

test('a previous price must be higher than the price', () => {
  const variant = { sku: 'A', price_minor: 100, compare_at_price_minor: 100, currency: 'USD', active: true, size: '', color: '', swatch: null, initial_stock: 0 }
  assert.equal(variantInput.safeParse(variant).success, false)
  assert.equal(variantInput.safeParse({ ...variant, compare_at_price_minor: 101 }).success, true)
})

test('the shop gets active variants only, colour before size', () => {
  const attribute = (key: string, value: string) => ({ attribute_values: { value, swatch_hex: null, attributes: { key, label: key } } })
  const variant = { id: 'v', sku: 's', price_minor: 5, compare_at_price_minor: null, currency: 'USD', stock: 1, active: true, updated_at: 'secret', variant_attribute_values: [attribute('size', 'M'), attribute('color', 'Negro')] }
  const product = toStoreProduct({ id: 'p', slug: 'p', name: 'p', description: '', featured: false, audience: 'men', published_at: '', categories: null, product_variants: [variant, { ...variant, id: 'off', active: false }] })
  assert.deepEqual(product.variants.map(item => item.id), ['v'])
  assert.deepEqual(product.variants[0]?.attributes.map(item => item.value), ['Negro', 'M'])
  assert.equal(JSON.stringify(product).includes('secret'), false)
})

test('only the listed demo products get a sample photo', () => {
  const row = { id: '1', name: 'Biker', description: '', featured: false, audience: 'women' as const, published_at: '', categories: null, product_variants: [] }
  assert.equal(toStoreProduct({ ...row, slug: 'biker-demo' }).images[0]?.url, '/images/demo/biker-black.webp')
  assert.deepEqual(toStoreProduct({ ...row, slug: 'biker' }).images, [])
})
