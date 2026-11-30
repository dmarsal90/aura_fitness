<script setup lang="ts">
const links = [
  { to: '/catalogo/panel', label: 'Dashboard' },
  { to: '/catalogo/panel/productos', label: 'Productos' },
  { to: '/catalogo/panel/categorias', label: 'Categorías' },
  { to: '/catalogo/panel/inventario', label: 'Inventario' },
]
const upcoming = ['Colecciones', 'Atributos', 'Multimedia', 'Apariencia', 'Actividad', 'Notificaciones', 'Configuración', 'Seguridad']
const route = useRoute()
const isActive = (to: string) => to === '/catalogo/panel' ? route.path === to : route.path.startsWith(to)
</script>

<template>
  <nav class="grid gap-1" aria-label="Panel">
    <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="flex min-h-11 items-center rounded-control px-4 text-sm font-semibold" :class="isActive(link.to) ? 'bg-action text-on-action' : 'hover:bg-surface'" :aria-current="isActive(link.to) ? 'page' : undefined">{{ link.label }}</NuxtLink>
    <span v-for="item in upcoming" :key="item" class="flex min-h-11 items-center justify-between gap-2 px-4 text-sm text-muted">
      {{ item }} <span class="rounded-full border border-line px-2 text-[11px]">Pronto</span>
    </span>
  </nav>
</template>
