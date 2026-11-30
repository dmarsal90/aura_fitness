<script setup lang="ts">
useSeoMeta({
  title: 'AURA Fitnessportwear — Outfits deportivos',
  description: 'Outfits deportivos para combinar a tu manera, dentro y fuera del gym.',
})

// Hover zooms with a mouse; touch screens have no hover, so a tap toggles it.
const zoomed = ref(false)

const { data: products } = await useFetch('/api/tienda/productos', { default: () => [] })
const { data: collections } = await useFetch('/api/tienda/colecciones', { default: () => [] })
// The list arrives newest first.
const sections = computed(() => [
  { id: 'recien-llegados', title: 'Recién', accent: 'llegados.', items: products.value.slice(0, 4) },
  { id: 'destacados', title: 'Nuestros', accent: 'destacados.', items: products.value.filter(product => product.featured).slice(0, 4) },
].filter(section => section.items.length))
const hasDemo = computed(() => products.value.some(product => product.slug.endsWith('-demo')))

const principles = ['Outfits para entrenar', 'Fáciles de combinar', 'A tu estilo']
</script>

<template>
  <div>
    <section class="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-8 md:py-16 md:pl-12 lg:grid-cols-[1fr_.86fr] lg:gap-16 lg:pr-12" aria-labelledby="hero-title">
      <div>
        <p class="mb-6 text-[13px] font-semibold tracking-widest text-muted">OUTFITS DEPORTIVOS · AURA</p>
        <h1 id="hero-title" class="text-[clamp(2.5rem,12vw,4rem)]">Tu outfit,<br>tu <em class="text-action">aura.</em></h1>
        <p class="mt-6 max-w-sm text-muted">Ropa deportiva para combinar a tu manera, dentro y fuera del gym.<template v-if="!products.length"> Muy pronto, la nueva selección de AURA.</template></p>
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

    <section class="border-y border-line py-6" aria-label="Principios de AURA">
      <ul class="flex flex-col gap-3 text-sm text-muted md:flex-row md:justify-around">
        <li v-for="principle in principles" :key="principle">{{ principle }}</li>
      </ul>
    </section>

    <p v-if="hasDemo" class="mt-8 rounded-control border border-line bg-surface px-4 py-3 text-sm" role="note">
      <strong class="font-semibold">Vista de demostración.</strong>
      <span class="text-muted"> Los productos marcados como DEMO y sus precios son ficticios.</span>
    </p>

    <section v-for="section in sections" :key="section.id" class="py-12 md:px-12 md:py-16" :aria-labelledby="section.id">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 :id="section.id" class="text-[clamp(2.5rem,6vw,4rem)]">{{ section.title }}<br><em class="text-action">{{ section.accent }}</em></h2>
        <NuxtLink class="inline-flex min-h-11 items-center text-sm font-semibold" to="/catalogo">Ver todo el catálogo <span class="ml-2" aria-hidden="true">→</span></NuxtLink>
      </div>
      <div class="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-4">
        <ProductCard v-for="product in section.items" :key="product.id" :product="product" heading="h3" />
      </div>
    </section>

    <section v-if="collections.length" id="colecciones" class="py-12 md:px-12 md:py-16" aria-labelledby="collections-title">
      <h2 id="collections-title" class="text-[clamp(2.5rem,6vw,4rem)]">Colecciones<br><em class="text-action">para ti.</em></h2>
      <ul class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <li v-for="collection in collections" :key="collection.slug">
          <NuxtLink class="group grid h-full min-h-48 content-end gap-2 rounded-[18px] bg-surface p-6 focus-visible:outline-2 focus-visible:outline-focus md:rounded-card md:p-8" :to="{ path: '/catalogo', query: { coleccion: collection.slug } }">
            <h3 class="font-editorial text-3xl underline-offset-4 group-hover:underline">{{ collection.name }}</h3>
            <p class="text-sm text-muted">{{ collection.description }}</p>
            <p class="text-sm font-semibold text-action">{{ collection.count }} {{ collection.count === 1 ? 'producto' : 'productos' }} <span aria-hidden="true">↗</span></p>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="!products.length" id="colecciones" class="py-16 md:px-12" aria-labelledby="next-title">
      <h2 id="next-title" class="text-[clamp(2.5rem,6vw,4rem)]">Tus próximos<br><em class="text-action">outfits.</em></h2>
      <p class="mt-4 text-muted">Muy pronto, aquí. Las nuevas colecciones de AURA se están preparando.</p>
    </section>

    <section id="nosotros" class="grid min-h-64 place-content-center rounded-[18px] bg-surface p-8 text-center md:rounded-card">
      <h2 class="text-[clamp(2.5rem,6vw,4rem)]">Vístete<br><em class="text-action">a tu manera.</em></h2>
      <p class="mt-4 text-[13px] tracking-[.25em] text-muted">AURA FITNESSPORTWEAR</p>
    </section>
  </div>
</template>
