<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' })
useHead({ htmlAttrs: { lang: 'es' } })
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
