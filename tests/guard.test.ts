import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adminStage, clearAttempts, takeAttempt } from '../server/utils/guard.ts'

test('a second factor is always required', () => {
  assert.equal(adminStage(false, 'aal1'), 'enroll')
  assert.equal(adminStage(false, 'aal2'), 'enroll')
  assert.equal(adminStage(true, 'aal1'), 'verify')
  assert.equal(adminStage(true, undefined), 'verify')
  assert.equal(adminStage(true, 'aal2'), 'ready')
})

test('locks after five attempts until the window passes or a success clears it', () => {
  for (let i = 0; i < 5; i++) assert.equal(takeAttempt('a', 0), true)
  assert.equal(takeAttempt('a', 1), false)
  assert.equal(takeAttempt('b', 1), true)
  assert.equal(takeAttempt('a', 15 * 60_000), true)
  for (let i = 0; i < 5; i++) takeAttempt('c', 0)
  clearAttempts('c')
  assert.equal(takeAttempt('c', 1), true)
})
