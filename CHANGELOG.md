# Registro de cambios

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 — foundation

## 2026-11-28 — Documentación Fase 0
- Leídos prompt v2 y paquete; preservados recursos extraídos.
- Añadidos requisitos, trazabilidad, plan, arquitectura, seguridad, infraestructura, pruebas, gobernanza y ADR.
- No se implementó aplicación ni se crearon o activaron servicios remotos.

## 2026-11-28 — TASK-001 Foundation
- Fase 1 autorizada por el propietario; se inicializaron scripts Nuxt, configuración TypeScript strict, ESLint, `.nvmrc`, `.gitignore` y política pnpm para permitir únicamente el script de instalación requerido por `esbuild`.
- Fijadas Nuxt 4.7.0, ESLint 10.16.0, `@nuxt/eslint` 1.16.0, TypeScript 5.9.3, Node 22.22.2 y pnpm 12.11.2; generado el lockfile.
- `pnpm install --frozen-lockfile --store-dir=.pnpm-store` completó correctamente; `pnpm peers check` no encontró peer dependencies pendientes. No se ejecutaron lint, typecheck ni build.
- Logo aportado copiado intacto a `public/brand/aura-logo.png`; la diferencia de tagline queda registrada en OQ-015.
- Sin UI de catálogo, migraciones remotas, servicios activados ni despliegue.
- PR #1 abierto bajo `dmarsal90`: https://github.com/dmarsal90/aura_fitness/pull/1. Commits y PR quedan asociados a la cuenta del propietario, sin coautoría.
- Auditoría de fuentes Cloudflare: se registró en OQ-016 la diferencia entre Workers Assets actual y la ruta de migración Nitro `cloudflare_module`; TASK-002 validará la ruta actual localmente.
