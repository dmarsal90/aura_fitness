export default defineEventHandler(async (event) => {
  const site = siteUrl(event)
  const client = storeClient(event)
  if (!site || !client) throw createError({ statusCode: 404 })
  // The same products the shop lists: published, with something to sell.
  const { data, error } = await client.from('products').select('slug, product_variants!inner(id)').eq('status', 'published').eq('product_variants.active', true).limit(5000)
  if (error) dbError(error)
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return sitemapXml(site, data!.map(product => product.slug))
})
