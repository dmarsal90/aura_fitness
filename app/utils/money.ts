// shortcut: two decimals, which holds for the store's currencies but not for all (JPY, KWD).
export function parsePrice(text: string): number | null {
  const match = /^\s*(\d{1,7})(?:[.,](\d{1,2}))?\s*$/.exec(text)
  return match ? Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0')) : null
}

export const priceText = (minor: number) => (minor / 100).toFixed(2)

export const formatMoney = (minor: number, currency: string) => new Intl.NumberFormat('es', { style: 'currency', currency }).format(minor / 100)
