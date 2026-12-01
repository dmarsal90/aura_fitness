<script setup lang="ts">
const props = defineProps<{ slug: string, name: string }>()
const { favorites, ready, toggleFavorite } = useSaved()
const saved = computed(() => favorites.value.includes(props.slug))
</script>

<template>
  <button class="grid size-11 place-items-center rounded-full border border-line bg-card/90 text-ink hover:bg-surface disabled:opacity-60" type="button" :disabled="!ready" :aria-pressed="saved" :aria-label="`Guardar ${name} en favoritos`" @click="toggleFavorite(slug)">
    <svg class="size-5 stroke-current stroke-[1.5]" :class="saved ? 'fill-action stroke-action' : 'fill-none'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.5 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" /></svg>
  </button>
</template>
