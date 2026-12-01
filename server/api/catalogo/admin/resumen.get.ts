const DAYS = 14

// shortcut: counts in memory over at most 1000 rows each; move to SQL views before the catalog grows past that.
export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const now = new Date()
  const since = new Date(now.getTime() - (DAYS - 1) * 86_400_000).toISOString().slice(0, 10)

  const [products, variants, events] = await Promise.all([
    client.from('products').select('id, name, slug, status, updated_at, categories(name)').order('updated_at', { ascending: false }),
    client.from('product_variants').select('stock, products!inner(status, low_stock_threshold, categories(low_stock_threshold))').eq('active', true).neq('products.status', 'archived'),
    client.from('interest_events').select('created_at').eq('kind', 'interest').gte('created_at', since).order('created_at', { ascending: false }),
  ])
  for (const result of [products, variants, events]) if (result.error) dbError(result.error)

  const byCategory = new Map<string, number>()
  for (const product of products.data ?? []) {
    if (product.status === 'archived') continue
    const name = (product.categories as unknown as { name: string } | null)?.name ?? ''
    byCategory.set(name, (byCategory.get(name) ?? 0) + 1)
  }
  const trend = dailyCounts((events.data ?? []).map(item => item.created_at), now, DAYS)

  return {
    published: (products.data ?? []).filter(product => product.status === 'published').length,
    stock: variants.data?.length ? stockSummary(variants.data.map(({ stock, products }) => ({ stock, threshold: thresholdOf(products as unknown as ProductThreshold) }))) : null,
    // No events at all means "not measured yet", which is not the same as zero clicks.
    clicks: events.data?.length ? trend.reduce((sum, day) => sum + day.count, 0) : null,
    trend,
    categories: [...byCategory].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    recent: (products.data ?? []).slice(0, 5).map(({ id, name, status }) => ({ id: id as string, name: name as string, status: status as string })),
  }
})
