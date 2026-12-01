// Concurrent stock adjustments straight against the local database. Needs `pnpm db:start`.
import assert from 'node:assert/strict'
import { randomBytes, randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from './totp.mjs'

const { env, admin } = localStack()
const tag = randomBytes(4).toString('hex')
const email = `zz-stock-${tag}@aura.test`
const password = randomBytes(18).toString('base64url')
let userId, variantId, productId, categoryId

try {
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  assert.ifError(created.error)
  userId = created.data.user.id
  assert.ifError((await admin.from('admin_users').insert({ user_id: userId })).error)

  const owner = createClient(env.API_URL, env.ANON_KEY, { auth: { persistSession: false } })
  assert.ifError((await owner.auth.signInWithPassword({ email, password })).error)
  const factor = await owner.auth.mfa.enroll({ factorType: 'totp' })
  assert.ifError(factor.error)
  assert.ifError((await owner.auth.mfa.challengeAndVerify({ factorId: factor.data.id, code: totp(factor.data.totp.secret) })).error)

  const category = await admin.from('categories').insert({ name: `zz ${tag}`, slug: `zz-${tag}` }).select('id').single()
  assert.ifError(category.error)
  categoryId = category.data.id
  const product = await admin.from('products').insert({ name: `zz ${tag}`, slug: `zz-${tag}`, category_id: categoryId, audience: 'unisex' }).select('id').single()
  assert.ifError(product.error)
  productId = product.data.id
  const variant = await admin.from('product_variants').insert({ product_id: productId, sku: `ZZ-${tag}`, price_minor: 100, currency: 'USD', stock: 10 }).select('id').single()
  assert.ifError(variant.error)
  variantId = variant.data.id

  const take = key => owner.rpc('adjust_stock', { p_variant: variantId, p_delta: -1, p_reason: 'sale', p_note: '', p_key: key })
  const stock = async () => (await admin.from('product_variants').select('stock').eq('id', variantId).single()).data.stock

  // Twenty sales at once against ten units: exactly ten succeed and the stock never goes negative.
  const results = await Promise.all(Array.from({ length: 20 }, () => take(randomUUID())))
  assert.equal(results.filter(result => !result.error).length, 10)
  assert.ok(results.filter(result => result.error).every(result => result.error.code === 'AU002'))
  assert.equal(await stock(), 0)

  // The same key sent five times at once is applied once.
  assert.ifError((await owner.rpc('adjust_stock', { p_variant: variantId, p_delta: 5, p_reason: 'restock', p_note: '', p_key: randomUUID() })).error)
  const key = randomUUID()
  const repeated = await Promise.all(Array.from({ length: 5 }, () => take(key)))
  assert.ok(repeated.every(result => !result.error))
  assert.equal(await stock(), 4)
  console.log('stock concurrency test passed')
}
finally {
  if (variantId) {
    await admin.from('stock_movements').delete().eq('variant_id', variantId)
    await admin.from('product_variants').delete().eq('id', variantId)
  }
  if (productId) await admin.from('products').delete().eq('id', productId)
  if (categoryId) await admin.from('categories').delete().eq('id', categoryId)
  if (userId) await admin.auth.admin.deleteUser(userId)
}
