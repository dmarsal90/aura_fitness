# Desarrollo local

**Versión:** 0.1.1 · **Fecha:** 2026-11-28 · **Estado:** TASK-002/TASK-005 en curso

## Requisitos fijados
Node 22.22.2 (`.nvmrc`) y pnpm 12.11.2 (`packageManager` en `package.json`). Instalación reproducible: `pnpm install --frozen-lockfile`. Scripts: `pnpm dev --host 127.0.0.1`, `pnpm build`, `pnpm preview`, `pnpm typecheck` y `pnpm lint`. `preview` genera build Nuxt y abre Wrangler local con workerd; no despliega. Nuxt genera tipos mediante `postinstall`. La home inicial está en progreso; build bloqueado actualmente porque falta instalar `vue-tsc` y el acceso a npm falla por DNS. El servidor local no logró reservar puerto dentro del entorno restringido. No afirmar que un comando funciona hasta revalidarlo aquí. Supabase CLI/Docker permanecen pendientes.

## Flujo objetivo reproducible
1. Clonar repo y revisar AGENTS/status/handoff.
2. Instalar exactamente desde lockfile (`pnpm install --frozen-lockfile`).
3. Copiar `.env.example` a env local sin usar datos reales ni commitear secretos.
4. Iniciar Supabase local, aplicar migraciones locales y seed demo claramente ficticio.
5. Ejecutar Nuxt con emulación Workers/bindings y R2 local de Wrangler.
6. lint/typecheck/unit/integration; `pnpm exec playwright test` solo con infra local; build y preview local Workers.
7. Verificar logs y eliminar datos demo de contexto comercial.

Los comandos exactos deben actualizarse luego de probar; no fingir que están disponibles actualmente.
