<script setup lang="ts">
type SortOrder = 'newest' | 'price-asc' | 'price-desc'

const route = useRoute()
const router = useRouter()
const searchInput = ref(typeof route.query.q === 'string' ? route.query.q : '')
const sortOrder = ref<SortOrder>(isSortOrder(route.query.orden) ? route.query.orden : 'newest')
const { data: products, error: loadError } = await useFetch('/api/tienda/productos', { default: () => [] })
type Product = (typeof products.value)[number]
const hasCatalog = computed(() => products.value.length > 0)
const audience = computed(() => route.query.publico === 'women' || route.query.publico === 'men' ? route.query.publico : '')

const title = 'Catálogo — AURA Fitnessportwear'
const description = 'Explora prendas y accesorios de AURA Fitnessportwear.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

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
  const search = searchInput.value.trim().toLocaleLowerCase('es')
  const category = typeof route.query.categoria === 'string' ? route.query.categoria : ''
  const sizes = queryValues('talla').map(value => value.toLocaleLowerCase('es'))
  const colors = queryValues('color').map(value => value.toLocaleLowerCase('es'))
  const onlyAvailable = route.query.disponible === '1'
  const collection = typeof route.query.coleccion === 'string' ? route.query.coleccion : ''
  const filtered = products.value.filter((product) => {
    const matchesSearch = !search || `${product.name} ${product.description}`.toLocaleLowerCase('es').includes(search)
    const matchesCategory = !category || product.categorySlug === category
    const matchesAudience = !audience.value || product.audience === audience.value || product.audience === 'unisex'
    const matchesVariant = product.variants.some((variant) => {
      if (!variant.active || (onlyAvailable && variant.stock <= 0)) return false
      const matchesSize = !sizes.length || sizes.some(size => variant.attributes.some(attribute => attribute.key === 'size' && attribute.value.toLocaleLowerCase('es') === size))
      const matchesColor = !colors.length || colors.some(color => variant.attributes.some(attribute => attribute.key === 'color' && attribute.value.toLocaleLowerCase('es') === color))
      return matchesSize && matchesColor
    })
    return matchesSearch && matchesCategory && matchesAudience && matchesVariant && (!collection || product.collectionSlugs.includes(collection))
  })

  return [...filtered].sort((a, b) => {
    if (sortOrder.value === 'price-asc' || sortOrder.value === 'price-desc') {
      return sortOrder.value === 'price-asc' ? minPrice(a) - minPrice(b) : minPrice(b) - minPrice(a)
    }
    return 0
  })
})

const pagination = computed(() => paginate(visibleProducts.value.length, route.query.pagina))
const page = computed(() => pagination.value.page)
const pageCount = computed(() => pagination.value.pageCount)
const pagedProducts = computed(() => visibleProducts.value.slice(pagination.value.start, pagination.value.end))
const pageLink = (number: number) => ({ query: { ...route.query, pagina: number > 1 ? String(number) : undefined } })
const grid = useTemplateRef<HTMLElement>('grid')
watch(page, () => grid.value?.scrollIntoView({ block: 'start' }))

// Listed products always have an active variant (see matchesVariant).
function minPrice(product: Product) {
  return Math.min(...product.variants.filter(variant => variant.active).map(variant => variant.price.minor))
}

function queryValues(key: string) {
  const value = route.query[key]
  if (typeof value === 'string') return [value]
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []
}

function updateQuery(values: Record<string, string | string[]>) {
  // Empty strings and arrays remove their parameter.
  // Any filter, search or sort starts again from the first page.
  const query = Object.fromEntries(Object.entries({ ...route.query, pagina: '', ...values }).filter(([, value]) => value?.length))
  return router.replace({ query })
}

const attributeValues = (key: string) => [...new Set(products.value.flatMap(product => product.variants.flatMap(variant => variant.attributes.filter(attribute => attribute.key === key).map(attribute => attribute.value))))]
const sizeOptions = computed(() => attributeValues('size'))
const colorOptions = computed(() => attributeValues('color'))
const selectedSizes = computed(() => queryValues('talla'))
const selectedColors = computed(() => queryValues('color'))
const onlyAvailable = computed(() => route.query.disponible === '1')
const activeFilterCount = computed(() => selectedSizes.value.length + selectedColors.value.length + Number(onlyAvailable.value))

function toggleFilter(key: 'talla' | 'color', value: string) {
  const current = queryValues(key)
  const next = current.includes(value) ? current.filter(entry => entry !== value) : [...current, value]
  return updateQuery({ [key]: next })
}

function updateAvailability(event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  return updateQuery({ disponible: checked ? '1' : '' })
}

function clearFilters() {
  return updateQuery({ categoria: '', coleccion: '', publico: '', talla: [], color: [], disponible: '' })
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
</script>

<template>
  <section class="py-12 md:px-12 md:py-16" aria-labelledby="catalog-title">
    <p class="mb-4 text-[12px] font-semibold tracking-[.2em] text-muted">AURA · PRENDAS PARA TU RITMO</p>
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 id="catalog-title" class="text-[clamp(2.7rem,9vw,5rem)]">Catálogo</h1>
        <p class="mt-3 max-w-xl text-muted">Encuentra prendas y accesorios para entrenar y para el resto de tu día.</p>
      </div>
      <p v-if="hasCatalog" class="text-sm text-muted" aria-live="polite">{{ visibleProducts.length }} {{ visibleProducts.length === 1 ? 'producto' : 'productos' }}<template v-if="pageCount > 1"> · página {{ page }} de {{ pageCount }}</template></p>
    </div>

    <CategoryRail v-if="hasCatalog" class="mt-8" />

    <div v-if="hasCatalog" class="mt-6 flex flex-wrap gap-2" role="group" aria-label="Público">
      <button v-for="option in [{ value: '', label: 'Todo' }, { value: 'women', label: 'Mujer' }, { value: 'men', label: 'Hombre' }]" :key="option.label" class="min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors" :class="audience === option.value ? 'border-action bg-action text-on-action' : 'border-line hover:border-action'" type="button" :aria-pressed="audience === option.value" @click="updateQuery({ publico: option.value })">{{ option.label }}</button>
    </div>

    <div v-if="hasCatalog" class="mt-8 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
      <form class="group flex h-15 min-w-0 items-center gap-3 rounded-full border border-line bg-card pr-2 pl-5 shadow-sm transition-[border-color,box-shadow] duration-150 focus-within:border-focus focus-within:ring-3 focus-within:ring-focus/25 sm:max-w-lg sm:flex-1" role="search" @submit.prevent="submitSearch">
        <svg class="size-5 shrink-0 fill-none stroke-current text-muted transition-colors group-focus-within:text-action" viewBox="0 0 24 24" stroke-width="1.6" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
        <label class="sr-only" for="catalog-search">Buscar productos</label>
        <input id="catalog-search" v-model="searchInput" class="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:cursor-pointer [&::-webkit-search-cancel-button]:grayscale" type="search" enterkeyhint="search" placeholder="¿Qué buscas?" @keydown.enter="handleSearchEnter">
        <button class="h-11 shrink-0 rounded-full bg-action px-5 text-sm font-semibold text-on-action transition-[opacity,scale] duration-150 hover:opacity-90 motion-safe:active:scale-95" type="submit">Buscar</button>
      </form>

      <label class="flex h-15 shrink-0 items-center justify-between gap-4 whitespace-nowrap rounded-full border border-line bg-card px-5 text-sm shadow-sm transition-[border-color,box-shadow] duration-150 focus-within:border-focus focus-within:ring-3 focus-within:ring-focus/25 sm:justify-start">
        <span class="text-muted">Ordenar por</span>
        <select class="h-11 max-w-40 cursor-pointer bg-transparent font-semibold outline-none" :value="sortOrder" @change="updateSort(($event.target as HTMLSelectElement).value)">
          <option value="newest">Relevancia</option>
          <option value="price-asc">Menor precio</option>
          <option value="price-desc">Mayor precio</option>
        </select>
      </label>
    </div>

    <details v-if="hasCatalog" class="group mt-4 rounded-2xl border border-line bg-card shadow-sm">
      <summary class="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-3 font-semibold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
        <span>Filtrar productos</span>
        <span class="flex items-center gap-3 text-sm text-muted">
          <span v-if="activeFilterCount" class="grid size-6 place-items-center rounded-full bg-action text-xs font-semibold text-on-action">{{ activeFilterCount }}</span>
          <svg class="size-4 fill-none stroke-current transition-transform group-open:rotate-180" viewBox="0 0 24 24" stroke-width="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </summary>
      <div class="grid gap-6 border-t border-line px-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
        <fieldset v-if="sizeOptions.length" class="min-w-0">
          <legend class="mb-3 text-sm font-semibold">Talla</legend>
          <div class="flex flex-wrap gap-2">
            <button v-for="size in sizeOptions" :key="size" class="min-h-11 min-w-11 rounded-full border px-4 text-sm transition-colors" :class="selectedSizes.includes(size) ? 'border-action bg-action text-on-action' : 'border-line hover:border-action'" type="button" :aria-pressed="selectedSizes.includes(size)" @click="toggleFilter('talla', size)">{{ size }}</button>
          </div>
        </fieldset>

        <fieldset v-if="colorOptions.length" class="min-w-0">
          <legend class="mb-3 text-sm font-semibold">Color</legend>
          <div class="flex flex-wrap gap-2">
            <button v-for="color in colorOptions" :key="color" class="min-h-11 rounded-full border px-4 text-sm transition-colors" :class="selectedColors.includes(color) ? 'border-action bg-action text-on-action' : 'border-line hover:border-action'" type="button" :aria-pressed="selectedColors.includes(color)" @click="toggleFilter('color', color)">{{ color }}</button>
          </div>
        </fieldset>

        <div class="flex flex-col items-start justify-between gap-4 sm:col-span-2 lg:col-span-1">
          <label class="flex min-h-11 items-center gap-3 text-sm">
            <input class="size-5 accent-action" type="checkbox" :checked="onlyAvailable" @change="updateAvailability">
            <span>Solo disponibles</span>
          </label>
          <button v-if="activeFilterCount || route.query.categoria || route.query.coleccion || audience" class="min-h-11 font-semibold text-action underline-offset-4 hover:underline" type="button" @click="clearFilters">Limpiar filtros</button>
        </div>
      </div>
    </details>

    <div v-if="loadError" class="mt-8 rounded-[18px] border border-line bg-card p-6" role="alert">
      <p class="font-editorial text-2xl">No pudimos cargar el catálogo.</p>
      <p class="mt-2 text-sm text-muted">Inténtalo de nuevo en un momento.</p>
    </div>

    <div v-else-if="!hasCatalog" class="mt-8 rounded-[18px] border border-line bg-card p-6 md:rounded-card md:p-8" role="status">
      <p class="font-editorial text-2xl">Estamos preparando el catálogo.</p>
      <p class="mt-2 text-sm text-muted">Las prendas y su información comercial aparecerán aquí cuando estén disponibles.</p>
    </div>

    <template v-else-if="visibleProducts.length">
      <div ref="grid" class="mt-8 grid scroll-mt-4 grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ProductCard v-for="product in pagedProducts" :key="product.id" :product="product" />
      </div>
      <nav v-if="pageCount > 1" class="mt-12 flex items-center justify-between gap-4" aria-label="Páginas del catálogo">
        <NuxtLink v-if="page > 1" class="inline-flex min-h-12 items-center rounded-full border border-control px-6 text-sm font-semibold hover:bg-surface" :to="pageLink(page - 1)" rel="prev">← Anterior</NuxtLink>
        <span v-else aria-hidden="true" />
        <span class="text-sm text-muted" aria-current="page">Página {{ page }} de {{ pageCount }}</span>
        <NuxtLink v-if="page < pageCount" class="inline-flex min-h-12 items-center rounded-full border border-control px-6 text-sm font-semibold hover:bg-surface" :to="pageLink(page + 1)" rel="next">Siguiente →</NuxtLink>
        <span v-else aria-hidden="true" />
      </nav>
    </template>

    <div v-else class="mt-8 rounded-[18px] border border-line bg-card p-8 text-center md:rounded-card md:p-12" role="status">
      <p class="font-editorial text-2xl">No hay resultados para esta selección.</p>
      <p class="mt-2 text-sm text-muted">Prueba con otra búsqueda o vuelve a ver todo el catálogo.</p>
      <NuxtLink class="mt-5 inline-flex min-h-11 items-center font-semibold text-action" to="/catalogo">Ver todos los productos</NuxtLink>
    </div>
  </section>
</template>
