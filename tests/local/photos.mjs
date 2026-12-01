// Photo storage through the running app and the emulated R2 bucket. Needs `pnpm db:start` and `pnpm dev --host 127.0.0.1` (or APP_URL pointing at `pnpm preview`).
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from './totp.mjs'

const APP = process.env.APP_URL ?? 'http://127.0.0.1:3000'
const { admin } = localStack()
const tag = randomBytes(4).toString('hex')
const email = `zz-photos-${tag}@aura.test`
const password = randomBytes(18).toString('base64url')
const jar = new Map()

async function call(path, { method = 'GET', body, type, anonymous = false } = {}) {
  const headers = { cookie: anonymous ? '' : [...jar].map(pair => pair.join('=')).join('; ') }
  if (type) headers['content-type'] = type
  else if (body) headers['content-type'] = 'application/json'
  const response = await fetch(APP + path, { method, headers, body: body && !type ? JSON.stringify(body) : body })
  if (!anonymous) for (const cookie of response.headers.getSetCookie()) {
    const [, name, value] = cookie.match(/^([^=]+)=([^;]*)/)
    if (value) jar.set(name, value)
    else jar.delete(name)
  }
  return response
}

// Still WebP files with only the fields the server reads, enough to pass its checks.
const le = (value, length) => Array.from({ length }, (_, index) => (value >> (8 * index)) & 255)
const chunk = (name, data) => [...Buffer.from(name), ...le(data.length, 4), ...data, ...(data.length % 2 ? [0] : [])]
const webp = (width, height, filler = 0) => {
  const frame = chunk('VP8 ', [0, 0, 0, 0x9d, 1, 0x2a, ...le(width, 2), ...le(height, 2), ...Array(10 + filler).fill(7)])
  return Buffer.from([...Buffer.from('RIFF'), ...le(4 + frame.length, 4), ...Buffer.from('WEBP'), ...frame])
}

let userId, categoryId, productId
try {
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  assert.ifError(created.error)
  userId = created.data.user.id
  assert.ifError((await admin.from('admin_users').insert({ user_id: userId })).error)
  assert.equal((await (await call('/api/catalogo/login', { method: 'POST', body: { email, password } })).json()).stage, 'enroll')
  const { secret } = await (await call('/api/catalogo/mfa/enroll', { method: 'POST' })).json()
  assert.equal((await call('/api/catalogo/mfa/verify', { method: 'POST', body: { code: totp(secret) } })).status, 200)

  const category = await admin.from('categories').insert({ name: `zz ${tag}`, slug: `zz-${tag}`, status: 'draft' }).select('id').single()
  assert.ifError(category.error)
  categoryId = category.data.id
  const product = await admin.from('products').insert({ name: `zz ${tag}`, slug: `zz-${tag}`, category_id: categoryId, audience: 'unisex' }).select('id').single()
  assert.ifError(product.error)
  productId = product.data.id
  assert.ifError((await admin.from('product_variants').insert({ product_id: productId, sku: `ZZ-${tag}`, price_minor: 100, currency: 'USD', stock: 3 })).error)

  const large = webp(1000, 1200, 40)
  const small = webp(400, 480)
  const uploaded = await call(`/api/catalogo/admin/productos/${productId}/fotos`, { method: 'POST', body: large, type: 'image/webp' })
  assert.equal(uploaded.status, 200)
  const { id } = await uploaded.json()
  assert.equal((await call(`/api/catalogo/admin/fotos/${id}/miniatura`, { method: 'POST', body: webp(1000, 1200), type: 'image/webp' })).status, 400, 'a large file passed as the small copy')
  assert.equal((await call(`/api/catalogo/admin/fotos/${id}/miniatura`, { method: 'POST', body: small, type: 'image/png' })).status, 415)
  assert.equal((await call(`/api/catalogo/admin/fotos/${id}/miniatura`, { method: 'POST', body: small, type: 'image/webp' })).status, 200)
  const [photo] = await (await call(`/api/catalogo/admin/productos/${productId}/fotos`)).json()
  const thumbUrl = photo.thumb
  assert.match(thumbUrl, /-480\.webp$/)

  // A draft is only for the administrator.
  for (const [url, bytes] of [[photo.url, large], [thumbUrl, small]]) {
    assert.equal((await call(url, { anonymous: true })).status, 404, `${url} is public while a draft`)
    const own = await call(url)
    assert.equal(own.status, 200)
    assert.equal(own.headers.get('cache-control'), 'private, no-store')
    assert.equal(own.headers.get('content-type'), 'image/webp')
    assert.deepEqual(Buffer.from(await own.arrayBuffer()), bytes)
  }

  // Published: everyone, and cacheable for good because the name is the content's hash.
  await admin.from('categories').update({ status: 'published' }).eq('id', categoryId)
  assert.ifError((await admin.from('products').update({ status: 'published' }).eq('id', productId)).error)
  for (const url of [photo.url, thumbUrl]) {
    const open = await call(url, { anonymous: true })
    assert.equal(open.status, 200)
    assert.equal(open.headers.get('cache-control'), 'public, max-age=31536000, immutable')
  }
  const shop = await (await call(`/api/tienda/productos/zz-${tag}`, { anonymous: true })).json()
  assert.equal(shop.images[0].thumb, thumbUrl)

  // Names that are not photos never reach the bucket.
  for (const bad of ['/images/products/x.webp', `/images/products/${'a'.repeat(64)}.png`, '/images/products/..%2F..%2Fsecret']) assert.equal((await call(bad, { anonymous: true })).status, 404, bad)

  // Removing the photo removes both files.
  assert.equal((await call(`/api/catalogo/admin/fotos/${id}`, { method: 'DELETE' })).status, 200)
  for (const url of [photo.url, thumbUrl]) {
    assert.equal((await call(url)).status, 404, `${url} still there`)
    assert.equal((await call(url, { anonymous: true })).status, 404)
  }
  console.log('photos test passed')
}
finally {
  if (productId) {
    await admin.from('product_images').delete().eq('product_id', productId)
    await admin.from('product_variants').delete().eq('product_id', productId)
    await admin.from('products').delete().eq('id', productId)
  }
  if (categoryId) await admin.from('categories').delete().eq('id', categoryId)
  if (userId) await admin.auth.admin.deleteUser(userId)
}
