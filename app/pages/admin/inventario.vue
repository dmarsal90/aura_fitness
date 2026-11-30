<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/inventario', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Inventario — AURA', robots: 'noindex, nofollow' })

const { data, error, status, refresh } = await useFetch('/api/catalogo/admin/inventario')
const search = ref('')
const state = ref('')
const states: Record<string, string> = { ok: 'Con stock', low: 'Stock bajo', out: 'Agotado' }
const visible = computed(() => {
  const term = search.value.trim().toLocaleLowerCase('es')
  return (data.value?.variants ?? []).filter(variant =>
    (!state.value || variant.state === state.value) && (!term || `${variant.product} ${variant.sku}`.toLocaleLowerCase('es').includes(term)))
})
const stockDialog = useTemplateRef('stockDialog')
const reason = (key: string) => movementReasons[key as keyof typeof movementReasons] ?? key
// Fixed time zone so server and browser render the same text.
const date = (value: string) => new Intl.DateTimeFormat('es', { dateStyle: 'short', timeStyle: 'short', timeZone: 'UTC' }).format(new Date(value))
</script>

<template>
  <div>
    <h1 class="text-5xl">Inventario</h1>

    <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2" role="search">
      <input v-model="search" class="field" type="search" maxlength="100" placeholder="Producto o SKU" aria-label="Buscar por producto o SKU">
      <select v-model="state" class="field" aria-label="Estado del stock">
        <option value="">Todo el stock</option>
        <option v-for="(label, value) in states" :key="value" :value="value">{{ label }}</option>
      </select>
    </div>

    <p v-if="error" class="mt-4 text-[var(--aura-error)]" role="alert">{{ adminError(error) }} <button class="underline" type="button" @click="refresh()">Reintentar</button></p>
    <p v-else-if="status === 'pending' && !data" class="mt-6 text-muted" role="status">Cargando inventario…</p>
    <p v-else-if="!visible.length" class="mt-6 rounded-[18px] border border-line bg-card p-6 text-muted">No hay variantes con esos filtros.</p>

    <div v-else class="relative mt-6 overflow-x-auto rounded-[18px] border border-line bg-card">
      <table class="w-full min-w-[40rem] text-left text-sm">
        <caption class="sr-only">Stock por variante</caption>
        <thead class="border-b border-line text-muted">
          <tr><th class="p-4 font-semibold">Producto</th><th class="p-4 font-semibold">Variante</th><th class="p-4 font-semibold">SKU</th><th class="p-4 font-semibold">Unidades</th><th class="p-4 font-semibold">Estado</th><th class="p-4"><span class="sr-only">Acciones</span></th></tr>
        </thead>
        <tbody class="divide-y divide-line">
          <tr v-for="variant in visible" :key="variant.id">
            <td class="p-4"><NuxtLink class="inline-flex min-h-11 items-center font-semibold text-action underline-offset-4 hover:underline" :to="`/catalogo/panel/productos/${variant.productId}`">{{ variant.product }}</NuxtLink></td>
            <td class="p-4">{{ variant.label }} <span v-if="!variant.active" class="text-muted">(inactiva)</span></td>
            <td class="p-4">{{ variant.sku }}</td>
            <td class="p-4">{{ variant.stock }}</td>
            <td class="p-4 whitespace-nowrap">{{ states[variant.state] }}</td>
            <td class="p-4"><button class="min-h-11 rounded-full border border-line px-4 hover:bg-surface" type="button" :aria-label="`Ajustar stock de ${variant.product} ${variant.label}`" @click="stockDialog?.open(variant.id, `${variant.product} · ${variant.label}`, variant.stock)">Ajustar</button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <section v-if="data" class="mt-8" aria-labelledby="movements-title">
      <h2 id="movements-title" class="text-3xl">Últimos movimientos</h2>
      <p v-if="!data.movements.length" class="mt-3 text-sm text-muted">Todavía no hay movimientos.</p>
      <ul v-else class="mt-3 divide-y divide-line rounded-[18px] border border-line bg-card px-4">
        <li v-for="movement in data.movements" :key="movement.id" class="flex flex-wrap justify-between gap-2 py-3 text-sm">
          <span class="min-w-0"><strong>{{ movement.quantity_delta > 0 ? '+' : '' }}{{ movement.quantity_delta }}</strong> {{ movement.product }} · {{ movement.sku }} · {{ reason(movement.reason) }}<span v-if="movement.note" class="text-muted"> · {{ movement.note }}</span></span>
          <time class="text-muted" :datetime="movement.created_at">{{ date(movement.created_at) }} UTC</time>
        </li>
      </ul>
    </section>

    <StockDialog ref="stockDialog" @done="refresh()" />
  </div>
</template>
