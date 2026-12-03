import assert from 'node:assert/strict'
import { test } from 'node:test'
import { maskEmail } from '../server/utils/log.ts'

test('logs never carry a whole email address', () => {
  assert.equal(maskEmail('maria@example.com'), 'ma***@example.com')
  assert.equal(maskEmail('a@example.com'), 'a***@example.com')
  assert.ok(!maskEmail('maria@example.com').includes('maria'))
})
