// shortcut: every variant and the last 50 movements in one response; filter in the database before a few hundred variants.
export default defineEventHandler(async (event) => {
  const client = await requireAdmin(event)
  const [variants, movements] = await Promise.all([
    client.from('product_variants').select(`${VARIANT_COLUMNS}, products(id, name, status, low_stock_threshold, categories(low_stock_threshold))`).order('stock').order('sku').limit(1000),
    client.from('stock_movements').select('id, quantity_delta, reason, note, created_at, product_variants(sku, products(name))').order('created_at', { ascending: false }).limit(50),
  ])
  if (variants.error) dbError(variants.error)
  if (movements.error) dbError(movements.error)

  return {
    variants: (variants.data as unknown as (VariantRow & { products: ProductThreshold & { id: string, name: string, status: string } })[]).map(({ products, ...row }) => {
      const variant = toVariant(row)
      return {
        id: variant.id, sku: variant.sku, stock: variant.stock, state: stockState(variant.stock, thresholdOf(products)), active: variant.active,
        label: variant.attributes.map(item => item.value).join(' · ') || 'Única', productId: products.id, product: products.name, archived: products.status === 'archived',
      }
    }),
    movements: (movements.data as unknown as { id: string, quantity_delta: number, reason: string, note: string | null, created_at: string, product_variants: { sku: string, products: { name: string } } }[])
      .map(({ product_variants, ...movement }) => ({ ...movement, sku: product_variants.sku, product: product_variants.products.name })),
  }
})
