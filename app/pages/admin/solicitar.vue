<script setup lang="ts">
definePageMeta({ path: '/catalogo/solicitar', layout: false })
useSeoMeta({ title: 'Solicitar acceso — AURA', robots: 'noindex, nofollow' })

const name = ref('')
const email = ref('')
const error = ref('')
const sent = ref(false)
const busy = ref(false)

async function send() {
  busy.value = true
  error.value = ''
  try {
    await $fetch('/api/catalogo/solicitud', { method: 'POST', body: { name: name.value, email: email.value } })
    sent.value = true
  }
  catch (failure) {
    const { statusCode } = failure as { statusCode?: number }
    error.value = statusCode === 429 ? 'Demasiados intentos. Espera 15 minutos y vuelve a probar.' : statusCode === 400 ? 'Revisa tu nombre y tu correo.' : 'No pudimos enviar la solicitud. Inténtalo de nuevo en un momento.'
  }
  busy.value = false
}
</script>

<template>
  <div class="shell flex min-h-dvh flex-col">
    <header class="flex min-h-22 items-center justify-between border-b border-line">
      <NuxtLink to="/" aria-label="AURA Fitnessportwear, inicio"><BrandLockup /></NuxtLink>
      <ThemeToggle />
    </header>

    <main class="grid flex-1 place-items-center py-10">
      <section class="w-full max-w-md rounded-[18px] border border-line bg-card p-6 md:p-8" aria-labelledby="request-title">
        <h1 id="request-title" class="text-4xl">Solicitar acceso</h1>

        <p v-if="sent" class="mt-4 text-sm text-muted" role="status">Solicitud enviada. Quien administra la web la revisará y, si la aprueba, te llegará un correo para poner tu contraseña.</p>

        <form v-else class="mt-6 grid gap-4" @submit.prevent="send">
          <p class="text-sm text-muted">Dinos quién eres. Cada solicitud la aprueba una persona antes de dar acceso.</p>
          <label class="grid gap-2 text-sm font-semibold">Nombre
            <input v-model="name" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" name="name" autocomplete="name" maxlength="80" required>
          </label>
          <label class="grid gap-2 text-sm font-semibold">Correo
            <input v-model="email" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="email" name="email" autocomplete="email" maxlength="254" required>
          </label>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Enviando…' : 'Enviar solicitud' }}</button>
        </form>

        <p v-if="error" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
        <NuxtLink class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-action underline-offset-4 hover:underline" to="/catalogo/login">Volver al acceso</NuxtLink>
      </section>
    </main>
  </div>
</template>
