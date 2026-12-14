// Only swaps a failed page load for a notice. Nothing is cached, so private pages
// and stock never linger on the device or go stale.
const OFFLINE = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sin conexión — AURA</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; text-align: center; padding: 16px; font-family: system-ui, sans-serif; background: #F7F1E8; color: #141312 }
  a { display: inline-block; min-height: 44px; line-height: 44px; color: #6B443D; font-weight: 600 }
  @media (prefers-color-scheme: dark) { body { background: #141312; color: #F7F1E8 } a { color: #D8BFA7 } }
</style>
<main>
  <h1>Sin conexión</h1>
  <p>Revisa tu conexión y vuelve a intentarlo.</p>
  <a href="">Reintentar</a>
</main>
</html>`

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return
  event.respondWith(fetch(event.request).catch(() =>
    new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
})
