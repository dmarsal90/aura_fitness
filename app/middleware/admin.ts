// A convenience redirect; every admin API call checks the session again on the server.
export default defineNuxtRouteMiddleware(async () => {
  const session = await $fetch('/api/catalogo/session').catch(() => null)
  if (session?.stage !== 'ready') return navigateTo('/catalogo/login')
  useState('admin-email').value = session.email
})
