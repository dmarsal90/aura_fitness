<script setup lang="ts">
definePageMeta({ path: '/catalogo/recuperar', layout: false })
useSeoMeta({ title: 'Recuperar acceso — AURA', robots: 'noindex, nofollow' })

const route = useRoute()
const router = useRouter()
const token = ref('')
const step = ref<'email' | 'sent' | 'link' | 'verify' | 'password' | 'done'>('email')
const email = ref('')
const code = ref('')
const password = ref('')
const repeat = ref('')
const error = ref('')
const busy = ref(false)

function explain(failure: unknown) {
  const { statusCode, data } = failure as { statusCode?: number, data?: { data?: { reason?: string } } }
  if (statusCode === 429) return 'Demasiados intentos. Espera 15 minutos y vuelve a probar.'
  if (statusCode === 401 && step.value === 'verify') return 'Código incorrecto o vencido. Escribe el que muestra ahora tu app.'
  if (statusCode === 401) return 'El enlace ya se usó o venció. Pide uno nuevo.'
  if (data?.data?.reason === 'same_password') return 'La contraseña nueva debe ser distinta de la anterior.'
  if (statusCode === 422 || statusCode === 400) return 'No pudimos usar esos datos. Revisa lo que escribiste.'
  return 'No pudimos conectar. Inténtalo de nuevo en un momento.'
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

const request = () => run(async () => {
  await $fetch('/api/catalogo/recuperar', { method: 'POST', body: { email: email.value } })
  step.value = 'sent'
})

// Spent on a click, not on load: mail scanners open links.
const open = () => run(async () => {
  const data = await $fetch('/api/catalogo/recuperar/confirmar', { method: 'POST', body: { token_hash: token.value } })
  step.value = data.stage === 'verify' ? 'verify' : 'password'
})

const verify = () => run(async () => {
  await $fetch('/api/catalogo/mfa/verify', { method: 'POST', body: { code: code.value } })
  step.value = 'password'
})

const save = () => run(async () => {
  if (password.value !== repeat.value) {
    error.value = 'Las dos contraseñas no coinciden.'
    return
  }
  await $fetch('/api/catalogo/password', { method: 'POST', body: { password: password.value } })
  password.value = repeat.value = ''
  step.value = 'done'
})

const restart = () => {
  error.value = ''
  step.value = 'email'
}

onMounted(async () => {
  if (typeof route.query.token_hash !== 'string') return
  token.value = route.query.token_hash
  step.value = 'link'
  // Keeps the token out of the history and of any later address copy.
  await router.replace({ query: {} })
})
</script>

<template>
  <div class="shell flex min-h-dvh flex-col">
    <header class="flex min-h-22 items-center justify-between border-b border-line">
      <NuxtLink to="/" aria-label="AURA Fitnessportwear, inicio"><BrandLockup /></NuxtLink>
      <ThemeToggle />
    </header>

    <main class="grid flex-1 place-items-center py-10">
      <section class="w-full max-w-md rounded-[18px] border border-line bg-card p-6 md:p-8" aria-labelledby="recover-title">
        <h1 id="recover-title" class="text-4xl">Recuperar acceso</h1>

        <form v-if="step === 'email'" class="mt-6 grid gap-4" @submit.prevent="request">
          <p class="text-sm text-muted">Escribe tu correo y te enviaremos un enlace para poner una contraseña nueva.</p>
          <label class="grid gap-2 text-sm font-semibold">Correo
            <input v-model="email" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="email" name="email" autocomplete="username" maxlength="254" required>
          </label>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Enviando…' : 'Enviar enlace' }}</button>
        </form>

        <p v-else-if="step === 'sent'" class="mt-4 text-sm text-muted" role="status">Si ese correo tiene acceso al panel, en unos minutos llegará el enlace. Revisa también el correo no deseado.</p>

        <div v-else-if="step === 'link'" class="mt-6 grid gap-4">
          <p class="text-sm text-muted">El enlace solo sirve una vez.</p>
          <button class="btn-primary disabled:opacity-60" type="button" :disabled="busy" @click="open">{{ busy ? 'Comprobando…' : 'Continuar' }}</button>
          <button v-if="error" class="min-h-11 text-sm text-muted underline-offset-4 hover:underline" type="button" @click="restart">Pedir otro enlace</button>
        </div>

        <form v-else-if="step === 'verify'" class="mt-4 grid gap-4" @submit.prevent="verify">
          <p class="text-sm text-muted">Escribe los 6 dígitos de tu app de autenticación. Si ya no la tienes, avisa a quien administra la web.</p>
          <label class="grid gap-2 text-sm font-semibold">Código
            <input v-model="code" class="min-h-12 w-full min-w-0 rounded-control border border-control bg-bg px-4 text-center text-2xl tracking-[.4em]" inputmode="numeric" autocomplete="one-time-code" pattern="\d{6}" maxlength="6" required>
          </label>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Comprobando…' : 'Verificar' }}</button>
        </form>

        <form v-else-if="step === 'password'" class="mt-6 grid gap-4" @submit.prevent="save">
          <label class="grid gap-2 text-sm font-semibold">Contraseña nueva (mínimo 12 caracteres)
            <input v-model="password" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="password" autocomplete="new-password" minlength="12" maxlength="72" required>
          </label>
          <label class="grid gap-2 text-sm font-semibold">Repite la contraseña
            <input v-model="repeat" class="min-h-12 rounded-control border border-control bg-bg px-4 text-base font-normal" type="password" autocomplete="new-password" minlength="12" maxlength="72" required>
          </label>
          <button class="btn-primary disabled:opacity-60" type="submit" :disabled="busy">{{ busy ? 'Guardando…' : 'Guardar contraseña' }}</button>
        </form>

        <p v-else class="mt-4 text-sm text-muted" role="status">Contraseña cambiada. Ya puedes entrar con ella.</p>

        <p v-if="error" class="mt-4 text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
        <NuxtLink class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-action underline-offset-4 hover:underline" to="/catalogo/login">Volver al acceso</NuxtLink>
      </section>
    </main>
  </div>
</template>
