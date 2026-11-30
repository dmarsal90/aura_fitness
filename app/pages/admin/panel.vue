<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Panel — AURA', robots: 'noindex, nofollow' })

const { data, error, refresh } = await useFetch('/api/catalogo/admin/resumen')

const indicators = computed(() => {
  const summary = data.value
  return [
    { label: 'Productos publicados', value: summary?.published, hint: 'En la base del catálogo' },
    { label: 'Unidades en inventario', value: summary?.stock?.units, hint: 'Variantes activas, sin archivados' },
    { label: 'Clics de WhatsApp', value: summary?.clicks, hint: 'Últimos 14 días' },
    { label: 'Stock bajo o agotado', value: summary?.stock ? `${summary.stock.low} / ${summary.stock.out}` : null, hint: 'Variantes con 1 a 3 unidades / sin unidades' },
  ]
})
const peak = computed(() => Math.max(1, ...(data.value?.trend ?? []).map(day => day.count)))
const mostInCategory = computed(() => Math.max(1, ...(data.value?.categories ?? []).map(item => item.count)))
const shortDay = (day: string) => `${day.slice(8, 10)}/${day.slice(5, 7)}`
</script>

<template>
  <div>
    <h1 class="text-5xl">Dashboard</h1>
    <p v-if="error" class="mt-4 text-[var(--aura-error)]" role="alert">{{ adminError(error) }} <button class="underline" type="button" @click="refresh()">Reintentar</button></p>
    <p v-if="data?.demo" class="mt-4 rounded-control border border-line bg-surface px-4 py-3 text-sm" role="note"><strong>Hay datos de demostración.</strong> Los productos «(demo)» y los clics son inventados.</p>

    <ul class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <li v-for="item in indicators" :key="item.label" class="rounded-[18px] border border-line bg-card p-5">
        <p class="text-sm text-muted">{{ item.label }}</p>
        <p class="mt-2 font-editorial text-4xl">{{ item.value ?? 'No disponible' }}</p>
        <p class="mt-2 text-xs text-muted">{{ item.hint }}</p>
      </li>
    </ul>

    <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
      <section class="rounded-[18px] border border-line bg-card p-5">
        <h2 class="text-2xl">Tendencia de consultas</h2>
        <p v-if="data?.clicks == null" class="mt-3 text-sm text-muted">No hay datos todavía.</p>
        <ol v-else class="mt-4 flex h-40 items-end gap-1" aria-label="Clics de WhatsApp por día">
          <li v-for="(day, index) in data.trend" :key="day.day" class="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1" :title="`${shortDay(day.day)}: ${day.count} clics`">
            <span class="text-[11px] text-muted" aria-hidden="true">{{ day.count }}</span>
            <span class="w-full rounded-t bg-action" :style="{ height: `${(day.count / peak) * 70}%` }" aria-hidden="true" />
            <span class="text-[10px] text-muted" :class="index % 3 && 'invisible'" aria-hidden="true">{{ shortDay(day.day) }}</span>
            <span class="sr-only">{{ shortDay(day.day) }}: {{ day.count }} clics</span>
          </li>
        </ol>
      </section>

      <section class="rounded-[18px] border border-line bg-card p-5">
        <h2 class="text-2xl">Productos por categoría</h2>
        <p v-if="!data?.categories.length" class="mt-3 text-sm text-muted">No hay datos todavía.</p>
        <ul v-else class="mt-4 grid grid-cols-1 gap-3">
          <li v-for="item in data.categories" :key="item.name" class="text-sm">
            <span class="flex justify-between gap-3"><span class="truncate">{{ item.name }}</span><span>{{ item.count }}</span></span>
            <span class="mt-1 block h-2 rounded-full bg-surface" aria-hidden="true"><span class="block h-full rounded-full bg-action" :style="{ width: `${(item.count / mostInCategory) * 100}%` }" /></span>
          </li>
        </ul>
      </section>

      <section class="rounded-[18px] border border-line bg-card p-5">
        <h2 class="text-2xl">Acciones rápidas</h2>
        <div class="mt-4 flex flex-wrap gap-3">
          <NuxtLink class="btn-primary" to="/catalogo/panel/productos/nuevo">Nuevo producto</NuxtLink>
          <NuxtLink class="inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold hover:bg-surface" to="/catalogo/panel/categorias">Ver categorías</NuxtLink>
        </div>
      </section>

      <section class="rounded-[18px] border border-line bg-card p-5">
        <h2 class="text-2xl">Productos recientes</h2>
        <p v-if="!data?.recent.length" class="mt-3 text-sm text-muted">Aquí verás los últimos productos que edites.</p>
        <ul v-else class="mt-3 divide-y divide-line">
          <li v-for="product in data.recent" :key="product.id">
            <NuxtLink class="flex min-h-11 items-center justify-between gap-3 text-sm hover:text-action" :to="`/catalogo/panel/productos/${product.id}`"><span class="truncate">{{ product.name }}</span><StatusBadge :status="product.status" /></NuxtLink>
          </li>
        </ul>
      </section>

      <section class="rounded-[18px] border border-line bg-surface p-5 lg:col-span-2">
        <h2 class="text-2xl">Portada actual</h2>
        <img class="mt-4 h-48 w-auto" src="/hero/model.webp" alt="Foto de la portada: modelo con top y mallas deportivas negras" width="960" height="987">
        <NuxtLink class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-action" to="/">Ver la tienda</NuxtLink>
      </section>
    </div>
  </div>
</template>
