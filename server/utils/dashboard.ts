// shortcut: one threshold for every variant, until settings can store it.
export const LOW_STOCK = 3

export const stockState = (stock: number) => stock === 0 ? 'out' : stock <= LOW_STOCK ? 'low' : 'ok'

export function stockSummary(variants: { stock: number }[]) {
  return {
    units: variants.reduce((sum, variant) => sum + variant.stock, 0),
    low: variants.filter(variant => variant.stock > 0 && variant.stock <= LOW_STOCK).length,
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
