// Emailed recovery through the running app. Needs `pnpm db:start` and `pnpm dev --host 127.0.0.1`.
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from './totp.mjs'

const APP = 'http://127.0.0.1:3000'
const { env, admin } = localStack()

function browser() {
  const jar = new Map()
  return async (path, body) => {
    const response = await fetch(APP + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'content-type': 'application/json', 'cookie': [...jar].map(pair => pair.join('=')).join('; ') },
      body: body && JSON.stringify(body),
    })
    for (const cookie of response.headers.getSetCookie()) {
      const [, name, value] = cookie.match(/^([^=]+)=([^;]*)/)
      if (value) jar.set(name, value)
      else jar.delete(name)
    }
    return { status: response.status, data: await response.json().catch(() => null) }
  }
}

async function emailedToken(to) {
  for (let tries = 0; tries < 20; tries++) {
    const found = await (await fetch(`${env.MAILPIT_URL ?? env.INBUCKET_URL}/api/v1/search?query=${encodeURIComponent(`to:${to}`)}`)).json()
    if (found.messages?.length) {
      const message = await (await fetch(`${env.MAILPIT_URL ?? env.INBUCKET_URL}/api/v1/message/${found.messages[0].ID}`)).json()
      return message.HTML.match(/\/catalogo\/recuperar\?token_hash=([\w-]+)/)[1]
    }
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  throw new Error('No email arrived')
}

const email = `zz-recover-${randomBytes(4).toString('hex')}@aura.test`
const password = randomBytes(18).toString('base64url')
const next = randomBytes(18).toString('base64url')
const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
assert.ifError(created.error)
const id = created.data.user.id

try {
  assert.ifError((await admin.from('admin_users').insert({ user_id: id })).error)
  const owner = browser()
  assert.equal((await owner('/api/catalogo/login', { email, password })).data.stage, 'enroll')
  const { data: { secret } } = await owner('/api/catalogo/mfa/enroll', {})
  assert.equal((await owner('/api/catalogo/mfa/verify', { code: totp(secret) })).status, 200)

  const visitor = browser()
  assert.equal((await visitor('/api/catalogo/password', { password: next })).status, 401)
  assert.equal((await visitor('/api/catalogo/recuperar', { email })).status, 200)
  const token = await emailedToken(email)

  assert.equal((await visitor('/api/catalogo/recuperar/confirmar', { token_hash: token })).data.stage, 'verify')
  assert.equal((await visitor('/api/catalogo/password', { password: next })).status, 401, 'email alone changed the password')
  assert.equal((await browser()('/api/catalogo/recuperar/confirmar', { token_hash: token })).status, 401, 'link used twice')

  assert.equal((await visitor('/api/catalogo/mfa/verify', { code: totp(secret) })).status, 200)
  assert.equal((await visitor('/api/catalogo/password', { password: 'corta' })).status, 400)
  assert.equal((await visitor('/api/catalogo/password', { password: next })).status, 200)

  assert.equal((await owner('/api/catalogo/session')).data.stage, 'anonymous', 'old session survived')
  assert.equal((await browser()('/api/catalogo/login', { email, password })).status, 401)
  assert.equal((await browser()('/api/catalogo/login', { email, password: next })).data.stage, 'verify')
  const logged = await admin.from('audit_log').select('action').eq('actor_id', id).eq('action', 'password_changed')
  assert.equal(logged.data.length, 1)
  console.log('recovery test passed')
}
finally {
  await admin.auth.admin.deleteUser(id)
}
