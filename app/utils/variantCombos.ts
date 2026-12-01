// Repeats differing only in case count once; the first way of writing it wins.
const list = (text: string) => text.split(',').map(item => item.trim()).filter(Boolean)
  .filter((item, index, all) => all.findIndex(other => other.toLocaleLowerCase('es') === item.toLocaleLowerCase('es')) === index)

/** Every size with every colour, each with its own code. An empty list counts as "no such attribute". */
export function variantCombos(slug: string, sizes: string, colors: string) {
  const code = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '')
  const options = (text: string) => list(text).length ? list(text) : ['']
  return options(sizes).flatMap(size => options(colors).map((color) => {
    const suffix = [color, size].map(code).filter(Boolean).join('-')
    return { size, color, sku: [code(slug).slice(0, 79 - suffix.length), suffix].filter(Boolean).join('-') }
  }))
}
