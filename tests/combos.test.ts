import assert from 'node:assert/strict'
import { test } from 'node:test'
import { variantCombos } from '../app/utils/variantCombos.ts'

test('sizes and colours combine without repeats and with short codes', () => {
  assert.deepEqual(variantCombos('top-niña', 'M, L, m', 'Café'), [
    { size: 'M', color: 'Café', sku: 'TOP-NINA-CAFE-M' },
    { size: 'L', color: 'Café', sku: 'TOP-NINA-CAFE-L' },
  ])
  assert.deepEqual(variantCombos('bolsa', '', ''), [{ size: '', color: '', sku: 'BOLSA' }])
  assert.ok(variantCombos('a'.repeat(120), 'XL', 'Negro')[0]!.sku.length <= 80)
})
