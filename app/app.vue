<script setup lang="ts">
const route = useRoute()
const site = useRuntimeConfig().public.siteUrl.replace(/\/+$/, '')
const origin = site || useRequestURL().origin

// Nothing is indexable until NUXT_PUBLIC_SITE_URL names the real domain. Private pages keep their own noindex.
useSeoMeta({
  robots: site ? 'index, follow' : 'noindex, nofollow',
  ogType: 'website',
  ogSiteName: 'AURA Fitnessportwear',
  ogLocale: 'es_ES',
  ogImage: `${origin}/hero/model.webp`,
  ogUrl: () => `${origin}${route.path}`,
  twitterCard: 'summary_large_image',
})
useHead({
  htmlAttrs: { lang: 'es' },
  link: () => site ? [{ rel: 'canonical', href: `${site}${route.path}` }] : [],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
