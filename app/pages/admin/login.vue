<script setup lang="ts">
definePageMeta({ path: '/catalogo/login', layout: false })
useSeoMeta({ title: 'Acceso — AURA', robots: 'noindex, nofollow' })

const step = ref<'loading' | 'password' | 'enroll' | 'verify'>('loading')
const email = ref('')
const password = ref('')
const code = ref('')
const qr = ref('')
const secret = ref('')
const error = ref('')
const busy = ref(false)

function explain(failure: unknown) {
  const status = (failure as { statusCode?: number }).statusCode
  if (status === 429) return 'Demasiados intentos. Espera 15 minutos y vuelve a probar.'
  if (status === 401) return step.value === 'password' ? 'Correo o contraseña incorrectos.' : 'Código incorrecto o vencido. Escribe el que muestra ahora tu app.'
  return 'No pudimos conectar. Inténtalo de nuevo en un momento.'
}

async function advance(stage: string) {
  if (stage === 'ready') return navigateTo('/catalogo/panel')
  if (stage === 'enroll') {
    const data = await $fetch('/api/catalogo/mfa/enroll', { method: 'POST' })
    qr.value = data.qr
    secret.value = data.secret
  }
  step.value = stage === 'enroll' || stage === 'verify' ? stage : 'password'
}

async function run(action: () => Promise<unknown>) {
  busy.value = true
  error.value = ''
  try {
    await action()
  }
  catch (failure) {
    error.value = explain(failure)
  }
  busy.value = false
}

const signIn = () => run(async () => {
  const data = await $fetch('/api/catalogo/login', { method: 'POST', body: { email: email.value, password: password.value } })
  password.value = ''
  await advance(data.stage)
})

const verify = () => run(async () => {
  const data = await $fetch('/api/catalogo/mfa/verify', { method: 'POST', body: { code: code.value } })
  await advance(data.stage)
})

const restart = () => run(async () => {
  await $fetch('/api/catalogo/logout', { method: 'POST' })
  code.value = ''
  step.value = 'password'
})

onMounted(async () => {
  await run(async () => advance((await $fetch('/api/catalogo/session')).stage))
  if (step.value === 'loading') step.value = 'password'
})
</script>

<template>
  <div class="shell flex min-h-dvh flex-col">
    <header class="flex min-h-22 items-center justify-between border-b border-line">
      <NuxtLink to="/" aria-label="AURA Fitnessportwear, inicio"><BrandLockup /></NuxtLink>
      <ThemeToggle />
    </header>

    <main class="grid flex-1 place-items-center py-10">
      <section class="w-full max-w-md rounded-[18px] border border-line bg-card p-6 md:p-8" aria-labelledby="access-title">
        <h1 id="access-title" class="text-4xl">{{ step === 'enroll' ? 'Protege tu cuenta' : step === 'verify' ? 'Código de verificación' : 'Acceso al panel' }}</h1>

        <p v-if="step === 'loading'" class="mt-4 text-muted" role="status">Comprobando tu sesión…</p>

        <form v-else-if="step === 'password'" class="mt-6 grid gap-4" @submit.prevent="signIn">
          <label class="grid gap-2 text-sm font-semibold">Correo
            <input v-model="email" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="email" name="email" autocomplete="username" maxlength="254" required>
          </label>
          <label class="grid gap-2 text-sm font-semibold">Contraseña
            <input v-model="password" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="password" name="password" autocomplete="current-password" maxlength="200" required>
          </label>
          <button class="btn-primary mt-2 disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Entrando…' : 'Entrar' }}</button>
          <NuxtLink class="inline-flex min-h-11 items-center justify-center text-sm text-muted underline-offset-4 hover:underline" to="/catalogo/recuperar">¿Olvidaste tu contraseña?</NuxtLink>
          <NuxtLink class="inline-flex min-h-11 items-center justify-center text-sm text-muted underline-offset-4 hover:underline" to="/catalogo/solicitar">¿Necesitas acceso? Solicítalo</NuxtLink>
        </form>

        <form v-else class="mt-4 grid gap-4" @submit.prevent="verify">
          <template v-if="step === 'enroll'">
            <p class="text-sm text-muted">Escanea este código con una app de autenticación (Google Authenticator, Authy o similar) y escribe los 6 dígitos que te muestre.</p>
            <img class="mx-auto size-48 rounded-control bg-white p-2" :src="qr" alt="Código QR para tu app de autenticación" width="192" height="192">
            <p class="text-sm text-muted">¿No puedes escanearlo? Escribe esta clave en la app:<br><code class="break-all text-ink select-all">{{ secret }}</code></p>
          </template>
          <p v-else class="text-sm text-muted">Escribe los 6 dígitos de tu app de autenticación.</p>
          <label class="grid gap-2 text-sm font-semibold">Código
            <input v-model="code" class="min-h-12 w-full min-w-0 rounded-control border border-control bg-bg px-4 text-center text-2xl tracking-[.4em]" inputmode="numeric" autocomplete="one-time-code" pattern="\d{6}" maxlength="6" required>
          </label>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Comprobando…' : 'Verificar' }}</button>
          <button class="min-h-11 text-sm text-muted underline-offset-4 hover:underline" type="button" :disabled="busy" @click="restart">Usar otra cuenta</button>
        </form>

        <p v-if="error" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
      </section>
    </main>
  </div>
</template>
