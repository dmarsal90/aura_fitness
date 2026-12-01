/** Ten at a time: most visitors are on a phone and should not scroll through the whole catalog. */
export const PAGE_SIZE = 10

/** The requested page, kept inside what exists; anything that is not a plain number (repeated or odd parameters) means the first. */
export function paginate(total: number, requested: unknown, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(total / size))
  const wanted = typeof requested === 'string' && /^\d{1,6}$/.test(requested) ? Number(requested) : 1
  const page = Math.min(Math.max(wanted, 1), pageCount)
  return { page, pageCount, start: (page - 1) * size, end: page * size }
}
