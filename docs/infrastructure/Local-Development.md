# Desarrollo local

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** TASK-001 completada; scaffold app pendiente

## Requisitos fijados
Node 22.22.2 (`.nvmrc`) y pnpm 12.11.2 (`packageManager` en `package.json`). Instalación reproducible: `pnpm install --frozen-lockfile`. El paquete incluye scripts Nuxt `dev`, `build`, `preview`, `typecheck` y `lint`; Nuxt genera tipos mediante `postinstall`. Estos scripts aún no se han ejecutado. Supabase CLI/Docker y Wrangler/workerd se añadirán y fijarán en las tareas de infraestructura correspondientes.

## Flujo objetivo reproducible
1. Clonar repo y revisar AGENTS/status/handoff.
2. Instalar exactamente desde lockfile (`pnpm install --frozen-lockfile`).
3. Copiar `.env.example` a env local sin usar datos reales ni commitear secretos.
4. Iniciar Supabase local, aplicar migraciones locales y seed demo claramente ficticio.
5. Ejecutar Nuxt con emulación Workers/bindings y R2 local de Wrangler.
6. lint/typecheck/unit/integration; `pnpm exec playwright test` solo con infra local; build y preview local Workers.
7. Verificar logs y eliminar datos demo de contexto comercial.

Los comandos exactos deben actualizarse luego de probar; no fingir que están disponibles actualmente.
