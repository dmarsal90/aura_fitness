<script setup lang="ts">
definePageMeta({ path: '/catalogo/panel/solicitudes', layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Solicitudes de acceso — AURA', robots: 'noindex, nofollow' })

const { data: requests, error: loadError, refresh } = await useFetch('/api/catalogo/admin/solicitudes')
const confirming = ref<{ id: string, action: 'aprobar' | 'rechazar' } | null>(null)
const message = ref('')
const error = ref('')
const busy = ref(false)

const labels = { pending: 'Pendiente', approved: 'Aprobada', rejected: 'Rechazada' }
const date = (value: string) => new Date(value).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })

async function decide(id: string, action: 'aprobar' | 'rechazar') {
  busy.value = true
  message.value = error.value = ''
  try {
    const result = await $fetch<{ mailed?: boolean }>(`/api/catalogo/admin/solicitudes/${id}/${action}`, { method: 'POST' })
    message.value = action === 'rechazar' ? 'Solicitud rechazada.' : result.mailed ? 'Solicitud aprobada. Le enviamos el correo para poner su contraseña.' : 'Solicitud aprobada, pero el correo no salió. Dile que use «¿Olvidaste tu contraseña?» en el acceso.'
    await refresh()
  }
  catch (failure) {
    const { statusCode, data } = failure as { statusCode?: number, data?: { data?: { reason?: string } } }
    error.value = data?.data?.reason === 'decided' ? 'Otra persona ya decidió esta solicitud.' : data?.data?.reason === 'exists' ? 'Ya existe una cuenta con ese correo.' : statusCode === 401 ? adminError(failure) : 'No pudimos completar la operación. Inténtalo de nuevo.'
    await refresh()
  }
  confirming.value = null
  busy.value = false
}
</script>

<template>
  <div>
    <h1 class="text-5xl">Solicitudes de acceso</h1>

    <p v-if="loadError" class="mt-4 text-[var(--aura-error)]" role="alert">{{ adminError(loadError) }} <button class="underline" type="button" @click="refresh()">Reintentar</button></p>
    <p v-if="message" class="mt-4 text-sm" role="status">{{ message }}</p>
    <p v-if="error" class="mt-4 text-[var(--aura-error)]" role="alert">{{ error }}</p>
    <p v-if="requests && !requests.length" class="mt-6 rounded-[18px] border border-line bg-card p-6 text-muted">No hay solicitudes.</p>

    <ul v-else class="mt-6 divide-y divide-line rounded-[18px] border border-line bg-card">
      <li v-for="item in requests" :key="item.id" class="flex flex-wrap items-center gap-3 p-4">
        <div class="min-w-0 flex-1">
          <p class="truncate font-semibold">{{ item.name }}</p>
          <p class="truncate text-xs text-muted">{{ item.email }} · {{ date(item.created_at) }}</p>
        </div>
        <template v-if="item.status === 'pending'">
          <template v-if="confirming && confirming.id === item.id">
            <button class="btn-primary disabled:opacity-60" type="button" :disabled="busy" @click="decide(item.id, confirming.action)">{{ confirming.action === 'aprobar' ? 'Sí, dar acceso' : 'Sí, rechazar' }}</button>
            <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" @click="confirming = null">Cancelar</button>
          </template>
          <template v-else>
            <button class="min-h-11 rounded-full bg-action px-4 text-sm font-semibold text-on-action" type="button" :aria-label="`Aprobar a ${item.name}`" @click="confirming = { id: item.id, action: 'aprobar' }">Aprobar</button>
            <button class="min-h-11 rounded-full border border-line px-4 text-sm hover:bg-surface" type="button" :aria-label="`Rechazar a ${item.name}`" @click="confirming = { id: item.id, action: 'rechazar' }">Rechazar</button>
          </template>
        </template>
        <span v-else class="text-sm text-muted">{{ labels[item.status as keyof typeof labels] }}</span>
      </li>
    </ul>
  </div>
</template>
