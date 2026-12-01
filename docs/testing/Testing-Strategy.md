# Estrategia de pruebas

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

Suites previstas; ninguna se ejecutó porque todavía no existe aplicación.

- Unit: dinero, variantes, filtro misma variante, cantidad/stock, serialización, theme, mensaje wa.me.
- Componentes: etiquetas, teclado, filtros, galerías, estados empty/error/loading y focus.
- Integración: SSR, Supabase local, migración limpia, RLS anon denegado, repositorios, intent idempotencia y R2 emulado.
- Contrato: Zod requests/DTO, mapping DB a DTO sin campos privados.
- E2E Playwright: navegación sin cuenta, filtros, variant invalid/agotado, local persistence, revalidación y WA interceptado sin enviar mensajes.
- Responsive/visual: light/dark, 320/390/tablet/desktop, no overflow, cutout layering; screenshots reales del build futuro.
- Accesibilidad: teclado, lector/labels, contraste medido, reduced motion, focus trap y touch target.
- Seguridad: XSS/SQL/IDOR/BOLA/CSRF/CORS/archivo, límites, permisos, secretos.
- Rendimiento: build Workers y LCP/CLS/INP medidos bajo ambiente documentado.
- Data integrity: índices/unicidad/FKs/stock, migración, concurrencia, dedupe media y consistencia R2/DB.
- CI: lint/typecheck/unit/build; E2E con servicios locales. No tests simulados como evidencia.

## Fase 2 — CMS (2026-11-30)
Unitarias de validaciones, variantes, dinero, permisos, medios, notificaciones y contenido (Vitest cuando se incorpore); integración PostgreSQL/RLS y concurrencia; E2E Playwright; visual 320/390/768/1440 en ambos temas. Hoy: `pnpm test` (selección de variantes) y `pnpm test:db`.
