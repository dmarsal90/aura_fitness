<script setup lang="ts">
import type { toStoreProduct } from '../../server/utils/catalog'

type Product = ReturnType<typeof toStoreProduct>
const props = withDefaults(defineProps<{ product: Product, heading?: 'h2' | 'h3' }>(), { heading: 'h2' })

// Listed products always have an active variant.
const price = computed(() => formatMoney(Math.min(...props.product.variants.map(variant => variant.price.minor)), props.product.variants[0]?.price.currency ?? 'USD'))
const sizes = computed(() => [...new Set(props.product.variants
  .filter(variant => variant.stock > 0)
  .flatMap(variant => variant.attributes.filter(attribute => attribute.key === 'size').map(attribute => attribute.value)))])
</script>

<template>
  <article class="min-w-0">
    <div class="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[18px] bg-surface md:rounded-card">
      <img v-if="product.images[0]?.url" class="size-full object-cover" :src="product.images[0].thumb ?? product.images[0].url" :alt="product.images[0].alt || product.name" loading="lazy">
      <div v-else class="grid size-full place-content-center justify-items-center gap-3 p-6 text-center" role="img" aria-label="Fotografía de producto pendiente">
        <span class="grid size-24 place-items-center rounded-full border border-line bg-card/70 font-editorial text-4xl text-action" aria-hidden="true">A</span>
        <span class="text-xs tracking-wide text-muted">Fotografía pendiente</span>
      </div>
      <FavoriteButton class="absolute top-3 right-3" :slug="product.slug" :name="product.name" />
    </div>
    <div class="flex items-start justify-between gap-4 pt-4">
      <div class="min-w-0">
        <component :is="heading" class="font-sans text-base font-semibold"><NuxtLink class="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-focus" :to="`/producto/${product.slug}`">{{ product.name }}</NuxtLink></component>
        <p class="mt-1 text-sm text-muted">{{ sizes.length ? `Tallas ${sizes.join(', ')}` : 'Sin tallas disponibles' }}</p>
      </div>
      <p class="shrink-0 text-sm font-semibold">{{ price }}</p>
    </div>
    <NuxtLink class="mt-2 inline-flex min-h-11 items-center font-semibold text-action underline-offset-4 hover:underline" :to="`/producto/${product.slug}`" :aria-label="`Ver detalles de ${product.name}`">Ver detalles <span class="ml-2" aria-hidden="true">↗</span></NuxtLink>
  </article>
</template>
