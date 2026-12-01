import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-28',
  modules: ['@nuxt/eslint', '@pinia/nuxt', 'motion-v/nuxt'],
  css: ['~/assets/css/main.css'],
  // Filled from NUXT_SUPABASE_URL and NUXT_SUPABASE_KEY; server side only.
  runtimeConfig: { supabaseUrl: '', supabaseKey: '' },
  routeRules: {
    // Client rendered, so a refreshed session cookie always reaches the browser.
    '/catalogo/login': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex, nofollow' } },
    // The emailed link carries a one-use token in the address.
    '/catalogo/recuperar': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex, nofollow' } },
    '/catalogo/panel/**': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex, nofollow' } },
    '/api/catalogo/**': { headers: { 'Cache-Control': 'private, no-store' } },
  },
  app: {
    // Runs before first paint, so a full page load never flashes the wrong theme.
    head: { script: [{ innerHTML: `(function(){var t;try{t=localStorage.getItem('aura-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()` }] },
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
})
