<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/categorias', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Categorías — AURA', robots: 'noindex, nofollow' })

const { data: categories, error: loadError, refresh } = await useFetch('/api/catalogo/admin/categorias')
type Category = NonNullable<typeof categories.value>[number]

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const editing = ref<string | null>(null)
const form = reactive({ name: '', slug: '', description: '', status: 'draft', sort_order: 0, low_stock_threshold: null as number | string | null, updated_at: '' })
let opened = ''
const error = ref('')
const listError = ref('')
const confirming = ref<string | null>(null)
const busy = ref(false)

function open(category?: Category) {
  editing.value = category?.id ?? null
  Object.assign(form, { name: category?.name ?? '', slug: category?.slug ?? '', description: category?.description ?? '', status: category?.status ?? 'draft', sort_order: category?.sort_order ?? 0, low_stock_threshold: category?.low_stock_threshold ?? null, updated_at: category?.updated_at ?? '' })
  opened = JSON.stringify(form)
  error.value = ''
  dialog.value?.showModal()
}

// Closing with unsaved changes asks first, whether by button or Escape.
function close(event?: Event) {
  event?.preventDefault()
  if (JSON.stringify(form) === opened || window.confirm('Hay cambios sin guardar. ¿Cerrar de todos modos?')) dialog.value?.close()
}

async function save() {
  busy.value = true
  error.value = ''
  const { updated_at, ...fields } = form
  try {
    if (editing.value) await $fetch(`/api/catalogo/admin/categorias/${editing.value}`, { method: 'PATCH', body: { ...fields, updated_at } })
    else await $fetch('/api/catalogo/admin/categorias', { method: 'POST', body: fields })
    dialog.value?.close()
    await refresh()
  }
  catch (failure) {
    error.value = adminError(failure)
  }
  busy.value = false
}

async function remove(id: string) {
  listError.value = ''
  try {
    await $fetch(`/api/catalogo/admin/categorias/${id}`, { method: 'DELETE' })
    await refresh()
  }
  catch (failure) {
    listError.value = adminError(failure)
  }
  confirming.value = null
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-5xl">Categorías</h1>
      <button class="btn-primary" type="button" @click="open()">Nueva categoría</button>
    </div>

    <p v-if="loadError" class="mt-4 text-[var(--aura-error)]" role="alert">{{ adminError(loadError) }} <button class="underline" type="button" @click="refresh()">Reintentar</button></p>
    <p v-if="listError" class="mt-4 text-[var(--aura-error)]" role="alert">{{ listError }}</p>
    <p v-if="categories && !categories.length" class="mt-6 rounded-[18px] border border-line bg-card p-6 text-muted">Aún no hay categorías. Crea la primera para poder añadir productos.</p>

    <ul v-else class="mt-6 divide-y divide-line rounded-[18px] border border-line bg-card">
      <li v-for="category in categories" :key="category.id" class="flex flex-wrap items-center gap-3 p-4">
        <div class="min-w-0 flex-1">
          <p class="truncate font-semibold">{{ category.name }}</p>
          <p class="text-xs text-muted">{{ category.slug }} · {{ category.productCount }} {{ category.productCount === 1 ? 'producto' : 'productos' }}</p>
        </div>
        <StatusBadge :status="category.status" />
        <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" :aria-label="`Editar ${category.name}`" @click="open(category)">Editar</button>
        <template v-if="confirming === category.id">
          <button class="min-h-11 rounded-full border border-[var(--aura-error)] px-4 text-sm text-[var(--aura-error)]" type="button" @click="remove(category.id)">Sí, eliminar</button>
          <button class="min-h-11 px-3 text-sm text-muted" type="button" @click="confirming = null">Cancelar</button>
        </template>
        <button v-else class="min-h-11 px-3 text-sm text-muted hover:text-[var(--aura-error)]" type="button" :aria-label="`Eliminar ${category.name}`" @click="confirming = category.id">Eliminar</button>
      </li>
    </ul>

    <dialog ref="dialog" class="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[18px] border border-line bg-card p-5 text-ink backdrop:bg-black/60 md:p-6" aria-labelledby="category-title" @cancel="close">
      <h2 id="category-title" class="text-3xl">{{ editing ? 'Editar categoría' : 'Nueva categoría' }}</h2>
      <form class="mt-4 grid gap-4" @submit.prevent="save">
        <label class="grid gap-2 text-sm font-semibold">Nombre
          <input v-model="form.name" class="field" required maxlength="120">
        </label>
        <label class="grid gap-2 text-sm font-semibold">Dirección (slug)
          <input v-model="form.slug" class="field" maxlength="80" pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="Se crea a partir del nombre">
        </label>
        <label class="grid gap-2 text-sm font-semibold">Descripción
          <textarea v-model="form.description" class="field" rows="3" maxlength="2000" />
        </label>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-semibold">Estado
            <select v-model="form.status" class="field">
              <option v-for="(label, value) in statusLabels" :key="value" :value="value">{{ label }}</option>
            </select>
          </label>
          <label class="grid gap-2 text-sm font-semibold">Orden
            <input v-model.number="form.sort_order" class="field" type="number" min="0" max="9999" required>
          </label>
          <label class="grid gap-2 text-sm font-semibold sm:col-span-2">Avisar de stock bajo con (unidades)
            <input v-model.number="form.low_stock_threshold" class="field" type="number" min="0" max="100000" step="1" placeholder="Vacío: 3" aria-describedby="category-threshold-help">
            <span id="category-threshold-help" class="text-sm font-normal text-muted">Vale para sus productos que no tengan uno propio.</span>
          </label>
        </div>
        <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
        <div class="flex justify-end gap-3">
          <button class="min-h-12 rounded-full border border-line px-5 text-sm" type="button" @click="close()">Cancelar</button>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Guardando…' : 'Guardar' }}</button>
        </div>
      </form>
    </dialog>
  </div>
</template>
