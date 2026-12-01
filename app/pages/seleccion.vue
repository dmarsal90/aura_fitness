<script setup lang="ts">
useSeoMeta({ title: 'Tu selección — AURA Fitnessportwear', robots: 'noindex, nofollow' })

const { selection, ready, damaged, setQuantity, removeFromSelection } = useSaved()
// Price and stock are always read again; the browser only remembers what was picked.
const { data: products, error, refresh } = await useFetch('/api/tienda/productos', { default: () => [] })
const { data: settings } = await useFetch('/api/tienda/ajustes')
onMounted(() => refresh())
const origin = useRequestURL().origin

const lines = computed(() => selection.value.map((line) => {
  const product = products.value.find(item => item.slug === line.slug)
  const variant = product?.variants.find(item => item.id === line.variantId)
  const stock = variant?.stock ?? 0
  return { ...line, product, variant, stock, quantity: Math.min(line.quantity, Math.max(1, stock)), label: variant?.attributes.map(item => item.value).join(' · ') ?? '' }
}))
const available = computed(() => lines.value.flatMap(line => line.product && line.variant && line.stock > 0 ? [{ ...line, product: line.product, variant: line.variant }] : []))
const total = computed(() => available.value.reduce((sum, line) => sum + line.variant.price.minor * line.quantity, 0))
const currency = computed(() => available.value[0]?.variant.price.currency ?? 'USD')

const inquiry = computed(() => settings.value?.whatsapp && available.value.length
  ? whatsappLink(settings.value.whatsapp, inquiryMessage(available.value.map(line => ({
      name: line.product.name, sku: line.variant.sku, attributes: line.label, quantity: line.quantity,
      minor: line.variant.price.minor, currency: line.variant.price.currency, url: `${origin}/producto/${line.slug}`,
    }))))
  : '')

const record = () => recordInterest('selection', 'interest', available.value.map(line => ({ variant_id: line.variantId, quantity: line.quantity })))

function change(event: Event, variantId: string, stock: number) {
  const input = event.target as HTMLInputElement
  const value = Math.min(99, stock, Math.max(1, Math.trunc(Number(input.value)) || 1))
  input.value = String(value)
  setQuantity(variantId, value)
}
</script>

<template>
  <section class="py-12 md:px-12 md:py-16" aria-labelledby="selection-title">
    <h1 id="selection-title" class="text-[clamp(2.7rem,9vw,5rem)]">Tu selección</h1>
    <p class="mt-3 text-muted">Consulta varias prendas en un solo mensaje. No reserva ni compra nada.</p>
    <p v-if="damaged" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">No pudimos leer parte de lo que tenías guardado.</p>
    <p v-if="!ready" class="mt-8 text-muted" role="status">Cargando…</p>
    <p v-else-if="error" class="mt-8 text-[var(--aura-error)]" role="alert">No pudimos comprobar precios y existencias. Inténtalo de nuevo.</p>
    <div v-else-if="!lines.length" class="mt-8 rounded-card border border-line bg-card p-8 text-center">
      <p class="font-editorial text-2xl">Tu selección está vacía.</p>
      <NuxtLink class="btn-primary mt-5" to="/catalogo">Explorar catálogo</NuxtLink>
    </div>
    <template v-else>
      <ul class="mt-8 divide-y divide-line rounded-card border border-line bg-card px-4">
        <li v-for="line in lines" :key="line.variantId" class="flex flex-wrap items-center gap-4 py-4">
          <img v-if="line.product?.images[0]" class="h-20 w-16 shrink-0 rounded-control object-cover" :src="line.product.images[0].thumb ?? line.product.images[0].url" alt="">
          <div class="min-w-40 flex-1">
            <p class="font-semibold"><NuxtLink v-if="line.product" class="underline-offset-4 hover:underline" :to="`/producto/${line.slug}`">{{ line.product.name }}</NuxtLink><span v-else>Producto retirado</span></p>
            <p class="text-sm text-muted">{{ line.label }}</p>
            <p v-if="line.variant && line.stock > 0" class="text-sm">{{ formatMoney(line.variant.price.minor, line.variant.price.currency) }}</p>
            <p v-else class="text-sm text-[var(--aura-error)]">Ya no está disponible; no se incluirá en la consulta.</p>
          </div>
          <label v-if="line.stock > 0" class="grid w-24 gap-1 text-xs font-semibold">Cantidad
            <input class="field" type="number" min="1" :max="Math.min(99, line.stock)" :value="line.quantity" @change="change($event, line.variantId, line.stock)">
          </label>
          <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" :aria-label="`Quitar ${line.product?.name ?? 'producto'} ${line.label}`" @click="removeFromSelection(line.variantId)">Quitar</button>
        </li>
      </ul>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p v-if="available.length" class="text-xl font-semibold" aria-live="polite">Total orientativo: {{ formatMoney(total, currency) }}</p>
        <a v-if="inquiry" class="inline-flex gap-2 min-h-13 items-center rounded-full bg-whatsapp px-6 font-semibold text-on-whatsapp transition-colors hover:bg-whatsapp-hover" :href="inquiry" target="_blank" rel="noopener noreferrer" @click="record"><WhatsAppIcon />Consultar por WhatsApp</a>
        <p v-else-if="available.length" class="text-sm text-muted">La consulta por WhatsApp estará disponible pronto.</p>
      </div>
    </template>
  </section>
</template>
