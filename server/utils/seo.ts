// `site` is the public origin without a trailing slash; empty until there is a real domain.
export function robotsTxt(site: string): string {
  return ['User-agent: *', 'Disallow: /api/', ...(site ? [`Sitemap: ${site}/sitemap.xml`] : []), ''].join('\n')
}

// Slugs are restricted to [a-z0-9-] on save, so nothing here needs XML escaping.
export function sitemapXml(site: string, slugs: string[]): string {
  const urls = ['/', '/catalogo', '/privacidad', ...slugs.map(slug => `/producto/${slug}`)]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(path => `<url><loc>${site}${path}</loc></url>`).join('\n')}\n</urlset>\n`
}
