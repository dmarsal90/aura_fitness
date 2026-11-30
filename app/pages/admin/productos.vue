<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/productos', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Productos — AURA', robots: 'noindex, nofollow' })

const route = useRoute()
const router = useRouter()
const filter = (name: string) => typeof route.query[name] === 'string' ? route.query[name] as string : ''
const search = ref(filter('q'))
watch(() => filter('q'), (value) => { search.value = value })

const query = computed(() => ({ q: filter('q'), estado: filter('estado'), publico: filter('publico'), categoria: filter('categoria'), pagina: filter('pagina') }))
const { data, error, status, refresh } = await useFetch('/api/catalogo/admin/productos', { query })
const { data: categories } = await useFetch('/api/catalogo/admin/categorias')

// Filters live in the URL; changing one returns to the first page.
function setFilter(name: string, value: string) {
  const next = { ...route.query, [name]: value, ...(name === 'pagina' ? {} : { pagina: '' }) }
  router.replace({ query: Object.fromEntries(Object.entries(next).filter(([, item]) => item)) })
}
const selected = (event: Event) => (event.target as HTMLSelectElement).value
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / (data.value?.pageSize ?? 1))))
const money = (price: { minor: number, currency: string }) => new Intl.NumberFormat('es', { style: 'currency', currency: price.currency }).format(price.minor / 100)
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-5xl">Productos</h1>
      <NuxtLink class="btn-primary" to="/catalogo/panel/productos/nuevo">Nuevo producto</NuxtLink>
    </div>

    <form class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" role="search" @submit.prevent="setFilter('q', search.trim())">
      <input v-model="search" class="field" type="search" maxlength="100" placeholder="Buscar por nombre" aria-label="Buscar por nombre">
      <select class="field" aria-label="Estado" :value="filter('estado')" @change="setFilter('estado', selected($event))">
        <option value="">Todos los estados</option>
        <option v-for="(label, value) in statusLabels" :key="value" :value="value">{{ label }}</option>
      </select>
      <select class="field" aria-label="Público" :value="filter('publico')" @change="setFilter('publico', selected($event))">
        <option value="">Todo público</option>
        <option v-for="(label, value) in audienceLabels" :key="value" :value="value">{{ label }}</option>
      </select>
      <select class="field" aria-label="Categoría" :value="filter('categoria')" @change="setFilter('categoria', selected($event))">
        <option value="">Todas las categorías</option>
        <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
      </select>
    </form>

    <p v-if="error" class="mt-4 text-[var(--aura-error)]" role="alert">{{ adminError(error) }} <button class="underline" type="button" @click="refresh()">Reintentar</button></p>
    <p v-else-if="status === 'pending' && !data" class="mt-6 text-muted" role="status">Cargando productos…</p>
    <p v-else-if="!data?.items.length" class="mt-6 rounded-[18px] border border-line bg-card p-6 text-muted">No hay productos con esos filtros.</p>

    <div v-else class="mt-6 overflow-x-auto rounded-[18px] border border-line bg-card">
      <table class="w-full min-w-[40rem] text-left text-sm">
        <thead class="border-b border-line text-muted">
          <tr><th class="p-4 font-semibold">Producto</th><th class="p-4 font-semibold">Categoría</th><th class="p-4 font-semibold">Público</th><th class="p-4 font-semibold">Precio</th><th class="p-4 font-semibold">Unidades</th><th class="p-4 font-semibold">Estado</th></tr>
        </thead>
        <tbody class="divide-y divide-line">
          <tr v-for="product in data.items" :key="product.id">
            <td class="p-4">
              <NuxtLink class="group flex min-h-11 items-center gap-3 font-semibold text-action" :to="`/catalogo/panel/productos/${product.id}`">
                <!-- The name beside it already says what this is. -->
                <img v-if="product.image" class="h-15 w-12 shrink-0 rounded-control object-cover" :src="product.image" alt="" width="48" height="60" loading="lazy">
                <span v-else class="grid h-15 w-12 shrink-0 place-items-center rounded-control bg-surface text-[10px] font-normal text-muted">Sin foto</span>
                <span class="underline-offset-4 group-hover:underline">{{ product.name }}</span>
              </NuxtLink>
            </td>
            <td class="p-4">{{ product.category }}</td>
            <td class="p-4">{{ audienceLabels[product.audience] }}</td>
            <td class="p-4 whitespace-nowrap">{{ product.price ? money(product.price) : 'Sin precio' }}</td>
            <td class="p-4">{{ product.stock ?? '—' }}</td>
            <td class="p-4"><StatusBadge :status="product.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <nav v-if="data && data.total > data.pageSize" class="mt-4 flex items-center justify-between gap-3 text-sm" aria-label="Páginas">
      <button class="min-h-11 rounded-full border border-line px-4 disabled:opacity-40" type="button" :disabled="data.page <= 1" @click="setFilter('pagina', String(data.page - 1))">Anterior</button>
      <span class="text-muted">Página {{ data.page }} de {{ pages }} · {{ data.total }} productos</span>
      <button class="min-h-11 rounded-full border border-line px-4 disabled:opacity-40" type="button" :disabled="data.page >= pages" @click="setFilter('pagina', String(data.page + 1))">Siguiente</button>
    </nav>
  </div>
</template>
