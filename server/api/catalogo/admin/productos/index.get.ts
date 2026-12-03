const PAGE_SIZE = 10

export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const query = getQuery(event)
  const text = (name: string) => typeof query[name] === 'string' ? query[name] : ''
  const page = Math.max(1, Math.min(1000, Number.parseInt(text('pagina'), 10) || 1))

  let request = client.from('products').select('id, name, slug, status, audience, updated_at, categories(name), product_variants(stock, price_minor, currency, active), product_images(id, sort_order, media_assets(object_key, thumb_key))', { count: 'exact' })
  if (text('q').trim()) request = request.ilike('name', likePattern(text('q')))
  if (['draft', 'published', 'archived'].includes(text('estado'))) request = request.eq('status', text('estado'))
  if (['women', 'men', 'unisex'].includes(text('publico'))) request = request.eq('audience', text('publico'))
  if (/^[0-9a-f-]{36}$/i.test(text('categoria'))) request = request.eq('category_id', text('categoria'))

  const { data, count, error } = await request.order('updated_at', { ascending: false }).order('id').range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)
  // Asking past the last page is an empty page, not a failure.
  if (error && error.code !== 'PGRST103') dbError(error)
  return { items: (data ?? []).map(row => toListItem(row as unknown as Parameters<typeof toListItem>[0])), total: count ?? 0, page, pageSize: PAGE_SIZE }
})
