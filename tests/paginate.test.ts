import assert from 'node:assert/strict'
import { test } from 'node:test'
import { paginate } from '../app/utils/paginate.ts'

test('ten per page, with the requested page kept inside what exists', () => {
  assert.deepEqual(paginate(25, '2'), { page: 2, pageCount: 3, start: 10, end: 20 })
  assert.equal(paginate(25, '99').page, 3)
  assert.equal(paginate(25, '0').page, 1)
  assert.equal(paginate(25, '-4').page, 1)
  assert.equal(paginate(25, 'abc').page, 1)
  assert.equal(paginate(25, undefined).page, 1)
  assert.equal(paginate(25, ['2', '3']).page, 1)
  assert.equal(paginate(25, '2abc').page, 1)
})

test('an empty or exact list still has one page', () => {
  assert.equal(paginate(0, '1').pageCount, 1)
  assert.equal(paginate(10, '1').pageCount, 1)
  assert.equal(paginate(11, '1').pageCount, 2)
})
