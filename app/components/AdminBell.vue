<script setup lang="ts">
// The only notifications for now are stock alerts; mail and history are still to be built.
const { data, error, refresh } = useFetch('/api/catalogo/admin/inventario', { key: 'stock-alerts', server: false, lazy: true })
const alerts = computed(() => (data.value?.variants ?? []).filter(variant => variant.active && !variant.archived && variant.state !== 'ok'))
const label = computed(() => error.value ? 'Notificaciones: no se pudieron cargar' : `Notificaciones: ${alerts.value.length}`)

const panel = useTemplateRef<HTMLDetailsElement>('panel')
const close = () => { if (panel.value) panel.value.open = false }
const route = useRoute()
watch(() => route.path, () => { close(); void refresh() })
const outside = (event: Event) => { if (!panel.value?.contains(event.target as Node)) close() }
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => document.removeEventListener('click', outside))
</script>

<template>
  <details ref="panel" class="sm:relative" @toggle="panel?.open && refresh()" @keydown.esc="close">
    <summary class="relative grid size-11 cursor-pointer list-none place-items-center rounded-full hover:bg-surface [&::-webkit-details-marker]:hidden" :aria-label="label" :title="label">
      <svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z M10 20.5a2 2 0 0 0 4 0" /></svg>
      <span v-if="alerts.length" class="absolute top-0.5 right-0.5 min-w-4 rounded-full bg-action px-1 text-center text-[10px] leading-4 font-semibold text-on-action" aria-hidden="true">{{ alerts.length > 99 ? '99+' : alerts.length }}</span>
    </summary>
    <div class="absolute inset-x-4 top-18 z-20 max-h-[70dvh] overflow-y-auto rounded-[18px] border border-line bg-card p-3 shadow-lg sm:inset-x-auto sm:top-12 sm:right-0 sm:w-80">
      <p class="px-2 py-1 font-semibold">Notificaciones</p>
      <p v-if="error" class="px-2 py-2 text-sm text-[var(--aura-error)]" role="alert">{{ adminError(error) }}</p>
      <p v-else-if="!alerts.length" class="px-2 py-2 text-sm text-muted">No hay avisos.</p>
      <ul v-else class="divide-y divide-line">
        <li v-for="variant in alerts" :key="variant.id">
          <NuxtLink class="block min-h-11 rounded-control px-2 py-2 text-sm hover:bg-surface" :to="`/catalogo/panel/productos/${variant.productId}`" @click="close">
            <span class="font-semibold">{{ variant.state === 'out' ? 'Agotado' : `Quedan ${variant.stock}` }}</span> · {{ variant.product }} · {{ variant.label }}
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink class="mt-1 flex min-h-11 items-center px-2 text-sm font-semibold text-action" to="/catalogo/panel/inventario" @click="close">Ver inventario</NuxtLink>
    </div>
  </details>
</template>
