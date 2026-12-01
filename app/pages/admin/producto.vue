<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/productos/:id', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Producto — AURA', robots: 'noindex, nofollow' })

const route = useRoute()
const id = route.params.id as string
const isNew = id === 'nuevo'

const { data: categories } = await useFetch('/api/catalogo/admin/categorias')
const empty = { name: '', slug: '', description: '', category_id: '', audience: '', featured: false, low_stock_threshold: null as number | string | null, status: 'draft', updated_at: '' }
const form = reactive({ ...empty })
const saved = ref(JSON.stringify(empty))
const error = ref('')
const notice = ref('')
const busy = ref(false)
const missing = ref(false)
// Only when creating: the variants made right after the first save.
const initial = reactive({ price: '', sizes: '', colors: '', stock: 0 })
// Survives the move to the edit page.
const variantError = useState('variant-error', () => '')
if (isNew) variantError.value = ''

async function addVariants(productId: string, price: number) {
  const { slug } = await $fetch(`/api/catalogo/admin/productos/${productId}`)
  let failed = 0
  for (const { size, color, sku } of variantCombos(slug, initial.sizes, initial.colors)) {
    await $fetch(`/api/catalogo/admin/productos/${productId}/variantes`, {
      method: 'POST',
      body: { sku, price_minor: price, compare_at_price_minor: null, currency: 'USD', active: true, size, color, swatch: null, initial_stock: initial.stock },
    }).catch(() => { failed++ })
  }
  if (failed) variantError.value = `El producto se creó, pero ${failed} variante(s) no se guardaron. Añádelas abajo.`
}

const photos = useTemplateRef<{ upload: (productId: string) => Promise<void>, pending: number }>('photos')
const dirty = computed(() => JSON.stringify(form) !== saved.value || Boolean(photos.value?.pending))
const selectedCategory = computed(() => categories.value?.find(item => item.id === form.category_id))

async function load(productId: string) {
  try {
    const product = await $fetch(`/api/catalogo/admin/productos/${productId}`)
    // Only the editable fields: the server rejects anything else.
    Object.assign(form, Object.fromEntries(Object.keys(empty).map(key => [key, product[key as keyof typeof empty]])))
    saved.value = JSON.stringify(form)
  }
  catch (failure) {
    missing.value = true
    error.value = (failure as { statusCode?: number }).statusCode === 404 ? 'Ese producto no existe.' : adminError(failure)
  }
}
if (!isNew) await load(id)

// One status behind two checks: ticking one clears the other.
function setStatus(status: 'published' | 'archived', event: Event) {
  form.status = (event.target as HTMLInputElement).checked ? status : 'draft'
}

/** A new product needs its variants before it can be published, so this goes last. */
async function publish(productId: string, fields: Record<string, unknown>) {
  const { updated_at, slug } = await $fetch(`/api/catalogo/admin/productos/${productId}`)
  await $fetch(`/api/catalogo/admin/productos/${productId}`, { method: 'PATCH', body: { ...fields, slug, status: 'published', updated_at } })
}

async function save() {
  busy.value = true
  error.value = ''
  notice.value = ''
  const { updated_at, ...fields } = form
  const price = isNew && initial.price.trim() ? parsePrice(initial.price) : null
  if (isNew) {
    const problem = initial.price.trim() && price === null ? 'Escribe el precio como 29,99.'
      : !initial.price.trim() && (initial.sizes.trim() || initial.colors.trim() || initial.stock) ? 'Falta el precio.'
        : form.status === 'published' && price === null ? 'Para publicar, pon un precio o desmarca «Publicado».'
        : variantCombos('', initial.sizes, initial.colors).length > 100 ? 'Son demasiadas combinaciones (máximo 100).' : ''
    if (problem) {
      error.value = problem
      busy.value = false
      return
    }
  }
  try {
    if (isNew) {
      const created = await $fetch('/api/catalogo/admin/productos', { method: 'POST', body: { ...fields, status: 'draft' } })
      await photos.value?.upload(created.id)
      if (price !== null) await addVariants(created.id, price).catch(() => { variantError.value = 'El producto se creó, pero sus variantes no. Añádelas abajo.' })
      if (fields.status === 'published') await publish(created.id, fields).catch(() => { variantError.value = 'El producto se creó como borrador: no pudimos publicarlo. Revisa sus variantes y marca «Publicado».' })
      saved.value = JSON.stringify(form)
      leaving = true
      await navigateTo(`/catalogo/panel/productos/${created.id}`)
    }
    else {
      await $fetch(`/api/catalogo/admin/productos/${id}`, { method: 'PATCH', body: { ...fields, updated_at } })
      await load(id)
      notice.value = 'Cambios guardados.'
    }
  }
  catch (failure) {
    error.value = adminError(failure)
  }
  busy.value = false
}

// Leaving with unsaved changes asks first. After creating, the queued photos are already sent.
let leaving = false
onBeforeRouteLeave(() => leaving || !dirty.value || window.confirm('Hay cambios sin guardar. ¿Salir de todos modos?'))
const warn = (event: BeforeUnloadEvent) => { if (dirty.value) event.preventDefault() }
onMounted(() => window.addEventListener('beforeunload', warn))
onBeforeUnmount(() => window.removeEventListener('beforeunload', warn))
</script>

<template>
  <div class="max-w-2xl">
    <NuxtLink class="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink" to="/catalogo/panel/productos">← Productos</NuxtLink>
    <h1 class="text-5xl">{{ isNew ? 'Nuevo producto' : 'Editar producto' }}</h1>
    <p v-if="missing" class="mt-4 text-[var(--aura-error)]" role="alert">{{ error }}</p>

    <form v-else class="mt-6 grid gap-5 rounded-[18px] border border-line bg-card p-5 md:p-6" @submit.prevent="save">
      <label class="grid gap-2 text-sm font-semibold">Nombre
        <input v-model="form.name" class="field" required maxlength="180">
      </label>
      <label class="grid gap-2 text-sm font-semibold">Dirección (slug)
        <input v-model="form.slug" class="field" maxlength="80" pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="Se crea a partir del nombre">
      </label>
      <label class="grid gap-2 text-sm font-semibold">Descripción
        <textarea v-model="form.description" class="field" rows="4" maxlength="4000" />
      </label>
      <ProductPhotos ref="photos" :product-id="isNew ? undefined : id" />
      <div class="grid gap-5 sm:grid-cols-2">
        <label class="grid gap-2 text-sm font-semibold">Categoría
          <select v-model="form.category_id" class="field" required>
            <option value="" disabled>Elige una</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
          </select>
        </label>
        <label class="grid gap-2 text-sm font-semibold">Público
          <select v-model="form.audience" class="field" required>
            <option value="" disabled>Elige uno</option>
            <option v-for="(label, value) in audienceLabels" :key="value" :value="value">{{ label }}</option>
          </select>
        </label>
      </div>
      <fieldset v-if="isNew" class="grid gap-3 sm:grid-cols-2">
        <legend class="mb-2 text-sm font-semibold">Precio y existencias</legend>
        <label class="grid gap-2 text-sm font-semibold">Precio (US$)<input v-model="initial.price" class="field" inputmode="decimal" placeholder="29,99"></label>
        <label class="grid gap-2 text-sm font-semibold">Unidades de cada combinación<input v-model.number="initial.stock" class="field" type="number" min="0" max="100000" step="1" required></label>
        <label class="grid gap-2 text-sm font-semibold">Tallas (separadas por comas)<input v-model="initial.sizes" class="field" maxlength="200" placeholder="S, M, L"></label>
        <label class="grid gap-2 text-sm font-semibold">Colores (separados por comas)<input v-model="initial.colors" class="field" maxlength="200" placeholder="Negro, Lila"></label>
      </fieldset>
      <div class="grid gap-1 text-sm">
        <label class="flex min-h-11 items-center gap-3 font-semibold">
          <input class="size-5 accent-[var(--aura-action)]" type="checkbox" :checked="form.status === 'published'" aria-describedby="publish-help" @change="setStatus('published', $event)"> Publicado (visible en la tienda)
        </label>
        <p id="publish-help" class="text-muted">{{ isNew ? 'Para publicar al guardar, pon un precio.' : 'Para publicar hace falta una variante activa con precio.' }}</p>
        <p v-if="form.status === 'published' && selectedCategory && selectedCategory.status !== 'published'" class="text-[var(--aura-error)]">Su categoría no está publicada: el producto no se verá en la tienda.</p>
        <label v-if="!isNew" class="flex min-h-11 items-center gap-3 font-semibold">
          <input class="size-5 accent-[var(--aura-action)]" type="checkbox" :checked="form.status === 'archived'" @change="setStatus('archived', $event)"> Archivado
        </label>
      </div>
      <label class="grid gap-2 text-sm font-semibold">Avisar de stock bajo con (unidades)
        <input v-model.number="form.low_stock_threshold" class="field" type="number" min="0" max="100000" step="1" placeholder="Vacío: el de la categoría, o 3" aria-describedby="threshold-help">
        <span id="threshold-help" class="text-sm font-normal text-muted">Una combinación se marca como stock bajo cuando le quedan estas unidades o menos.</span>
      </label>
      <label class="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input v-model="form.featured" class="size-5 accent-[var(--aura-action)]" type="checkbox"> Destacado
      </label>

      <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
      <p v-if="notice && !dirty" class="text-sm text-success" role="status">{{ notice }}</p>
      <button class="btn-primary justify-self-start disabled:opacity-60" type="submit" :disabled="busy || (!isNew && !dirty)">{{ busy ? 'Guardando…' : 'Guardar' }}</button>
    </form>

    <p v-if="!isNew && variantError" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">{{ variantError }}</p>
    <VariantManager v-if="!isNew && !missing" :product-id="id" />
  </div>
</template>
