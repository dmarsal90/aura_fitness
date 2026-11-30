<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.status === 404)

// app.vue is not rendered on error, so its head settings are repeated here.
useHead({ htmlAttrs: { lang: 'es' } })
useSeoMeta({
  title: () => `${notFound.value ? 'Página no encontrada' : 'Algo salió mal'} — AURA Fitnessportwear`,
  robots: 'noindex, nofollow',
})
</script>

<template>
  <NuxtLayout>
    <section class="grid items-center gap-8 py-8 md:grid-cols-2 md:gap-14 md:py-12 [@media(height<=500px)]:items-start [@media(height<=500px)]:py-4" aria-labelledby="error-title">
      <div class="md:order-2">
        <p v-if="notFound" class="font-editorial text-[clamp(5rem,22vw,9rem)] leading-none text-action [@media(height<=500px)]:text-5xl">404</p>
        <h1 id="error-title" class="mt-2 text-[clamp(2.5rem,6vw,4rem)] [@media(height<=500px)]:mt-1 [@media(height<=500px)]:text-[2rem]">{{ notFound ? 'Ups, esta prenda se perdió' : 'Algo salió mal' }}</h1>
        <p class="mt-5 max-w-md text-muted [@media(height<=500px)]:mt-3">{{ notFound ? 'La página que buscas no está aquí ahora mismo. Tal vez salió a entrenar, cambió de look o se fue al catálogo.' : 'No pudimos cargar esta página. Inténtalo de nuevo en un momento.' }}</p>
        <a class="btn-primary mt-8 [@media(height<=500px)]:mt-4" href="/catalogo" @click.prevent="clearError({ redirect: '/catalogo' })">Ver catálogo <span aria-hidden="true">→</span></a>
      </div>
      <img v-if="notFound" class="h-auto w-full rounded-[18px] md:order-1 md:rounded-card" src="/404/scene.webp" alt="Mujer en bata mirando una percha vacía, con la etiqueta «Outfit no encontrado»" width="896" height="760">
    </section>
  </NuxtLayout>
</template>
