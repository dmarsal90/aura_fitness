<script setup lang="ts">
useSeoMeta({ title: 'Favoritos — AURA Fitnessportwear', robots: 'noindex, nofollow' })

const { favorites, ready, damaged } = useSaved()
const { data: products, error, refresh } = await useFetch('/api/tienda/productos', { default: () => [] })
onMounted(() => refresh())
const saved = computed(() => products.value.filter(product => favorites.value.includes(product.slug)))
const missing = computed(() => favorites.value.filter(slug => !products.value.some(product => product.slug === slug)))
</script>

<template>
  <section class="py-12 md:px-12 md:py-16" aria-labelledby="favorites-title">
    <h1 id="favorites-title" class="text-[clamp(2.7rem,9vw,5rem)]">Favoritos</h1>
    <p class="mt-3 text-muted">Se guardan solo en este navegador.</p>
    <p v-if="damaged" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">No pudimos leer parte de lo que tenías guardado.</p>
    <p v-if="!ready" class="mt-8 text-muted" role="status">Cargando…</p>
    <p v-else-if="error" class="mt-8 text-[var(--aura-error)]" role="alert">No pudimos cargar los productos. Inténtalo de nuevo.</p>
    <div v-else-if="!favorites.length" class="mt-8 rounded-card border border-line bg-card p-8 text-center">
      <p class="font-editorial text-2xl">Todavía no tienes favoritos.</p>
      <NuxtLink class="btn-primary mt-5" to="/catalogo">Explorar catálogo</NuxtLink>
    </div>
    <template v-else>
      <p v-if="missing.length" class="mt-4 text-sm text-muted">{{ missing.length === 1 ? 'Una prenda guardada ya no está disponible.' : `${missing.length} prendas guardadas ya no están disponibles.` }}</p>
      <div class="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-4">
        <ProductCard v-for="product in saved" :key="product.id" :product="product" />
      </div>
    </template>
  </section>
</template>
