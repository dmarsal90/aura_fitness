import { expect, test } from '@playwright/test'
import { randomBytes } from 'node:crypto'
import { deflateSync } from 'node:zlib'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from '../local/totp.mjs'

// Uploads a heavy, noisy photo through the panel: the browser must shrink it, and the server must store both copies. Needs `pnpm db:start`.
const { admin } = localStack()
const tag = randomBytes(3).toString('hex')
const email = `zz-e2e-photo-${tag}@aura.test`
const password = randomBytes(18).toString('base64url')
let userId = ''
let categoryId = ''
let productId = ''

// CRC-32 as PNG chunks need it (node:zlib only has it from a newer type definition).
function crc32(bytes: Buffer) {
  let crc = ~0
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
  }
  return ~crc >>> 0
}

// A 2400 × 1800 PNG of random noise: the hardest case for a lossy encoder.
function noisyPng(width: number, height: number) {
  const row = width * 3 + 1
  const raw = Buffer.alloc(row * height)
  for (let y = 0; y < height; y++) randomBytes(width * 3).copy(raw, y * row + 1)
  const part = (type: string, data: Buffer) => {
    const head = Buffer.alloc(8)
    head.writeUInt32BE(data.length)
    head.write(type, 4)
    const tail = Buffer.alloc(4)
    tail.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])))
    return Buffer.concat([head, data, tail])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width)
  header.writeUInt32BE(height, 4)
  header.set([8, 2, 0, 0, 0], 8)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', header), part('IDAT', deflateSync(raw, { level: 1 })), part('IEND', Buffer.alloc(0))])
}

test.beforeAll(async () => {
  const user = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  if (user.error) throw user.error
  userId = user.data.user.id
  await admin.from('admin_users').insert({ user_id: userId })
  const category = await admin.from('categories').insert({ name: `zz ${tag}`, slug: `zz-${tag}` }).select('id').single()
  if (category.error) throw category.error
  categoryId = category.data.id
  const product = await admin.from('products').insert({ name: `zz ${tag}`, slug: `zz-${tag}`, category_id: categoryId, audience: 'unisex' }).select('id').single()
  if (product.error) throw product.error
  productId = product.data.id
})

test.afterAll(async () => {
  if (productId) {
    await admin.from('product_images').delete().eq('product_id', productId)
    await admin.from('products').delete().eq('id', productId)
  }
  if (categoryId) await admin.from('categories').delete().eq('id', categoryId)
  if (userId) await admin.auth.admin.deleteUser(userId)
  // The photo rows go with the product; the files are removed by the app's own delete in the test below.
})

test('a heavy photo is shrunk in the browser and stored with its small copy', async ({ page }) => {
  test.setTimeout(120_000)
  const login = await page.request.post('/api/catalogo/login', { data: { email, password } })
  expect(login.ok()).toBe(true)
  const { secret } = await (await page.request.post('/api/catalogo/mfa/enroll')).json()
  expect((await page.request.post('/api/catalogo/mfa/verify', { data: { code: totp(secret) } })).ok()).toBe(true)

  await page.goto(`/catalogo/panel/productos/${productId}`)
  await page.locator('input[type=file]').setInputFiles({ name: 'ruido.png', mimeType: 'image/png', buffer: noisyPng(2400, 1800) })
  await expect(page.getByRole('img', { name: 'Foto 1' })).toBeVisible({ timeout: 90_000 })

  const [photo] = await (await page.request.get(`/api/catalogo/admin/productos/${productId}/fotos`)).json()
  expect(photo.thumb).toMatch(/-480\.(webp|jpg)$/)
  const large = await page.request.get(photo.url)
  const small = await page.request.get(photo.thumb)
  expect(large.status()).toBe(200)
  expect(small.status()).toBe(200)
  expect((await large.body()).length).toBeLessThanOrEqual(2_000_000)
  expect((await small.body()).length).toBeLessThanOrEqual(300_000)

  // Sizes as the browser decodes them.
  const sizes = await page.evaluate(async urls => Promise.all(urls.map(url => new Promise<number[]>((resolve) => {
    const image = new Image()
    image.onload = () => resolve([image.naturalWidth, image.naturalHeight])
    image.src = url
  }))), [photo.url, photo.thumb])
  expect(Math.max(...sizes[0]!)).toBeLessThanOrEqual(1280)
  expect(Math.max(...sizes[0]!)).toBeGreaterThan(640)
  expect(Math.max(...sizes[1]!)).toBeLessThanOrEqual(480)

  expect((await page.request.delete(`/api/catalogo/admin/fotos/${photo.id}`)).ok()).toBe(true)
  expect((await page.request.get(photo.url)).status()).toBe(404)
})
