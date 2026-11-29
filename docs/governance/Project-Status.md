# Estado del proyecto

**Versión:** 0.1.1 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 autorizada — TASK-002/TASK-005 en curso

## Estado al 2026-11-28
- Fase actual: Fase 1 iniciada por autorización expresa del propietario el 2026-11-28. Versión docs 0.1.0; versión package 0.1.0.
- Objetivo actual: poner en marcha el runtime local y construir la primera superficie pública visible de AURA.
- Foundation creada: manifest, lockfile, configuración Nuxt/TypeScript strict/ESLint, `.nvmrc`, `.gitignore` y permiso de build limitado a `esbuild`.
- TASK-002: configuración inicial Nuxt/Nitro `cloudflare_module`, Wrangler con binding local `MEDIA_BUCKET` y dependencias visuales preparadas. El build sigue bloqueado por falta de `vue-tsc` en el entorno y fallo DNS al resolver `registry.npmjs.org`; preview Workers no validado.
- TASK-005: primera home editorial responsive con el logo aportado, tokens aprobados y selector de tema persistente. Sin revisión visual en navegador ni auditoría a11y; es trabajo en curso, no aceptado como completo.
- No existen todavía páginas de catálogo con datos, migraciones, integración Supabase/R2 operativa ni CI.
- Fuentes: prompt y ZIP leídos; copia `reference/aura-web/` creada.
- Diseño: tokens/mockups analizados; logo PNG transparente del propietario disponible en `public/brand/aura-logo.png`; fotos/cutouts de catálogo siguen pendientes.
- Stack: Nuxt 4.7.0, Vue 3.5.46, Nitro 2.14.0, `@nuxt/eslint` 1.16.0, ESLint 10.16.0, TypeScript 5.9.3, Node 22.22.2 y pnpm 12.11.2. `vue-tsc` 3.3.14 está identificado como dependencia necesaria, pero no se pudo instalar por DNS. Build y preview no completados; el servidor dev tampoco pudo abrir puerto en el entorno restringido.
- Decisión pendiente TASK-002: OQ-016 documenta dos rutas oficiales de Cloudflare para Nuxt; seguir la guía actual de Workers Assets y verificar build/preview local.
- Seguridad: requisitos documentados; implementación no evaluada.
- Evidencia: `git diff --check` sin errores. Se intentó `pnpm build` (bloqueado por `vue-tsc` ausente), `pnpm dev --host 127.0.0.1` y `--host 0.0.0.0 --port 3000` (ambos bloqueados al reservar puerto aleatorio). `pnpm peers check` de TASK-001 terminó sin peer issues. Sin suite de pruebas ejecutada.
- Git: PR #1 sigue abierto desde `codex/task-001-foundation` hacia `main`: https://github.com/dmarsal90/aura_fitness/pull/1. PR #2 está abierto en borrador desde `codex/task-002-workers-runtime` hacia la rama de TASK-001: https://github.com/dmarsal90/aura_fitness/pull/2 (head `80a2e226795dc9c35b515e662b7799ea5ac9f5e3`). Ambos se publicaron como `dmarsal90`, sin coautoría. La rama local activa es `codex/task-002-workers-runtime`; no se han mergeado.
- Servicios remotos: no creados/activados.

No se publica porcentaje: no hay denominador ponderado acordado. TASK-001: Done y PR #1 abierto, no mergeado. TASK-002 y TASK-005: In Progress; sin aceptación final. Siguiente paso: recuperar acceso al registro npm y capacidad de servidor local, instalar `vue-tsc`, validar build/preview y revisar visualmente la home.

Auditoría final: 148 requisitos, 23 tareas planificadas y 9 ADR documentados. Consulte Documentation-Audit para resultados y bloqueos.
