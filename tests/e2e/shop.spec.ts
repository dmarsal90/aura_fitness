import { expect, test } from '@playwright/test'

test('a visitor finds a product and prepares a WhatsApp inquiry', async ({ page }) => {
  await page.goto('/catalogo')
  await expect(page.getByRole('heading', { name: 'Catálogo' })).toBeVisible()
  await page.getByRole('link', { name: /Biker/ }).first().click()
  await expect(page.getByRole('heading', { name: 'Biker' })).toBeVisible()

  const inquiry = page.getByRole('link', { name: /Me interesa/ })
  await expect(inquiry).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/)
  expect(decodeURIComponent((await inquiry.getAttribute('href'))!)).toContain('Biker')
  await expect(inquiry).toHaveAttribute('rel', /noopener/)

  await page.getByRole('button', { name: 'Añadir a mi selección' }).click()
  await expect(page.getByText('Añadida a tu selección.')).toBeVisible()
  await page.goto('/seleccion')
  await expect(page.getByText('Biker').first()).toBeVisible()
})

test('favourites survive a reload', async ({ page }) => {
  await page.goto('/catalogo')
  await page.getByRole('button', { name: /Guardar Biker en favoritos/ }).click()
  await page.reload()
  await page.goto('/favoritos')
  await expect(page.getByText('Biker').first()).toBeVisible()
})

test('privacy, footer links and the 404 page', async ({ page }) => {
  await page.goto('/privacidad')
  await expect(page.getByRole('heading', { name: 'Privacidad', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: /Instagram/ }).first()).toHaveAttribute('href', /instagram\.com\/aura_fitnessportwear/)
  const response = await page.goto('/no-existe')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: /esta prenda se perdió/ })).toBeVisible()
})

test('the admin area asks for a sign-in', async ({ page }) => {
  await page.goto('/catalogo/panel')
  await expect(page).toHaveURL(/\/catalogo\/login/)
  await expect(page.getByRole('heading', { name: 'Acceso al panel' })).toBeVisible()
  expect((await page.request.get('/api/catalogo/admin/resumen')).status()).toBe(401)
})

test('no page keeps a horizontal scroll on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  for (const path of ['/', '/catalogo', '/producto/biker', '/privacidad', '/catalogo/login', '/catalogo/recuperar']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true)
  }
})

test('a page number outside the catalog does not break it', async ({ page }) => {
  await page.goto('/catalogo?pagina=99')
  await expect(page.locator('article').first()).toBeVisible()
  await page.goto('/catalogo?pagina=abc')
  await expect(page.locator('article').first()).toBeVisible()
})
