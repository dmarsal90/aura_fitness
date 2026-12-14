import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-28',
  modules: ['@nuxt/eslint', '@pinia/nuxt', 'motion-v/nuxt'],
  css: ['~/assets/css/main.css'],
  // Filled from NUXT_SUPABASE_URL and NUXT_SUPABASE_KEY; server side only.
  // public.siteUrl comes from NUXT_PUBLIC_SITE_URL, set once there is a domain.
  runtimeConfig: { supabaseUrl: '', supabaseKey: '', supabaseServiceKey: '', resendKey: '', mailFrom: '', public: { siteUrl: '' } },
  routeRules: {
    // The Content-Security-Policy is added per response in server/plugins/csp.ts.
    '/**': {
      headers: {
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Strict-Transport-Security': 'max-age=31536000',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
      },
    },
    // Client rendered, so a refreshed session cookie always reaches the browser.
    '/catalogo/login': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
    // The emailed link carries a one-use token in the address.
    '/catalogo/recuperar': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' } },
    '/catalogo/solicitar': { ssr: false, headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/catalogo/panel/**': { ssr: false, headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
    '/api/catalogo/**': { headers: { 'Cache-Control': 'private, no-store' } },
  },
  app: {
    head: {
      link: [
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/pwa/icon-192.png' },
        { rel: 'apple-touch-icon', href: '/pwa/apple-touch-icon.png' },
      ],
      // Runs before first paint, so a full page load never flashes the wrong theme.
      script: [{ innerHTML: `(function(){var t;try{t=localStorage.getItem('aura-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var m=document.createElement('meta');m.name='theme-color';m.content=t==='dark'?'#141312':'#F7F1E8';document.head.appendChild(m)})()` }],
    },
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
