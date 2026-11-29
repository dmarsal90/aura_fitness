<script setup lang="ts">
const links = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/#colecciones', label: 'Colecciones' },
]

const route = useRoute()
const theme = ref<'light' | 'dark'>('light')
const nextThemeLabel = computed(() => theme.value === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
const menuOpen = ref(false)

watch(() => route.fullPath, () => { menuOpen.value = false })

function applyTheme(value: 'light' | 'dark') {
  theme.value = value
  document.documentElement.dataset.theme = value
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  localStorage.setItem('aura-theme', theme.value)
}

// Until the visitor clicks, the device preference decides and nothing is stored.
onMounted(() => {
  const saved = localStorage.getItem('aura-theme')
  applyTheme(saved === 'light' || saved === 'dark' ? saved : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
})
</script>

<template>
  <div class="shell">
    <a class="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-control bg-action px-4 py-3 text-on-action focus:translate-y-0" href="#contenido">Saltar al contenido</a>

    <header class="relative z-10 grid min-h-18 grid-cols-[1fr_auto] items-center border-b border-line md:min-h-22 md:grid-cols-3">
      <NuxtLink class="flex w-fit items-center gap-2" to="/" aria-label="AURA Fitnessportwear, inicio">
        <!-- Shows only the emblem of the original asset; its baked-in wordmark is cropped, not edited. -->
        <span class="block h-14 w-[33px] shrink-0 overflow-hidden">
          <img class="w-full dark:invert" src="/brand/aura-logo.png" alt="" width="719" height="1483">
        </span>
        <span class="flex flex-col">
          <span class="font-brand text-2xl leading-none font-bold tracking-[.18em]">AURA</span>
          <span class="text-[9px] font-semibold tracking-[.23em]">FITNESSPORTWEAR</span>
        </span>
      </NuxtLink>

      <nav class="hidden justify-center gap-8 md:flex" aria-label="Navegación principal">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="flex min-h-11 items-center border-b border-transparent text-sm text-muted hover:text-ink" :exact-active-class="link.to.includes('#') ? '' : '!border-action !text-ink'">{{ link.label }}</NuxtLink>
      </nav>

      <div class="flex items-center justify-end gap-1 md:gap-2">
        <NuxtLink class="grid size-11 place-items-center rounded-full hover:bg-surface max-[379px]:hidden" to="/catalogo" aria-label="Ir al catálogo">
          <svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
        </NuxtLink>
        <button class="grid size-11 place-items-center rounded-full hover:bg-surface" type="button" :aria-label="nextThemeLabel" :title="nextThemeLabel" @click="toggleTheme">
          <svg v-if="theme === 'light'" class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.8" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg v-else class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z" /></svg>
        </button>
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
