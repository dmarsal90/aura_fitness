<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/productos/:id', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Producto — AURA', robots: 'noindex, nofollow' })

const route = useRoute()
const id = route.params.id as string
const isNew = id === 'nuevo'

const { data: categories } = await useFetch('/api/catalogo/admin/categorias')
const empty = { name: '', slug: '', description: '', category_id: '', audience: '', featured: false, status: 'draft', updated_at: '' }
const form = reactive({ ...empty })
const saved = ref(JSON.stringify(empty))
const error = ref('')
const notice = ref('')
const busy = ref(false)
const missing = ref(false)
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

async function save() {
  busy.value = true
  error.value = ''
  notice.value = ''
  const { updated_at, ...fields } = form
  try {
    if (isNew) {
      const created = await $fetch('/api/catalogo/admin/productos', { method: 'POST', body: fields })
      await photos.value?.upload(created.id)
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
      <label class="grid gap-2 text-sm font-semibold">Estado
        <select v-model="form.status" class="field">
          <option value="draft">Borrador</option>
          <option v-if="!isNew" value="published">Publicado</option>
          <option value="archived">Archivado</option>
        </select>
        <span class="font-normal text-muted">{{ isNew ? 'Guarda primero; después añade variantes y podrás publicar.' : 'Para publicar hace falta una variante activa con precio.' }}</span>
        <span v-if="form.status === 'published' && selectedCategory && selectedCategory.status !== 'published'" class="font-normal text-[var(--aura-error)]">Su categoría no está publicada: el producto no se verá en la tienda.</span>
      </label>
      <label class="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input v-model="form.featured" class="size-5 accent-[var(--aura-action)]" type="checkbox"> Destacado
      </label>

      <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
      <p v-if="notice && !dirty" class="text-sm text-success" role="status">{{ notice }}</p>
      <button class="btn-primary justify-self-start disabled:opacity-60" type="submit" :disabled="busy || (!isNew && !dirty)">{{ busy ? 'Guardando…' : 'Guardar' }}</button>
    </form>

    <VariantManager v-if="!isNew && !missing" :product-id="id" />
  </div>
</template>
