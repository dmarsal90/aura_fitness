<script setup lang="ts">
import catalogDemo from '../../reference/aura-web/contracts/catalog.demo.json'
import type { Product } from '../../reference/aura-web/contracts/catalog-contract'

type SortOrder = 'newest' | 'price-asc' | 'price-desc'

const route = useRoute()
const router = useRouter()
const searchInput = ref(typeof route.query.q === 'string' ? route.query.q : '')
const sortOrder = ref<SortOrder>(isSortOrder(route.query.orden) ? route.query.orden : 'newest')
const isLocalDemo = import.meta.dev && catalogDemo.settings.demo
const demoProducts = catalogDemo.products as Product[]

useSeoMeta({
  title: 'Catálogo — AURA Fitnessportwear',
  description: 'Explora prendas y accesorios de AURA Fitnessportwear.',
  robots: 'noindex, nofollow',
})

function isSortOrder(value: unknown): value is SortOrder {
  return value === 'newest' || value === 'price-asc' || value === 'price-desc'
}

watch(() => route.query.q, (value) => {
  searchInput.value = typeof value === 'string' ? value : ''
})

watch(() => route.query.orden, (value) => {
  if (isSortOrder(value)) sortOrder.value = value
})

const visibleProducts = computed(() => {
  if (!isLocalDemo) return []

  const search = searchInput.value.trim().toLocaleLowerCase('es')
  const category = typeof route.query.categoria === 'string' ? route.query.categoria : ''
  const filtered = demoProducts.filter((product) => {
    const matchesSearch = !search || `${product.name} ${product.description}`.toLocaleLowerCase('es').includes(search)
    const matchesCategory = !category || product.categorySlug === category
    return product.published && matchesSearch && matchesCategory
  })

  return [...filtered].sort((a, b) => {
    if (sortOrder.value === 'price-asc' || sortOrder.value === 'price-desc') {
      const aPrice = Math.min(...a.variants.map(variant => variant.price.minor))
      const bPrice = Math.min(...b.variants.map(variant => variant.price.minor))
      return sortOrder.value === 'price-asc' ? aPrice - bPrice : bPrice - aPrice
    }
    return 0
  })
})

function updateQuery(values: Record<string, string>) {
  const query = { ...route.query }
  for (const [key, value] of Object.entries(values)) {
    if (value) query[key] = value
    else delete query[key]
  }
  return router.replace({ query })
}

function submitSearch() {
  return updateQuery({ q: searchInput.value.trim() })
}

function handleSearchEnter(event: KeyboardEvent) {
  if (event.isComposing) return
  event.preventDefault()
  void submitSearch()
}

function updateSort(value: string) {
  if (!isSortOrder(value)) return
  sortOrder.value = value
  return updateQuery({ orden: value === 'newest' ? '' : value })
}

function formatPrice(minor: number, currency: string) {
  return new Intl.NumberFormat('es', { style: 'currency', currency }).format(minor / 100)
}

function availableSizes(product: Product) {
  return [...new Set(product.variants
    .filter(variant => variant.active && variant.stock > 0)
    .flatMap(variant => variant.attributes.filter(attribute => attribute.key === 'size').map(attribute => attribute.value)))]
}
</script>

<template>
  <section class="py-12 md:px-12 md:py-16" aria-labelledby="catalog-title">
    <p class="mb-4 text-[12px] font-semibold tracking-[.2em] text-muted">AURA · PRENDAS PARA TU RITMO</p>
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 id="catalog-title" class="text-[clamp(2.7rem,9vw,5rem)]">Catálogo</h1>
        <p class="mt-3 max-w-xl text-muted">Encuentra prendas y accesorios para entrenar y para el resto de tu día.</p>
      </div>
      <p v-if="isLocalDemo" class="text-sm text-muted" aria-live="polite">{{ visibleProducts.length }} {{ visibleProducts.length === 1 ? 'producto' : 'productos' }}</p>
    </div>

    <div v-if="isLocalDemo" class="mt-8 rounded-control border border-line bg-surface px-4 py-3 text-sm" role="note">
      <strong class="font-semibold">Vista de demostración.</strong>
      <span class="text-muted"> El producto y sus precios son ficticios para desarrollo; no representan inventario ni una oferta comercial.</span>
    </div>

    <CategoryRail v-if="isLocalDemo" class="mt-8" />

    <div v-if="isLocalDemo" class="mt-8 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
      <form class="group flex min-h-14 flex-1 items-center gap-3 rounded-full border border-line bg-card px-4 shadow-sm transition-colors duration-200 focus-within:border-action sm:max-w-lg sm:px-5" role="search" @submit.prevent="submitSearch">
        <svg class="size-5 shrink-0 fill-none stroke-current text-muted transition-colors group-focus-within:text-action" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
        <label class="sr-only" for="catalog-search">Buscar productos</label>
        <input id="catalog-search" v-model="searchInput" class="min-h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" type="search" enterkeyhint="search" placeholder="Buscar prendas y accesorios" @keydown.enter="handleSearchEnter">
        <button class="h-11 min-h-11 min-w-20 self-center rounded-full bg-action px-4 text-sm font-semibold text-on-action transition-transform duration-150 hover:opacity-90 active:scale-95" type="submit">Buscar</button>
      </form>

      <label class="flex min-h-12 items-center justify-between gap-4 rounded-control border border-line bg-card px-4 text-sm sm:justify-start">
        <span class="text-muted">Ordenar por</span>
        <select class="max-w-40 bg-transparent font-semibold outline-none" :value="sortOrder" @change="updateSort(($event.target as HTMLSelectElement).value)">
          <option value="newest">Relevancia</option>
          <option value="price-asc">Menor precio</option>
          <option value="price-desc">Mayor precio</option>
        </select>
      </label>
    </div>

    <div v-if="!isLocalDemo" class="mt-8 rounded-[18px] border border-line bg-card p-6 md:rounded-card md:p-8" role="status">
      <p class="font-editorial text-2xl">Estamos preparando el catálogo.</p>
      <p class="mt-2 text-sm text-muted">Las prendas y su información comercial aparecerán aquí cuando estén disponibles.</p>
    </div>

    <div v-else-if="visibleProducts.length" class="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <article v-for="product in visibleProducts" :key="product.id" class="min-w-0">
        <div class="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[18px] bg-surface md:rounded-card">
          <img v-if="product.images[0]?.url" class="size-full object-cover" :src="product.images[0].url" :alt="product.images[0].alt || product.name" loading="lazy">
          <div v-else class="grid size-full place-content-center justify-items-center gap-3 p-6 text-center" role="img" aria-label="Fotografía de producto pendiente">
            <span class="grid size-24 place-items-center rounded-full border border-line bg-card/70 font-editorial text-4xl text-action" aria-hidden="true">A</span>
            <span class="text-xs tracking-wide text-muted">Fotografía pendiente</span>
          </div>
          <span class="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-[10px] font-semibold tracking-wider">DEMO</span>
        </div>
        <div class="flex items-start justify-between gap-4 pt-4">
          <div>
            <h2 class="font-semibold">{{ product.name }}</h2>
            <p class="mt-1 text-sm text-muted">{{ availableSizes(product).length ? `Tallas ${availableSizes(product).join(', ')}` : 'Sin tallas disponibles' }}</p>
          </div>
          <p class="shrink-0 text-sm font-semibold">{{ formatPrice(Math.min(...product.variants.filter(variant => variant.active).map(variant => variant.price.minor)), product.variants[0]?.price.currency ?? 'USD') }}</p>
        </div>
        <p class="mt-2 text-xs text-muted">Muestra local; no disponible para consulta comercial.</p>
      </article>
    </div>

    <div v-else-if="isLocalDemo" class="mt-8 rounded-[18px] border border-line bg-card p-8 text-center md:rounded-card md:p-12" role="status">
      <p class="font-editorial text-2xl">No hay resultados para esta selección.</p>
      <p class="mt-2 text-sm text-muted">Prueba con otra búsqueda o vuelve a ver todo el catálogo.</p>
      <NuxtLink class="mt-5 inline-flex min-h-11 items-center font-semibold text-action" to="/catalogo">Ver todos los productos</NuxtLink>
    </div>
  </section>
</template>
