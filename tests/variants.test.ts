import assert from 'node:assert/strict'
import { test } from 'node:test'
import { attributeRecord, closestVariant } from '../app/utils/variants.ts'

const variant = (color: string, size: string, stock = 1, active = true) => ({
  id: `${color}-${size}`, sku: '', price: { minor: 1, currency: 'USD' }, images: [], stock, active,
  attributes: [{ key: 'color', label: 'Color', value: color }, { key: 'size', label: 'Talla', value: size }],
})
const variants = [variant('Negro', 'M'), variant('Blanco', 'L'), variant('Blanco', 'M'), variant('Negro', 'L', 0), variant('Rojo', 'M', 1, false)]
const pick = (selected: Record<string, string>, key: string, value: string) => closestVariant(variants, selected, key, value)

test('keeps the rest of the selection when that combination has stock', () => {
  assert.equal(pick({ color: 'Negro', size: 'M' }, 'color', 'Blanco')?.id, 'Blanco-M')
})

test('switches the other attribute instead of leaving the value unreachable', () => {
  assert.deepEqual(attributeRecord(pick({ color: 'Negro', size: 'M' }, 'size', 'L')), { color: 'Blanco', size: 'L' })
})

test('ignores inactive and out-of-stock variants', () => {
  assert.equal(pick({}, 'color', 'Rojo'), undefined)
  assert.equal(closestVariant([variant('Negro', 'L', 0)], {}, 'size', 'L'), undefined)
})
