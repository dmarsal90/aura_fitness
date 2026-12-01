import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { randomBytes } from 'node:crypto'
import { localStack } from '../../scripts/local-stack.mjs'
import { totp } from '../local/totp.mjs'

// A throwaway administrator with its second factor set up, removed afterwards. Needs `pnpm db:start`.
const { admin } = localStack()
const email = `zz-e2e-${randomBytes(3).toString('hex')}@aura.test`
const password = randomBytes(18).toString('base64url')
let userId = ''
let secret = ''

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  if (created.error) throw created.error
  userId = created.data.user.id
  const listed = await admin.from('admin_users').insert({ user_id: userId })
  if (listed.error) throw listed.error
})

test.afterAll(async () => {
  if (userId) await admin.auth.admin.deleteUser(userId)
})

const pages = ['/catalogo/panel', '/catalogo/panel/productos', '/catalogo/panel/productos/nuevo', '/catalogo/panel/categorias', '/catalogo/panel/inventario']

for (const theme of ['light', 'dark'] as const) {
  test(`the admin pages have no WCAG 2.2 AA violations in the ${theme} theme`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem('aura-theme', value), theme)
    const login = await page.request.post('/api/catalogo/login', { data: { email, password } })
    expect(login.ok()).toBe(true)
    // The first run sets up the second factor; the next ones only answer it.
    if ((await login.json()).stage === 'enroll') secret = (await (await page.request.post('/api/catalogo/mfa/enroll')).json()).secret
    expect((await page.request.post('/api/catalogo/mfa/verify', { data: { code: totp(secret) } })).ok()).toBe(true)

    for (const path of pages) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.waitForLoadState('networkidle')
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      expect(violations.map(({ id, nodes }) => `${path} ${id}: ${nodes.map(node => node.target.join(' ')).join(' | ')}`)).toEqual([])
    }
  })
}
