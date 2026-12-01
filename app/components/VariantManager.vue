<script setup lang="ts">
const props = defineProps<{ productId: string }>()

const { data: variants, error: loadError, refresh } = await useFetch(() => `/api/catalogo/admin/productos/${props.productId}/variantes`)
type Variant = NonNullable<typeof variants.value>[number]

const reasons = { restock: 'Entrada de mercancía', sale: 'Venta confirmada', return: 'Devolución', damage: 'Daño o pérdida', correction: 'Corrección de conteo', other: 'Otro' }
const outgoing = ['sale', 'damage']
const signed = ['correction', 'other']

const editor = useTemplateRef<HTMLDialogElement>('editor')
const stockDialog = useTemplateRef<HTMLDialogElement>('stockDialog')
const editing = ref<Variant | null>(null)
const form = reactive({ sku: '', price: '', compare: '', currency: 'USD', active: true, size: '', color: '', swatch: '', stock: 0 })
const move = reactive({ reason: 'restock' as keyof typeof reasons, quantity: 1, note: '', key: '' })
const error = ref('')
const busy = ref(false)

const attribute = (variant: Variant, key: string) => variant.attributes.find(item => item.key === key)
const name = (variant: Variant) => variant.attributes.map(item => item.value).join(' · ') || 'Única'

function openEditor(variant?: Variant) {
  editing.value = variant ?? null
  Object.assign(form, {
    sku: variant?.sku ?? '',
    price: variant ? priceText(variant.price_minor) : '',
    compare: variant?.compare_at_price_minor != null ? priceText(variant.compare_at_price_minor) : '',
    currency: variant?.currency ?? variants.value?.[0]?.currency ?? 'USD',
    active: variant?.active ?? true,
    size: variant ? attribute(variant, 'size')?.value ?? '' : '',
    color: variant ? attribute(variant, 'color')?.value ?? '' : '',
    swatch: variant ? attribute(variant, 'color')?.hex ?? '' : '',
    stock: 0,
  })
  error.value = ''
  editor.value?.showModal()
}

function openStock(variant: Variant) {
  editing.value = variant
  // One key per opening: retrying after a network failure cannot apply the movement twice.
  Object.assign(move, { reason: 'restock', quantity: 1, note: '', key: crypto.randomUUID() })
  error.value = ''
  stockDialog.value?.showModal()
}

async function run(action: () => Promise<unknown>, dialog: HTMLDialogElement | null) {
  busy.value = true
  error.value = ''
  try {
    await action()
    dialog?.close()
    await refresh()
  }
  catch (failure) {
    error.value = adminError(failure)
  }
  busy.value = false
}

function save() {
  const price = parsePrice(form.price)
  const compare = form.compare.trim() ? parsePrice(form.compare) : null
  if (price === null || (form.compare.trim() && compare === null)) return void (error.value = 'Escribe los precios como 29,99.')
  if (compare !== null && compare <= price) return void (error.value = 'El precio anterior debe ser mayor que el precio.')
  const current = editing.value
  const body = {
    sku: form.sku, price_minor: price, compare_at_price_minor: compare, currency: form.currency.toUpperCase(), active: form.active,
    size: form.size, color: form.color, swatch: form.color && form.swatch ? form.swatch : null, initial_stock: current ? 0 : form.stock,
  }
  void run(() => current
    ? $fetch(`/api/catalogo/admin/variantes/${current.id}`, { method: 'PATCH', body: { ...body, product_id: props.productId, updated_at: current.updated_at } })
    : $fetch(`/api/catalogo/admin/productos/${props.productId}/variantes`, { method: 'POST', body }), editor.value)
}

function adjust() {
  const delta = outgoing.includes(move.reason) ? -Math.abs(move.quantity) : signed.includes(move.reason) ? move.quantity : Math.abs(move.quantity)
  if (!Number.isInteger(delta) || delta === 0) return void (error.value = 'Escribe una cantidad entera distinta de cero.')
  void run(() => $fetch(`/api/catalogo/admin/variantes/${editing.value!.id}/stock`, { method: 'POST', body: { delta, reason: move.reason, note: move.note, key: move.key } }), stockDialog.value)
}
</script>

<template>
  <section class="mt-6 rounded-[18px] border border-line bg-card p-5 md:p-6" aria-labelledby="variants-title">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 id="variants-title" class="text-3xl">Variantes</h2>
      <button class="min-h-11 rounded-full border border-line px-5 text-sm font-semibold hover:bg-surface" type="button" @click="openEditor()">Añadir variante</button>
    </div>
    <p v-if="loadError" class="mt-3 text-sm text-[var(--aura-error)]" role="alert">{{ adminError(loadError) }}</p>
    <p v-else-if="!variants?.length" class="mt-3 text-sm text-muted">Sin variantes. Añade al menos una con precio para poder publicar.</p>
    <ul v-else class="mt-3 divide-y divide-line">
      <li v-for="variant in variants" :key="variant.id" class="flex flex-wrap items-center gap-3 py-3">
        <span class="size-5 shrink-0 rounded-full border border-line" :style="{ background: attribute(variant, 'color')?.hex }" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="font-semibold">{{ name(variant) }} <span v-if="!variant.active" class="text-xs font-normal text-muted">(inactiva)</span></p>
          <p class="truncate text-xs text-muted">{{ variant.sku }} · {{ formatMoney(variant.price_minor, variant.currency) }} · {{ variant.stock }} {{ variant.stock === 1 ? 'unidad' : 'unidades' }}</p>
        </div>
        <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" :aria-label="`Editar ${name(variant)}`" @click="openEditor(variant)">Editar</button>
        <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" :aria-label="`Ajustar stock de ${name(variant)}`" @click="openStock(variant)">Stock</button>
      </li>
    </ul>

    <dialog ref="editor" class="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[18px] border border-line bg-card p-5 text-ink backdrop:bg-black/60" aria-labelledby="variant-title">
      <h3 id="variant-title" class="font-editorial text-3xl">{{ editing ? 'Editar variante' : 'Nueva variante' }}</h3>
      <form class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="save">
        <label class="grid gap-2 text-sm font-semibold">Talla<input v-model="form.size" class="field" maxlength="40" placeholder="M"></label>
        <label class="grid gap-2 text-sm font-semibold">Color<input v-model="form.color" class="field" maxlength="40" placeholder="Negro"></label>
        <label class="grid gap-2 text-sm font-semibold">Tono del color (#rrggbb)<input v-model="form.swatch" class="field" pattern="#[0-9a-fA-F]{6}" maxlength="7" placeholder="#222222"></label>
        <label class="grid gap-2 text-sm font-semibold">Código (SKU)<input v-model="form.sku" class="field" required maxlength="80"></label>
        <label class="grid gap-2 text-sm font-semibold">Precio<input v-model="form.price" class="field" required inputmode="decimal" placeholder="29,99"></label>
        <label class="grid gap-2 text-sm font-semibold">Precio anterior (opcional)<input v-model="form.compare" class="field" inputmode="decimal"></label>
        <label class="grid gap-2 text-sm font-semibold">Moneda<input v-model="form.currency" class="field uppercase" required pattern="[A-Za-z]{3}" maxlength="3"></label>
        <label v-if="!editing" class="grid gap-2 text-sm font-semibold">Stock inicial<input v-model.number="form.stock" class="field" type="number" min="0" max="100000" required></label>
        <label class="flex min-h-11 items-center gap-3 text-sm font-semibold sm:col-span-2"><input v-model="form.active" class="size-5 accent-[var(--aura-action)]" type="checkbox"> Activa (visible en la tienda)</label>
        <p v-if="error" class="text-sm text-[var(--aura-error)] sm:col-span-2" role="alert">{{ error }}</p>
        <div class="flex justify-end gap-3 sm:col-span-2">
          <button class="min-h-12 rounded-full border border-line px-5 text-sm" type="button" @click="editor?.close()">Cancelar</button>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Guardando…' : 'Guardar variante' }}</button>
        </div>
      </form>
    </dialog>

    <dialog ref="stockDialog" class="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[18px] border border-line bg-card p-5 text-ink backdrop:bg-black/60" aria-labelledby="stock-title">
      <h3 id="stock-title" class="font-editorial text-3xl">Ajustar stock</h3>
      <p v-if="editing" class="mt-1 text-sm text-muted">{{ name(editing) }} · ahora {{ editing.stock }}</p>
      <form class="mt-4 grid gap-4" @submit.prevent="adjust">
        <label class="grid gap-2 text-sm font-semibold">Motivo
          <select v-model="move.reason" class="field"><option v-for="(label, value) in reasons" :key="value" :value="value">{{ label }}</option></select>
        </label>
        <label class="grid gap-2 text-sm font-semibold">{{ signed.includes(move.reason) ? 'Cambio (negativo para restar)' : 'Cantidad' }}
          <input v-model.number="move.quantity" class="field" type="number" step="1" required>
        </label>
        <label class="grid gap-2 text-sm font-semibold">Nota (opcional)<input v-model="move.note" class="field" maxlength="500"></label>
        <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
        <div class="flex justify-end gap-3">
          <button class="min-h-12 rounded-full border border-line px-5 text-sm" type="button" @click="stockDialog?.close()">Cancelar</button>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Guardando…' : 'Registrar' }}</button>
        </div>
      </form>
    </dialog>
  </section>
</template>
