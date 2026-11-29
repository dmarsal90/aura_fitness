<script setup lang="ts">
type ThemePreference = 'system' | 'light' | 'dark'

const preference = ref<ThemePreference>('system')
const resolvedTheme = ref<'light' | 'dark'>('light')
const menuOpen = ref(false)
const themeMenuOpen = ref(false)

useSeoMeta({
  title: 'AURA Fitnessportwear — Muévete con intención',
  description: 'Ropa deportiva y esenciales para acompañarte en cada movimiento. Descubre próximamente la nueva selección de AURA.',
  robots: 'noindex, nofollow',
})

function applyTheme(theme: ThemePreference) {
  preference.value = theme
  if (import.meta.client) {
    localStorage.setItem('aura-theme', theme)
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    resolvedTheme.value = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme
    document.documentElement.dataset.theme = resolvedTheme.value
  }
  themeMenuOpen.value = false
}

onMounted(() => {
  const saved = localStorage.getItem('aura-theme')
  const validPreference: ThemePreference = saved === 'light' || saved === 'dark' ? saved : 'system'
  preference.value = validPreference
  applyTheme(validPreference)

  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
  systemTheme.addEventListener('change', () => {
    if (preference.value === 'system') applyTheme('system')
  })
})

const themeLabel = computed(() => ({ system: 'Sistema', light: 'Claro', dark: 'Oscuro' })[preference.value])
</script>

<template>
  <main class="site-shell">
    <a class="skip-link" href="#contenido">Saltar al contenido</a>

    <header class="site-header">
      <a class="wordmark" href="#inicio" aria-label="AURA Fitnessportwear, inicio">
        <span class="wordmark-name">AURA</span>
        <span class="wordmark-caption">FITNESSPORTWEAR</span>
      </a>

      <nav class="desktop-nav" aria-label="Navegación principal">
        <a class="nav-link nav-link-active" href="#inicio" aria-current="page">Inicio</a>
        <a class="nav-link" href="#catalogo">Catálogo</a>
        <a class="nav-link" href="#colecciones">Colecciones</a>
      </nav>

      <div class="header-actions">
        <a class="icon-action search-action" href="#catalogo" aria-label="Ir al catálogo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
        </a>
        <div class="theme-control">
          <button class="theme-button" type="button" :aria-expanded="themeMenuOpen" aria-haspopup="true" @click="themeMenuOpen = !themeMenuOpen">
            <svg v-if="resolvedTheme === 'light'" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.8"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z"/></svg>
            <span class="theme-label">{{ themeLabel }}</span>
          </button>
          <div v-if="themeMenuOpen" class="theme-menu" role="menu" aria-label="Elegir apariencia">
            <button v-for="theme in (['system', 'light', 'dark'] as const)" :key="theme" type="button" role="menuitemradio" :aria-checked="preference === theme" @click="applyTheme(theme)">
              {{ { system: 'Sistema', light: 'Claro', dark: 'Oscuro' }[theme] }}
              <span v-if="preference === theme" aria-hidden="true">✓</span>
            </button>
          </div>
        </div>
        <button class="mobile-menu-button" type="button" :aria-expanded="menuOpen" aria-label="Abrir menú" @click="menuOpen = !menuOpen">
          <span></span><span></span>
        </button>
      </div>
    </header>

    <nav v-if="menuOpen" class="mobile-nav" aria-label="Navegación móvil">
      <a href="#inicio" @click="menuOpen = false">Inicio</a>
      <a href="#catalogo" @click="menuOpen = false">Catálogo</a>
      <a href="#colecciones" @click="menuOpen = false">Colecciones</a>
      <button type="button" @click="applyTheme(preference === 'dark' ? 'light' : 'dark')">Cambiar tema · {{ themeLabel }}</button>
    </nav>

    <div id="contenido">
      <section id="inicio" class="hero-section" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> ROPA DEPORTIVA · AURA</p>
          <h1 id="hero-title">Muévete<br>con <em>intención.</em></h1>
          <p class="hero-description">Prendas para acompañarte en cada movimiento. Descubre próximamente la nueva selección de AURA.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#catalogo">Explorar catálogo <span aria-hidden="true">↗</span></a>
            <a class="text-link" href="#nosotros">Conoce AURA <span aria-hidden="true">→</span></a>
          </div>
          <div class="hero-note"><span class="note-mark" aria-hidden="true">✳</span><span>Diseñada para acompañar<br>tu ritmo, todos los días.</span></div>
        </div>

        <div class="hero-art" aria-label="Identidad visual de AURA Fitnessportwear">
          <div class="art-orbit art-orbit-one"></div>
          <div class="art-orbit art-orbit-two"></div>
          <span class="art-index">EST. AURA</span>
          <img src="/brand/aura-logo.png" alt="AURA Fitnessportwear" width="719" height="1483" fetchpriority="high">
          <span class="art-caption">PRESENCIA EN MOVIMIENTO</span>
          <span class="art-number">01 <i>/</i> 03</span>
        </div>
      </section>

      <section id="colecciones" class="intro-strip" aria-label="Principios de AURA">
        <p><span>01</span> Movimiento consciente</p>
        <span class="strip-divider" aria-hidden="true"></span>
        <p><span>02</span> Esenciales versátiles</p>
        <span class="strip-divider" aria-hidden="true"></span>
        <p><span>03</span> Hecho para tu ritmo</p>
      </section>

      <section id="catalogo" class="catalog-section" aria-labelledby="catalog-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span> PRÓXIMAMENTE</p>
            <h2 id="catalog-title">El catálogo está<br><em>tomando forma.</em></h2>
          </div>
          <p class="section-description">Estamos preparando las piezas y detalles para que encuentres lo que va contigo.</p>
        </div>
        <div class="catalog-empty" role="status">
          <div class="empty-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
          <div>
            <p class="empty-title">Muy pronto, aquí.</p>
            <p class="empty-copy">Las nuevas colecciones de AURA se están preparando.</p>
          </div>
          <a class="text-link" href="#inicio">Volver al inicio <span aria-hidden="true">↑</span></a>
        </div>
      </section>

      <section id="nosotros" class="closing-note">
        <div class="closing-star" aria-hidden="true">✳</div>
        <p>Tu espacio.<br><em>Tu movimiento.</em></p>
        <span>AURA FITNESSPORTWEAR</span>
      </section>
    </div>

    <footer class="site-footer">
      <a class="footer-brand" href="#inicio">AURA<span>FITNESSPORTWEAR</span></a>
      <p>Una marca en movimiento.</p>
      <span>© {{ new Date().getFullYear() }} AURA</span>
    </footer>
  </main>
</template>
