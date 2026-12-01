<script setup lang="ts">
const links = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/#colecciones', label: 'Colecciones' },
]

const route = useRoute()
const { data: settings } = await useFetch('/api/tienda/ajustes')
const contact = computed(() => [
  { label: 'Instagram', href: 'https://www.instagram.com/aura_fitnessportwear/' },
  ...(settings.value?.whatsapp ? [{ label: 'WhatsApp', href: whatsappLink(settings.value.whatsapp, 'Hola, quisiera más información.') }] : []),
])
const menuOpen = ref(false)

const { favorites, selection, load } = useSaved()
onMounted(load)
const saved = computed(() => [
  { to: '/favoritos', label: 'Favoritos', count: favorites.value.length, icon: 'M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.5 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z' },
  { to: '/seleccion', label: 'Selección', count: selection.value.length, icon: 'M5 8h14l-1 12H6Z M9 8V7a3 3 0 0 1 6 0v1' },
])
const bottom = computed(() => [
  { to: '/', label: 'Inicio', count: 0, icon: 'M4 11 12 4l8 7v9h-5v-6H9v6H4Z' },
  { to: '/catalogo', label: 'Catálogo', count: 0, icon: 'M4 4h7v7H4Z M13 4h7v7h-7Z M4 13h7v7H4Z M13 13h7v7h-7Z' },
  ...saved.value,
])

watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <div class="shell max-md:pb-20">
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
        <NuxtLink v-for="item in saved" :key="item.to" class="relative hidden size-11 place-items-center rounded-full hover:bg-surface md:grid" :to="item.to" :aria-label="`${item.label}: ${item.count}`">
          <svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
          <span v-if="item.count" class="absolute top-0.5 right-0.5 min-w-4 rounded-full bg-action px-1 text-center text-[11px] leading-4 font-semibold text-on-action" aria-hidden="true">{{ item.count }}</span>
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
      <nav class="flex flex-wrap items-center gap-x-2" aria-label="Contacto y privacidad">
        <a v-for="item in contact" :key="item.label" class="inline-flex min-h-11 items-center px-2 hover:text-ink" :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.label }}<span class="sr-only"> (se abre en otra pestaña)</span></a>
        <NuxtLink class="inline-flex min-h-11 items-center px-2 hover:text-ink" to="/privacidad">Privacidad</NuxtLink>
      </nav>
      <span>© {{ new Date().getFullYear() }} AURA</span>
    </footer>

    <nav class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Accesos rápidos">
      <NuxtLink v-for="item in bottom" :key="item.to" class="grid min-h-16 place-content-center justify-items-center gap-1 text-xs text-muted" exact-active-class="!text-action font-semibold" :to="item.to">
        <span class="relative">
          <svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
          <span v-if="item.count" class="absolute -top-1.5 -right-3 min-w-4 rounded-full bg-action px-1 text-center text-[11px] leading-4 font-semibold text-on-action">{{ item.count }}</span>
        </span>
        {{ item.label }}
      </NuxtLink>
    </nav>
  </div>
</template>
