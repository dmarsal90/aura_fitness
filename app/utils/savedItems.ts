export type SelectionLine = { slug: string, variantId: string, quantity: number }
export type Saved = { favorites: string[], selection: SelectionLine[] }

export const MAX_LINES = 20

/** Reads what the browser kept. Anything unexpected is dropped and reported, never trusted. */
export function parseSaved(raw: string | null): Saved & { damaged: boolean } {
  const empty = { favorites: [], selection: [], damaged: false }
  if (!raw) return empty
  try {
    const data = JSON.parse(raw)
    if (data?.version !== 1 || !Array.isArray(data.favorites) || !Array.isArray(data.selection)) return { ...empty, damaged: true }
    const favorites = (data.favorites as unknown[]).filter((item): item is string => typeof item === 'string' && item.length <= 200).slice(0, 200)
    const selection = (data.selection as Partial<SelectionLine>[])
      .filter(line => typeof line?.slug === 'string' && typeof line.variantId === 'string' && Number.isInteger(line.quantity) && line.quantity! >= 1 && line.quantity! <= 99)
      .map(line => ({ slug: line.slug!, variantId: line.variantId!, quantity: line.quantity! }))
      .slice(0, MAX_LINES)
    return { favorites, selection, damaged: favorites.length !== data.favorites.length || selection.length !== data.selection.length }
  }
  catch {
    return { ...empty, damaged: true }
  }
}
