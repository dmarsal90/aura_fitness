import assert from 'node:assert/strict'
import { test } from 'node:test'
import { robotsTxt, sitemapXml } from '../server/utils/seo.ts'

test('the sitemap is only announced once there is a domain', () => {
  assert.doesNotMatch(robotsTxt(''), /Sitemap/)
  assert.match(robotsTxt('https://aura.example'), /^Sitemap: https:\/\/aura\.example\/sitemap\.xml$/m)
})

test('the sitemap lists home, catalog, privacy and each product with absolute addresses', () => {
  const locations = [...sitemapXml('https://aura.example', ['top-uno']).matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
  assert.deepEqual(locations, ['https://aura.example/', 'https://aura.example/catalogo', 'https://aura.example/privacidad', 'https://aura.example/producto/top-uno'])
})
