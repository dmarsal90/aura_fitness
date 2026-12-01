<script setup lang="ts">
const email = useState<string | null>('admin-email')
const drawer = useTemplateRef<HTMLDialogElement>('drawer')
const failed = ref(false)

async function signOut() {
  failed.value = false
  try {
    await $fetch('/api/catalogo/logout', { method: 'POST' })
    await navigateTo('/catalogo/login')
  }
  catch {
    failed.value = true
  }
}
</script>

<template>
  <div class="min-h-dvh md:grid md:grid-cols-[248px_minmax(0,1fr)]">
    <aside class="hidden border-r border-line bg-card p-4 text-ink md:block" data-theme="dark">
      <BrandLockup class="mb-6" />
      <AdminNav />
    </aside>

    <!-- A modal dialog gives the drawer its focus trap and Escape to close. -->
    <dialog ref="drawer" class="m-0 h-dvh max-h-none w-[min(18rem,85vw)] border-r border-line bg-card p-4 text-ink backdrop:bg-black/60" data-theme="dark" aria-label="Menú del panel" @click.self="drawer?.close()">
      <button class="mb-2 ml-auto grid size-11 place-items-center rounded-full hover:bg-surface" type="button" aria-label="Cerrar menú" @click="drawer?.close()">✕</button>
      <AdminNav @click="drawer?.close()" />
    </dialog>

    <div class="min-w-0">
      <header class="flex min-h-18 flex-wrap items-center gap-2 border-b border-line px-4 md:px-8">
        <button class="flex size-11 flex-col items-center justify-center gap-1.5 rounded-full hover:bg-surface md:hidden" type="button" aria-label="Abrir menú" @click="drawer?.showModal()">
          <span class="h-px w-5 bg-current" /><span class="h-px w-5 bg-current" />
        </button>
        <NuxtLink class="inline-flex min-h-11 items-center text-sm font-semibold" to="/catalogo">Ver catálogo</NuxtLink>
        <span class="ml-auto hidden truncate text-sm text-muted sm:block">{{ email }}</span>
        <AdminBell class="max-sm:ml-auto" />
        <ThemeToggle />
        <button class="min-h-11 rounded-full border border-line px-4 text-sm font-semibold hover:bg-surface" type="button" @click="signOut">Salir</button>
      </header>
      <p v-if="failed" class="px-4 pt-4 text-sm text-[var(--aura-error)] md:px-8" role="alert">No pudimos cerrar la sesión. Vuelve a intentarlo.</p>
      <main class="p-4 md:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
