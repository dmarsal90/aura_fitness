// Headers and edge rate limit of the built Worker. Needs `pnpm preview` running (default port 8787).
import assert from 'node:assert/strict'

const APP = process.env.APP_URL ?? 'http://127.0.0.1:8787'

for (const path of ['/', '/catalogo/login']) {
  const response = await fetch(APP + path)
  const csp = response.headers.get('content-security-policy') ?? ''
  const nonce = csp.match(/'nonce-(\w+)'/)?.[1]
  assert.ok(nonce, `${path}: no CSP`)
  const scripts = (await response.text()).match(/<script[^>]*>/g)
  assert.ok(scripts.every(tag => tag.includes(`nonce="${nonce}"`)), `${path}: script without nonce`)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(response.headers.get('x-frame-options'), 'DENY')
  assert.ok(response.headers.get('strict-transport-security'))
}
assert.equal((await fetch(`${APP}/catalogo/recuperar`)).headers.get('referrer-policy'), 'no-referrer')

// An invalid link is refused before the in-memory limit matters, until the limiter answers 429.
const statuses = []
// Cloudflare counts approximately, so a short burst can slip past the limit of 10; forty in a row cannot.
for (let i = 0; i < 40; i++) {
  const response = await fetch(`${APP}/api/tienda/interes`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
  statuses.push(response.status)
}
assert.ok(statuses.includes(429), `no rate limit: ${statuses}`)
console.log('hardening test passed')
