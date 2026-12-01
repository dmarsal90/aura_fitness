<script setup lang="ts">
type AttributeGroup = { key: string, label: string, values: string[] }

const route = useRoute()
const { data: product, error: loadError } = await useFetch(() => `/api/tienda/productos/${encodeURIComponent(String(route.params.slug))}`)

if (loadError.value || !product.value) {
  const missing = !loadError.value || loadError.value.statusCode === 404
  throw createError({ statusCode: missing ? 404 : 503, statusMessage: missing ? 'Producto no encontrado' : 'No disponible', fatal: true })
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

const { data: settings } = await useFetch('/api/tienda/ajustes')
const origin = useRequestURL().origin
const shareOrigin = useRuntimeConfig().public.siteUrl.replace(/\/+$/, '') || origin
const quantity = ref(1)
const soldOut = computed(() => Boolean(selectedVariant.value) && selectedVariant.value!.stock <= 0)
const maximum = computed(() => Math.min(99, Math.max(1, selectedVariant.value?.stock ?? 1)))
watch(selectedVariant, () => { quantity.value = 1 })
const amount = computed(() => Math.min(maximum.value, Math.max(1, Math.trunc(quantity.value) || 1)))

const inquiry = computed(() => {
  const variant = selectedVariant.value
  const phone = settings.value?.whatsapp
  if (!variant || !phone || !product.value) return ''
  return whatsappLink(phone, inquiryMessage([{
    name: product.value.name, sku: variant.sku, attributes: variant.attributes.map(item => item.value).join(' · '),
    quantity: amount.value, minor: variant.price.minor, currency: variant.price.currency, url: `${origin}/producto/${product.value.slug}`,
  }], soldOut.value))
})

const { selection, ready, addToSelection } = useSaved()
const added = ref('')
watch([selectedVariant, amount], () => { added.value = '' })
const inSelection = computed(() => selection.value.some(line => line.variantId === selectedVariant.value?.id))

function add() {
  if (!selectedVariant.value || !product.value) return
  added.value = addToSelection({ slug: product.value.slug, variantId: selectedVariant.value.id, quantity: amount.value })
    ? 'Añadida a tu selección.'
    : 'Tu selección está llena (20 líneas).'
}

function record() {
  if (selectedVariant.value) recordInterest('product', soldOut.value ? 'restock' : 'interest', [{ variant_id: selectedVariant.value.id, quantity: soldOut.value ? 1 : amount.value }])
}

const title = () => `${product.value?.name ?? 'Producto'} — AURA Fitnessportwear`
const description = () => product.value?.description || 'Detalle del producto AURA.'
const shareImage = () => product.value?.images[0] && `${shareOrigin}${product.value.images[0].url}`
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogImage: shareImage })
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

    <div class="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,.9fr)] md:gap-14">
      <div class="min-w-0">
        <div v-if="product.images.length" class="grid gap-3" :class="{ 'sm:grid-cols-2': product.images.length > 1 }">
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
        <p class="text-xs font-semibold tracking-[.18em] text-muted">{{ product.categoryName.toLocaleUpperCase('es') }}</p>
        <FavoriteButton class="float-right ml-3" :slug="product.slug" :name="product.name" />
        <h1 id="product-title" class="mt-3 font-editorial text-[clamp(2.5rem,7vw,4.5rem)] leading-[.95]">{{ product.name }}</h1>
        <p class="mt-5 leading-relaxed text-muted">{{ product.description }}</p>

        <p v-if="selectedVariant" class="mt-6 text-2xl font-semibold" aria-live="polite">{{ formatMoney(selectedVariant.price.minor, selectedVariant.price.currency) }}</p>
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

        <p v-if="selectedVariant && selectedVariant.stock > 0" class="mt-7 text-sm text-success" role="status">Variante disponible.</p>
        <p v-else class="mt-7 text-sm text-muted" role="status">La variante seleccionada no está disponible.</p>

        <div v-if="selectedVariant" class="mt-6 grid gap-3">
          <label v-if="!soldOut" class="grid w-28 gap-2 text-sm font-semibold">Cantidad
            <input v-model.number="quantity" class="field" type="number" min="1" :max="maximum" step="1" @blur="quantity = amount">
          </label>
          <a v-if="inquiry" class="inline-flex gap-2 min-h-13 items-center justify-center rounded-full bg-whatsapp px-6 font-semibold text-on-whatsapp transition-colors hover:bg-whatsapp-hover" :href="inquiry" target="_blank" rel="noopener noreferrer" @click="record"><WhatsAppIcon />{{ soldOut ? 'Consultar reposición' : 'Me interesa' }} · WhatsApp</a>
          <p v-else class="text-sm text-muted">La consulta por WhatsApp estará disponible pronto.</p>
          <button v-if="!soldOut" class="min-h-13 rounded-full border border-line px-6 font-semibold hover:bg-surface disabled:opacity-60" type="button" :disabled="!ready" @click="add">{{ inSelection ? 'Actualizar en mi selección' : 'Añadir a mi selección' }}</button>
          <p v-if="added" class="text-sm text-success" role="status">{{ added }} <NuxtLink class="underline" to="/seleccion">Ver selección</NuxtLink></p>
          <p v-if="inquiry" class="text-xs text-muted">Se abre WhatsApp con el mensaje preparado; tú decides si lo envías. No reserva la prenda.</p>
        </div>

        <NuxtLink class="mt-8 inline-flex min-h-11 items-center font-semibold text-action underline-offset-4 hover:underline" to="/catalogo">Volver al catálogo <span class="ml-2" aria-hidden="true">←</span></NuxtLink>
      </div>
    </div>
  </section>
</template>
