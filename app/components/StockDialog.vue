<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()

const outgoing = ['sale', 'damage']
const signed = ['correction', 'other']

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const target = reactive({ id: '', label: '', stock: 0 })
const move = reactive({ reason: 'restock' as keyof typeof movementReasons, quantity: 1, note: '', key: '' })
const error = ref('')
const busy = ref(false)

function open(id: string, label: string, stock: number) {
  Object.assign(target, { id, label, stock })
  // One key per opening: retrying after a network failure cannot apply the movement twice.
  Object.assign(move, { reason: 'restock', quantity: 1, note: '', key: crypto.randomUUID() })
  error.value = ''
  dialog.value?.showModal()
}
defineExpose({ open })

async function adjust() {
  const delta = outgoing.includes(move.reason) ? -Math.abs(move.quantity) : signed.includes(move.reason) ? move.quantity : Math.abs(move.quantity)
  if (!Number.isInteger(delta) || delta === 0) return void (error.value = 'Escribe una cantidad entera distinta de cero.')
  busy.value = true
  error.value = ''
  try {
    await $fetch(`/api/catalogo/admin/variantes/${target.id}/stock`, { method: 'POST', body: { delta, reason: move.reason, note: move.note, key: move.key } })
    dialog.value?.close()
    emit('done')
  }
  catch (failure) {
    error.value = adminError(failure)
  }
  busy.value = false
}
</script>

<template>
  <dialog ref="dialog" class="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[18px] border border-line bg-card p-5 text-ink backdrop:bg-black/60" aria-labelledby="stock-title">
    <h3 id="stock-title" class="font-editorial text-3xl">Ajustar stock</h3>
    <p class="mt-1 text-sm text-muted">{{ target.label }} · ahora {{ target.stock }}</p>
    <form class="mt-4 grid gap-4" @submit.prevent="adjust">
      <label class="grid gap-2 text-sm font-semibold">Motivo
        <select v-model="move.reason" class="field"><option v-for="(label, value) in movementReasons" :key="value" :value="value">{{ label }}</option></select>
      </label>
      <label class="grid gap-2 text-sm font-semibold">{{ signed.includes(move.reason) ? 'Cambio (negativo para restar)' : 'Cantidad' }}
        <input v-model.number="move.quantity" class="field" type="number" step="1" required>
      </label>
      <label class="grid gap-2 text-sm font-semibold">Nota (opcional)<input v-model="move.note" class="field" maxlength="500"></label>
      <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
      <div class="flex justify-end gap-3">
        <button class="min-h-12 rounded-full border border-line px-5 text-sm" type="button" @click="dialog?.close()">Cancelar</button>
        <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Guardando…' : 'Registrar' }}</button>
      </div>
    </form>
  </dialog>
</template>
