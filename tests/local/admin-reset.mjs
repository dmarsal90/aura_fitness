// End to end against the LOCAL stack: after `admin:reset` the old password and the old session are dead.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from './totp.mjs'

const { env, admin } = localStack()
const anon = () => createClient(env.API_URL, env.PUBLISHABLE_KEY ?? env.ANON_KEY, { auth: { persistSession: false } })
const reset = email => execFileSync('node', ['scripts/reset-admin.mjs', email], { encoding: 'utf8', stdio: 'pipe' })

const email = `zz-reset-${randomBytes(4).toString('hex')}@aura.test`
const password = randomBytes(18).toString('base64url')
const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
assert.ifError(created.error)
const id = created.data.user.id

try {
  assert.throws(() => reset(email), /is not an admin/)
  assert.ifError((await admin.from('admin_users').insert({ user_id: id })).error)

  // One session without a second factor and one that passed it.
  const half = anon()
  assert.ifError((await half.auth.signInWithPassword({ email, password })).error)
  const owner = anon()
  assert.ifError((await owner.auth.signInWithPassword({ email, password })).error)
  const factor = await owner.auth.mfa.enroll({ factorType: 'totp' })
  assert.ifError(factor.error)
  assert.ifError((await owner.auth.mfa.challengeAndVerify({ factorId: factor.data.id, code: totp(factor.data.totp.secret) })).error)

  const next = reset(email).match(/Contraseña nueva:\s+(\S+)/)[1]

  assert.ok((await half.auth.getUser()).error, 'session without second factor survived')
  assert.ok((await owner.auth.getUser()).error, 'verified session survived')
  assert.ok((await half.auth.refreshSession()).error, 'refresh token survived (half)')
  assert.ok((await owner.auth.refreshSession()).error, 'refresh token survived (owner)')
  assert.ok((await anon().auth.signInWithPassword({ email, password })).error, 'old password still works')
  const fresh = await anon().auth.signInWithPassword({ email, password: next })
  assert.ifError(fresh.error)
  assert.equal(fresh.data.user.factors?.length ?? 0, 0)
  const logged = await admin.from('audit_log').select('action').eq('actor_id', id)
  assert.ifError(logged.error)
  assert.deepEqual(logged.data, [{ action: 'access_reset' }])
  console.log('admin reset test passed')
}
finally {
  await admin.auth.admin.deleteUser(id)
}
