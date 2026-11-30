const KEY = 'aura-saved'

/** Favourites and the inquiry list, kept only in this browser. */
export function useSaved() {
  const favorites = useState<string[]>('favorites', () => [])
  const selection = useState<SelectionLine[]>('selection', () => [])
  // False on the server and until the browser copy is read, so both render the same first.
  const ready = useState('saved-ready', () => false)
  const damaged = useState('saved-damaged', () => false)

  function load() {
    let raw: string | null = null
    try {
      raw = localStorage.getItem(KEY)
    }
    catch { /* private mode: start empty */ }
    const saved = parseSaved(raw)
    favorites.value = saved.favorites
    selection.value = saved.selection
    damaged.value = saved.damaged
    ready.value = true
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, favorites: favorites.value, selection: selection.value }))
    }
    catch { /* full or blocked storage: the list lasts until the tab closes */ }
  }

  function toggleFavorite(slug: string) {
    favorites.value = favorites.value.includes(slug) ? favorites.value.filter(item => item !== slug) : [...favorites.value, slug]
    persist()
  }

  /** Returns false when the list is already full. */
  function addToSelection(line: SelectionLine) {
    const existing = selection.value.find(item => item.variantId === line.variantId)
    if (!existing && selection.value.length >= MAX_LINES) return false
    selection.value = existing
      ? selection.value.map(item => item === existing ? line : item)
      : [...selection.value, line]
    persist()
    return true
  }

  function setQuantity(variantId: string, quantity: number) {
    selection.value = selection.value.map(item => item.variantId === variantId ? { ...item, quantity } : item)
    persist()
  }

  function removeFromSelection(variantId: string) {
    selection.value = selection.value.filter(item => item.variantId !== variantId)
    persist()
  }

  return { favorites, selection, ready, damaged, load, toggleFavorite, addToSelection, setQuantity, removeFromSelection }
}
