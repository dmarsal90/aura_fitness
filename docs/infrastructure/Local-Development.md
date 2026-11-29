# Desarrollo local

**Versión:** 0.1.2 · **Fecha:** 2026-11-28 · **Estado:** TASK-002/TASK-003/TASK-005 en curso

## Requisitos fijados
Node 22.22.2 (`.nvmrc`) y pnpm 12.11.2 (`packageManager` en `package.json`). Ejecutar comandos desde el directorio que contiene el `package.json` Nuxt. En el workspace actual es `~/Proyectos/aura_fitness/aura_fitness`; la carpeta exterior `~/Proyectos/aura_fitness` tiene otro `package.json` ajeno al checkout que solo declara `test`.

Instalación reproducible: `pnpm install --frozen-lockfile`. Scripts: `pnpm run dev`, `pnpm build`, `pnpm preview`, `pnpm typecheck` y `pnpm lint`. `preview` genera build Nuxt y abre Wrangler local con workerd; no despliega. Nuxt genera tipos mediante `postinstall`. La home inicial está en progreso; el build necesita `vue-tsc`, y el servidor local aún no se verificó en la ruta correcta.

TASK-003 añadió `supabase/config.toml` y una migración/seed local. Con Supabase CLI y Docker instalados, el flujo previsto es `supabase start`, `supabase db reset` y `supabase status`, siempre local y desde el directorio del checkout. No ejecutar `--linked`, `--remote`, `db push` ni enlazar un proyecto hosted en esta fase. La migración no se ha ejecutado. CLI/Docker permanecen pendientes de instalación/verificación.

## Flujo objetivo reproducible
1. Clonar repo y revisar AGENTS/status/handoff.
2. Instalar exactamente desde lockfile (`pnpm install --frozen-lockfile`).
3. Copiar `.env.example` a env local sin usar datos reales ni commitear secretos.
4. Iniciar Supabase local, aplicar migraciones locales y seed demo claramente ficticio.
5. Ejecutar Nuxt con emulación Workers/bindings y R2 local de Wrangler.
6. lint/typecheck/unit/integration; `pnpm exec playwright test` solo con infra local; build y preview local Workers.
7. Verificar logs y eliminar datos demo de contexto comercial.

Los comandos exactos deben actualizarse luego de probar; no fingir que están disponibles actualmente.
