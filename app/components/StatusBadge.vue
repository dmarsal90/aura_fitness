<script setup lang="ts">
defineProps<{ status: string }>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs whitespace-nowrap" :class="status === 'published' ? 'text-success' : 'text-muted'">
    <span class="size-1.5 rounded-full bg-current" aria-hidden="true" />{{ statusLabels[status] ?? status }}
  </span>
</template>
