export default defineNuxtPlugin(() => {
  // Not in development: the worker would sit between the browser and hot reload.
  if (import.meta.dev || !('serviceWorker' in navigator)) return
  // Without the worker the site still works, so a refused registration is not an error.
  navigator.serviceWorker.register('/sw.js').catch(() => {})
})
