import { z } from 'zod'

export function slugify(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '')
}

const slug = z.string().trim().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$|^$/)
const status = z.enum(['draft', 'published', 'archived'])

export const categoryInput = z.strictObject({
  name: z.string().trim().min(1).max(120),
  slug,
  description: z.string().trim().max(2000),
  status,
  sort_order: z.int().min(0).max(9999),
})

export const productInput = z.strictObject({
  name: z.string().trim().min(1).max(180),
  slug,
  description: z.string().trim().max(4000),
  category_id: z.uuid(),
  audience: z.enum(['women', 'men', 'unisex']),
  featured: z.boolean(),
  // The database refuses to publish without a sellable variant.
  status: z.enum(['draft', 'archived', 'published']),
})

const money = z.int().min(0).max(1_000_000_000)

export const variantInput = z.strictObject({
  sku: z.string().trim().min(1).max(80),
  price_minor: money,
  compare_at_price_minor: money.nullable(),
  currency: z.string().regex(/^[A-Z]{3}$/),
  active: z.boolean(),
  size: z.string().trim().max(40),
  color: z.string().trim().max(40),
  swatch: z.string().regex(/^#[0-9a-fA-F]{6}$/).nullable(),
  initial_stock: z.int().min(0).max(100_000),
}).refine(value => value.compare_at_price_minor === null || value.compare_at_price_minor > value.price_minor, { path: ['compare_at_price_minor'] })

export const stockInput = z.strictObject({
  delta: z.int().min(-100_000).max(100_000).refine(value => value !== 0),
  reason: z.enum(['restock', 'correction', 'sale', 'return', 'damage', 'other']),
  note: z.string().trim().max(500),
  key: z.uuid(),
})

/** An edit also says which version it started from. */
export const version = z.iso.datetime({ offset: true })

/** Text typed in a search box, with LIKE wildcards taken literally. */
export function likePattern(text: string): string {
  return `%${text.trim().slice(0, 100).replace(/[\\%_]/g, '\\$&')}%`
}

type ProductRow = {
  id: string
  name: string
  slug: string
  status: string
  audience: string
  updated_at: string
  categories: unknown
  product_variants: { stock: number, price_minor: number, currency: string, active: boolean }[]
  product_images?: { id: string, sort_order: number, media_assets: { object_key: string } | null }[]
}

/** One row of the product table. No variants means no stock and no price, not zero. */
export function toListItem({ categories, product_variants, product_images, ...product }: ProductRow) {
  const main = [...product_images ?? []].sort((a, b) => a.sort_order - b.sort_order || a.id.localeCompare(b.id))[0]?.media_assets
  const active = product_variants.filter(variant => variant.active)
  const cheapest = [...active].sort((a, b) => a.price_minor - b.price_minor)[0]
  return {
    ...product,
    image: main ? mediaUrl(main.object_key) : demoImages(product.slug, product.name)[0]?.url ?? null,
    category: (categories as { name: string } | null)?.name ?? '',
    stock: active.length ? active.reduce((sum, variant) => sum + variant.stock, 0) : null,
    price: cheapest ? { minor: cheapest.price_minor, currency: cheapest.currency } : null,
  }
}

// shortcut: hand-written row types; generate them with `supabase gen types` once the schema settles.
export type CategoryRow = { id: string, name: string, slug: string, description: string, status: string, sort_order: number, updated_at: string, products: { count: number }[] }
export type ProductDetail = { id: string, name: string, slug: string, description: string, category_id: string, audience: string, featured: boolean, status: string, updated_at: string }

export function saveVariantArgs(productId: string, variantId: string | null, input: z.infer<typeof variantInput>, updatedAt: string | null) {
  return {
    p_product: productId, p_variant: variantId, p_sku: input.sku, p_price: input.price_minor, p_compare: input.compare_at_price_minor,
    p_currency: input.currency, p_active: input.active, p_size: input.size, p_color: input.color, p_swatch: input.swatch,
    p_initial_stock: input.initial_stock, p_updated_at: updatedAt,
  }
}

export const VARIANT_COLUMNS = 'id, sku, price_minor, compare_at_price_minor, currency, stock, active, updated_at, variant_attribute_values(attribute_values(value, swatch_hex, attributes(key, label)))'

export type VariantRow = {
  id: string, sku: string, price_minor: number, compare_at_price_minor: number | null, currency: string, stock: number, active: boolean, updated_at: string
  variant_attribute_values: { attribute_values: { value: string, swatch_hex: string | null, attributes: { key: string, label: string } } | null }[]
}

/** Colour before size, which is the order shoppers pick them in. */
export function toVariant({ variant_attribute_values, ...variant }: VariantRow) {
  const attributes = variant_attribute_values
    .flatMap(row => row.attribute_values ? [row.attribute_values] : [])
    .map(item => ({ key: item.attributes.key, label: item.attributes.label, value: item.value, ...(item.swatch_hex ? { hex: item.swatch_hex } : {}) }))
    .sort((a, b) => a.key.localeCompare(b.key))
  return { ...variant, attributes }
}

export const PUBLIC_PRODUCT_COLUMNS = `id, slug, name, description, featured, audience, published_at, categories(slug, name), product_variants(${VARIANT_COLUMNS}), product_images(id, alt_text, sort_order, media_assets(object_key, width, height)), product_collections(collections(slug))`

export type PublicProductRow = {
  id: string, slug: string, name: string, description: string, featured: boolean, audience: 'women' | 'men' | 'unisex', published_at: string
  categories: { slug: string, name: string } | null
  product_variants: VariantRow[]
  product_images?: { id: string, alt_text: string, sort_order: number, media_assets: { object_key: string, width: number, height: number } | null }[]
  product_collections?: { collections: { slug: string } | null }[]
}

// shortcut: sample photos for the demo products only, until the media library can upload real ones.
const DEMO_PHOTOS: Record<string, [file: string, width: number, height: number]> = {
  'legging-alto-demo': ['leggings-black-seated', 268, 372],
  'legging-bolsillos-demo': ['set-mauve', 258, 372],
  'top-cruzado-demo': ['top-lilac-closeup', 258, 372],
  'top-seamless-demo': ['hero-black', 287, 372],
  'biker-demo': ['biker-black', 268, 362],
  'sudadera-capucha-demo': ['hoodie-black', 258, 362],
  'sudadera-corta-demo': ['hoodie-ivory', 287, 362],
}

export const mediaUrl = (key: string) => `/images/${key}`

export function demoImages(slug: string, name: string) {
  const photo = DEMO_PHOTOS[slug]
  return photo ? [{ id: slug, url: `/images/demo/${photo[0]}.webp`, alt: `${name}: foto de muestra`, width: photo[1], height: photo[2] }] : []
}

/** The storefront contract: no draft data, no versions, only what a shopper may see. */
export function toStoreProduct(row: PublicProductRow) {
  const uploaded = [...row.product_images ?? []]
    .sort((a, b) => a.sort_order - b.sort_order || a.id.localeCompare(b.id))
    .flatMap(({ id, alt_text, media_assets: file }) => file ? [{ id, url: mediaUrl(file.object_key), alt: alt_text, width: file.width, height: file.height }] : [])
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    audience: row.audience,
    categorySlug: row.categories?.slug ?? '',
    categoryName: row.categories?.name ?? '',
    collectionSlugs: (row.product_collections ?? []).flatMap(link => link.collections ? [link.collections.slug] : []),
    published: true,
    featured: row.featured,
    images: uploaded.length ? uploaded : demoImages(row.slug, row.name),
    variants: row.product_variants.filter(variant => variant.active).map(toVariant).map(variant => ({
      id: variant.id,
      sku: variant.sku,
      attributes: variant.attributes,
      price: { minor: variant.price_minor, currency: variant.currency },
      stock: variant.stock,
      images: [],
      active: true,
    })),
  }
}
