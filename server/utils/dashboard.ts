// shortcut: the store-wide default is fixed here; move it to store settings if the owner wants to change it.
export const LOW_STOCK = 3

export type ProductThreshold = { low_stock_threshold: number | null, categories: { low_stock_threshold: number | null } | null }
export const thresholdOf = (product: ProductThreshold) => thresholdFor(product.low_stock_threshold, product.categories?.low_stock_threshold ?? null)

/** The product's own threshold wins, then its category's, then the store's. */
export const thresholdFor = (product: number | null, category: number | null) => product ?? category ?? LOW_STOCK

export const stockState = (stock: number, threshold = LOW_STOCK) => stock === 0 ? 'out' : stock <= threshold ? 'low' : 'ok'

export function stockSummary(variants: { stock: number, threshold?: number }[]) {
  return {
    units: variants.reduce((sum, variant) => sum + variant.stock, 0),
    low: variants.filter(variant => stockState(variant.stock, variant.threshold) === 'low').length,
    out: variants.filter(variant => variant.stock === 0).length,
  }
}

/** Events per UTC day for the last `days` days, oldest first, days without events included. */
export function dailyCounts(timestamps: string[], now: Date, days: number) {
  const counts = new Map<string, number>()
  for (let back = days - 1; back >= 0; back--) counts.set(new Date(now.getTime() - back * 86_400_000).toISOString().slice(0, 10), 0)
  for (const timestamp of timestamps) {
    const day = new Date(timestamp).toISOString().slice(0, 10)
    const current = counts.get(day)
    if (current !== undefined) counts.set(day, current + 1)
  }
  return [...counts].map(([day, count]) => ({ day, count }))
}
