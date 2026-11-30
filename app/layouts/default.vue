<script setup lang="ts">
const links = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/#colecciones', label: 'Colecciones' },
]

const route = useRoute()
const menuOpen = ref(false)

watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <div class="shell">
    <a class="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-control bg-action px-4 py-3 text-on-action focus:translate-y-0" href="#contenido">Saltar al contenido</a>

    <header class="relative z-10 grid min-h-18 grid-cols-[1fr_auto] items-center border-b border-line md:min-h-22 md:grid-cols-3">
      <NuxtLink class="w-fit" to="/" aria-label="AURA Fitnessportwear, inicio">
        <BrandLockup />
      </NuxtLink>

      <nav class="hidden justify-center gap-8 md:flex" aria-label="Navegación principal">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="flex min-h-11 items-center border-b border-transparent text-sm text-muted hover:text-ink" :exact-active-class="link.to.includes('#') ? '' : '!border-action !text-ink'">{{ link.label }}</NuxtLink>
      </nav>

      <div class="flex items-center justify-end gap-1 md:gap-2">
        <NuxtLink class="grid size-11 place-items-center rounded-full hover:bg-surface max-[379px]:hidden" to="/catalogo" aria-label="Ir al catálogo">
          <svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
        </NuxtLink>
        <ThemeToggle />
        <button class="flex size-11 flex-col items-center justify-center gap-1.5 rounded-full hover:bg-surface md:hidden" type="button" :aria-expanded="menuOpen" aria-label="Abrir menú" @click="menuOpen = !menuOpen">
          <span class="h-px w-5 bg-current" /><span class="h-px w-5 bg-current" />
        </button>
      </div>
    </header>

    <nav v-if="menuOpen" class="absolute inset-x-4 z-20 grid gap-1 rounded-b-card border border-line bg-card p-3 shadow-lg md:hidden" aria-label="Navegación móvil">
      <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="flex min-h-12 items-center rounded-control px-3 hover:bg-bg" @click="menuOpen = false">{{ link.label }}</NuxtLink>
    </nav>

    <main id="contenido">
      <slot />
    </main>

    <footer class="flex min-h-24 flex-wrap items-center justify-between gap-4 py-4 text-sm text-muted">
      <NuxtLink class="flex flex-col font-brand text-base font-bold tracking-[.14em] text-ink" to="/">AURA<span class="font-sans text-[9px] tracking-[.19em]">FITNESSPORTWEAR</span></NuxtLink>
      <p class="hidden md:block">Outfits deportivos para ti.</p>
      <span>© {{ new Date().getFullYear() }} AURA</span>
    </footer>
  </div>
</template>
