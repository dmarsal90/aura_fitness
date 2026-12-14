<script setup lang="ts">
const dark = ref(false)

// The head script in nuxt.config already applied the theme; only the label needs it.
onMounted(() => { dark.value = document.documentElement.dataset.theme === 'dark' })

function toggle() {
  dark.value = !dark.value
  const theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark.value ? '#141312' : '#F7F1E8')
  localStorage.setItem('aura-theme', theme)
}

const label = computed(() => dark.value ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
</script>

<template>
  <button class="grid size-11 place-items-center rounded-full hover:bg-surface" type="button" :aria-label="label" :title="label" @click="toggle">
    <svg class="size-5 fill-none stroke-current stroke-[1.5] dark:hidden" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.8" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    <svg class="hidden size-5 fill-none stroke-current stroke-[1.5] dark:block" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z" /></svg>
  </button>
</template>
