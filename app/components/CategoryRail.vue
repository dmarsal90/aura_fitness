<script setup lang="ts">
// shape: filled volume; line: thick stroke with the same volume; detail: light seams on top.
const icons: { name: string, shape: string, line?: string, detail?: string }[] = [
  { name: 'Todo', shape: 'M18 24h28l3 24q0 5-5 5H20q-5 0-5-5z', line: 'M25 27v-8a7 7 0 0 1 14 0v8', detail: 'M21 31h22' },
  { name: 'Leggings', shape: 'M22 11h20l1 9-3 34h-6l-2-27-2 27h-6l-3-34z', detail: 'M23 17h18M32 20v7' },
  { name: 'Tops', shape: 'M20 15h6c0 7 2 11 6 11s6-4 6-11h6c0 8 2 12 5 15v13q0 4-4 4H19q-4 0-4-4V30c3-3 5-7 5-15z', detail: 'M17 39h30' },
  { name: 'Camisetas', shape: 'M24 13q8 7 16 0l13 7-5 11-6-3v22q0 3-3 3H25q-3 0-3-3V28l-6 3-5-11z', detail: 'M25 15q7 8 14 0' },
  { name: 'Sudaderas', shape: 'M24 19c0-13 16-13 16 0l10 5 5 25-7 2-5-17v18q0 2-2 2H23q-2 0-2-2V34l-5 17-7-2 5-25z', detail: 'M25 18q7 11 14 0M26 41h12l3 8H23zM29 25v7M35 25v7' },
  { name: 'Chaquetas', shape: 'M23 13l9 4 9-4 10 7 4 29-7 1-5-20v22q0 2-2 2H23q-2 0-2-2V30l-5 20-7-1 4-29z', detail: 'M32 18v35M25 15l7 9 7-9M23 41l5-5M41 41l-5-5' },
  { name: 'Shorts', shape: 'M18 18h28l6 28-15 3-5-15-5 15-15-3z', detail: 'M17 24h30M32 24v10M29 24l-2 7M35 24l2 7' },
  { name: 'Bikers', shape: 'M21 12h22l4 40-12 1-3-27-3 27-12-1z', detail: 'M20 19h24M19 46l10 1M45 46l-10 1' },
  { name: 'Conjuntos', shape: 'M22 8h5c0 5 2 7 5 7s5-2 5-7h5c0 6 1 8 4 10v9H18v-9c3-2 4-4 4-10zM21 33h22l3 22-11 1-3-13-3 13-11-1z', detail: 'M19 23h26M21 38h22' },
  { name: 'Accesorios', shape: 'M12 35q0-3 3-3h4q4 0 4 4v13q0 4-4 4h-2q-5 0-5-5zM52 35q0-3-3-3h-4q-4 0-4 4v13q0 4 4 4h2q5 0 5-5z', line: 'M15 36v-6a17 17 0 0 1 34 0v6' },
  { name: 'Suplementos', shape: 'M22 9h20q2 0 2 2v6H20v-6q0-2 2-2zM19 19h26q4 4 4 9v22q0 5-5 5H20q-5 0-5-5V28q0-5 4-9z', detail: 'M34 28l-8 11h6l-2 9 8-11h-6z' },
  { name: 'Ofertas', shape: 'M11 15q0-4 4-4h17q2 0 4 2l17 17q3 3 0 6L36 53q-3 3-6 0L13 36q-2-2-2-4z', detail: 'M19 19h.1M27 40l14-14M29 28h.1M39 38h.1' },
]

// The categories are the published ones; an icon is matched by name, with the bag for the rest.
const { data } = await useFetch('/api/tienda/categorias', { default: () => [] })
const items = computed(() => {
  const plain = (name: string) => name.replace(/\s*\(demo\)$/i, '').trim().toLocaleLowerCase('es')
  return [{ slug: '', name: 'Todo' }, ...data.value].map(({ slug, name }) => ({
    ...(icons.find(icon => plain(icon.name) === plain(name)) ?? icons[0]!),
    slug,
    name: name.replace(/\s*\(demo\)$/i, ''),
  }))
})

const gradient = useId()
</script>

<template>
  <nav v-if="data.length" aria-label="Categorías">
    <svg class="absolute size-0" aria-hidden="true">
      <linearGradient :id="gradient" gradientUnits="userSpaceOnUse" x1="14" y1="8" x2="48" y2="56">
        <stop offset="0" style="stop-color: color-mix(in srgb, var(--aura-action) 45%, var(--aura-card))" />
        <stop offset="1" style="stop-color: var(--aura-action)" />
      </linearGradient>
    </svg>
    <ul class="flex snap-x gap-2 overflow-x-auto p-2 md:flex-wrap md:justify-center md:overflow-visible">
      <li v-for="category in items" :key="category.slug" class="w-20 shrink-0 snap-start md:w-24">
        <NuxtLink class="group flex flex-col items-center gap-2 rounded-control py-2 text-center text-[13px] font-semibold" :to="category.slug ? { path: '/catalogo', query: { categoria: category.slug } } : '/catalogo'">
          <span class="disc grid size-18 place-items-center rounded-full transition-transform duration-150 ease-aura group-hover:-translate-y-1">
            <svg class="size-14 overflow-visible drop-shadow-[0_3px_2px_rgb(0_0_0/28%)]" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path v-if="category.line" :d="category.line" :stroke="`url(#${gradient})`" stroke-width="5" />
              <path :d="category.shape" :fill="`url(#${gradient})`" />
              <path v-if="category.detail" class="stroke-card" :d="category.detail" stroke-width="2.2" opacity=".75" />
            </svg>
          </span>
          {{ category.name }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* Volume: light from the top left, shaded lower edge and a soft cast shadow. */
.disc {
  background: radial-gradient(circle at 32% 26%, var(--aura-card), var(--aura-surface) 78%);
  box-shadow:
    inset 0 2px 3px color-mix(in srgb, var(--aura-card), transparent 20%),
    inset 0 -5px 9px rgb(0 0 0 / 12%),
    0 8px 14px -6px rgb(0 0 0 / 28%);
}
/* A black shadow vanishes on a near-black page: raise the disc tone and add a hard lower edge. */
:global([data-theme='dark'] .disc) {
  background: radial-gradient(circle at 32% 24%, color-mix(in srgb, var(--aura-surface), var(--aura-ink) 30%), var(--aura-surface) 72%);
  box-shadow:
    inset 0 2px 2px color-mix(in srgb, var(--aura-ink), transparent 65%),
    inset 0 -6px 10px rgb(0 0 0 / 38%),
    0 4px 0 color-mix(in srgb, var(--aura-surface), black 45%),
    0 12px 16px -4px rgb(0 0 0 / 90%);
}
</style>
