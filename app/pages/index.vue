<script setup lang="ts">
useSeoMeta({
  title: 'AURA Fitnessportwear — Outfits deportivos',
  description: 'Outfits deportivos para combinar a tu manera, dentro y fuera del gym. Muy pronto, la nueva selección de AURA.',
})

// Hover zooms with a mouse; touch screens have no hover, so a tap toggles it.
const zoomed = ref(false)

const principles = ['Outfits para entrenar', 'Fáciles de combinar', 'A tu estilo']
</script>

<template>
  <div>
    <section class="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-8 md:py-16 md:pl-12 lg:grid-cols-[1fr_.86fr] lg:gap-16 lg:pr-12" aria-labelledby="hero-title">
      <div>
        <p class="mb-6 text-[13px] font-semibold tracking-widest text-muted">OUTFITS DEPORTIVOS · AURA</p>
        <h1 id="hero-title" class="text-[clamp(2.5rem,12vw,4rem)]">Tu outfit,<br>tu <em class="text-action">aura.</em></h1>
        <p class="mt-6 max-w-sm text-muted">Ropa deportiva para combinar a tu manera, dentro y fuera del gym. Muy pronto, la nueva selección de AURA.</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-6 lg:gap-x-6">
          <NuxtLink class="btn-primary" to="/catalogo">Explorar catálogo <span aria-hidden="true">↗</span></NuxtLink>
          <a class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold" href="#nosotros">Conoce AURA <span aria-hidden="true">→</span></a>
        </div>
        <p class="mt-12 hidden text-sm text-muted md:block">Looks para entrenar<br>y para el resto de tu día.</p>
      </div>

      <!-- The card starts below the top of the photo, so the model overflows it. -->
      <div class="group relative isolate">
        <div class="absolute inset-x-0 top-16 bottom-0 -z-10 rounded-[18px] bg-surface md:top-24 md:rounded-card" />
        <div class="flex justify-start [clip-path:inset(-20%_0_0_0_round_0_0_18px_18px)] md:[clip-path:inset(-20%_0_0_0_round_0_0_24px_24px)]">
          <img :class="['-ml-4 h-auto w-[min(92%,28rem)] origin-bottom transition-[scale] duration-300 ease-aura motion-safe:group-hover:scale-[1.06]', zoomed && 'motion-safe:scale-[1.06]']" src="/hero/model.webp" alt="Modelo con top y mallas deportivas negras" width="960" height="987" fetchpriority="high">
        </div>
        <button class="absolute inset-0 cursor-zoom-in rounded-card aria-pressed:cursor-zoom-out" type="button" aria-label="Ampliar foto de la modelo" :aria-pressed="zoomed" @click="zoomed = !zoomed" />
      </div>
    </section>

    <CategoryRail class="pb-8" />

    <section id="colecciones" class="border-y border-line py-6" aria-label="Principios de AURA">
      <ul class="flex flex-col gap-3 text-sm text-muted md:flex-row md:justify-around">
        <li v-for="principle in principles" :key="principle">{{ principle }}</li>
      </ul>
    </section>

    <section class="py-16 md:px-12" aria-labelledby="next-title">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 id="next-title" class="text-[clamp(2.5rem,6vw,4rem)]">Tus próximos<br><em class="text-action">outfits.</em></h2>
        <p class="max-w-xs text-muted">Estamos preparando prendas, colores y tallas para que armes el look que va contigo.</p>
      </div>
      <div class="mt-8 rounded-[18px] border border-line bg-card p-6 md:rounded-card md:p-8">
        <p class="font-editorial text-2xl">Muy pronto, aquí.</p>
        <p class="mt-2 text-muted">Las nuevas colecciones de AURA se están preparando.</p>
      </div>
    </section>

    <section id="nosotros" class="grid min-h-64 place-content-center rounded-[18px] bg-surface p-8 text-center md:rounded-card">
      <h2 class="text-[clamp(2.5rem,6vw,4rem)]">Vístete<br><em class="text-action">a tu manera.</em></h2>
      <p class="mt-4 text-[13px] tracking-[.25em] text-muted">AURA FITNESSPORTWEAR</p>
    </section>
  </div>
</template>
