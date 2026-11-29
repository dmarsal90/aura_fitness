<script setup lang="ts">
useSeoMeta({
  title: 'Catálogo — AURA Fitnessportwear',
  description: 'Muy pronto, los outfits deportivos de AURA.',
})
</script>

<template>
  <section class="py-16 md:px-12" aria-labelledby="catalog-title">
    <h1 id="catalog-title" class="text-[clamp(2.5rem,6vw,4rem)]">Catálogo</h1>
    <CategoryRail class="mt-8" />
    <div class="mt-8 flex flex-col items-start gap-4 rounded-[18px] border border-line bg-card p-6 md:rounded-card md:p-8">
      <p class="font-editorial text-2xl">Muy pronto, aquí.</p>
      <p class="text-muted">Estamos preparando prendas, colores y tallas para que armes el look que va contigo.</p>
      <NuxtLink class="btn-primary" to="/">Volver al inicio</NuxtLink>
    </div>
  </section>
</template>
