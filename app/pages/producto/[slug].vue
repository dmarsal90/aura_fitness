<script setup lang="ts">
import catalogDemo from '../../../reference/aura-web/contracts/catalog.demo.json'
import type { Product } from '../../../reference/aura-web/contracts/catalog-contract'

type AttributeGroup = { key: string, label: string, values: string[] }

const route = useRoute()
const isLocalDemo = import.meta.dev && catalogDemo.settings.demo
const product = computed(() => {
  const slug = typeof route.params.slug === 'string' ? route.params.slug : ''
  return isLocalDemo ? catalogDemo.products.find(item => item.published && item.slug === slug) as Product | undefined : undefined
})

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Producto no encontrado', fatal: true })
}

const selectedAttributes = ref<Record<string, string>>({})

const attributeGroups = computed<AttributeGroup[]>(() => {
  const groups = new Map<string, AttributeGroup>()
  for (const variant of product.value?.variants ?? []) {
    for (const attribute of variant.attributes) {
      const group = groups.get(attribute.key) ?? { key: attribute.key, label: attribute.label, values: [] }
      if (!group.values.includes(attribute.value)) group.values.push(attribute.value)
      groups.set(attribute.key, group)
    }
  }
  return [...groups.values()]
})

watch(product, (current) => {
  const initialVariant = current?.variants.find(variant => variant.active && variant.stock > 0)
    ?? current?.variants.find(variant => variant.active)
  selectedAttributes.value = attributeRecord(initialVariant)
}, { immediate: true })

const selectedVariant = computed(() => {
  const current = product.value
  if (!current || attributeGroups.value.some(group => !selectedAttributes.value[group.key])) return undefined
  return current.variants.find(variant => variant.active && attributeGroups.value.every(group =>
    variant.attributes.some(attribute => attribute.key === group.key && attribute.value === selectedAttributes.value[group.key]),
  ))
})

function canSelect(key: string, value: string) {
  return Boolean(closestVariant(product.value?.variants ?? [], selectedAttributes.value, key, value))
}

function selectAttribute(key: string, value: string) {
  const variant = closestVariant(product.value?.variants ?? [], selectedAttributes.value, key, value)
  if (variant) selectedAttributes.value = attributeRecord(variant)
}

function formatPrice(minor: number, currency: string) {
  return new Intl.NumberFormat('es', { style: 'currency', currency }).format(minor / 100)
}

useSeoMeta({
  title: () => `${product.value?.name ?? 'Producto'} — AURA Fitnessportwear`,
  description: () => product.value?.description ?? 'Detalle del producto AURA.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <section v-if="product" class="py-8 md:px-12 md:py-12" aria-labelledby="product-title">
    <nav class="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Ruta de navegación">
      <NuxtLink class="min-h-11 inline-flex items-center hover:text-ink" to="/">Inicio</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink class="min-h-11 inline-flex items-center hover:text-ink" to="/catalogo">Catálogo</NuxtLink>
      <span aria-hidden="true">/</span>
      <span class="text-ink" aria-current="page">{{ product.name }}</span>
    </nav>

    <div class="mb-6 rounded-2xl border border-line bg-surface px-4 py-3 text-sm" role="note">
      <strong>Producto de demostración.</strong>
      <span class="text-muted"> El nombre, precio, variantes y stock son datos ficticios de desarrollo; no están disponibles para consulta comercial.</span>
    </div>

    <div class="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,.9fr)] md:gap-14">
      <div class="min-w-0">
        <div v-if="product.images.length" class="grid gap-3 sm:grid-cols-2">
          <figure v-for="image in product.images" :key="image.id" class="overflow-hidden rounded-[18px] bg-surface md:rounded-card">
            <img class="aspect-[4/5] size-full object-cover" :src="image.url" :alt="image.alt || product.name" width="640" height="800">
          </figure>
        </div>
        <div v-else class="grid aspect-[4/5] place-content-center justify-items-center gap-4 rounded-[18px] bg-surface p-8 text-center md:rounded-card" role="img" aria-label="Fotografía del producto pendiente">
          <span class="grid size-28 place-items-center rounded-full border border-line bg-card/70 font-editorial text-5xl text-action" aria-hidden="true">A</span>
          <div>
            <p class="font-editorial text-2xl">Fotografía pendiente</p>
            <p class="mt-1 text-sm text-muted">No se usa una imagen de otra prenda como sustituto.</p>
          </div>
        </div>
      </div>

      <div class="md:sticky md:top-6 md:self-start">
        <p class="text-xs font-semibold tracking-[.18em] text-muted">{{ product.categorySlug.replaceAll('-', ' ').toLocaleUpperCase('es') }} · DEMO</p>
        <h1 id="product-title" class="mt-3 font-editorial text-[clamp(2.5rem,7vw,4.5rem)] leading-[.95]">{{ product.name }}</h1>
        <p class="mt-5 leading-relaxed text-muted">{{ product.description }}</p>

        <p v-if="selectedVariant" class="mt-6 text-2xl font-semibold" aria-live="polite">{{ formatPrice(selectedVariant.price.minor, selectedVariant.price.currency) }}</p>
        <p v-else class="mt-6 text-sm text-muted" role="status">Elige una combinación disponible.</p>

        <div class="mt-8 space-y-6">
          <fieldset v-for="group in attributeGroups" :key="group.key">
            <legend class="mb-3 text-sm font-semibold">{{ group.label }}<span v-if="selectedAttributes[group.key]" class="ml-2 font-normal text-muted">{{ selectedAttributes[group.key] }}</span></legend>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="value in group.values"
                :key="value"
                class="min-h-11 min-w-11 rounded-full border px-4 text-sm transition-colors disabled:cursor-not-allowed disabled:border-dashed disabled:text-muted"
                :class="selectedAttributes[group.key] === value ? 'border-action bg-action text-on-action' : 'border-line enabled:hover:border-action'"
                type="button"
                :disabled="!canSelect(group.key, value)"
                :aria-pressed="selectedAttributes[group.key] === value"
                @click="selectAttribute(group.key, value)"
              >{{ value }}<span v-if="!canSelect(group.key, value)" class="ml-2 text-[13px]">Agotado</span></button>
            </div>
          </fieldset>
        </div>

        <p v-if="selectedVariant && selectedVariant.stock > 0" class="mt-7 text-sm text-success" role="status">Variante disponible en esta muestra de desarrollo.</p>
        <p v-else class="mt-7 text-sm text-muted" role="status">La variante seleccionada no está disponible.</p>

        <NuxtLink class="mt-8 inline-flex min-h-11 items-center font-semibold text-action underline-offset-4 hover:underline" to="/catalogo">Volver al catálogo <span class="ml-2" aria-hidden="true">←</span></NuxtLink>
      </div>
    </div>
  </section>
</template>
