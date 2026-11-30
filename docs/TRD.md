# TRD — Requisitos técnicos

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 — foundation TASK-001

## Inspección
El checkout Git efectivo es esta carpeta, rama `main`, con un commit inicial. Solo contenía un README; no hay manifest, lockfile, código, migraciones ni CI. Los archivos fuente de Fase 0 se encuentran aquí y no hay app que probar.

## Arquitectura y stack
Monolito modular Nuxt/Vue 3/TypeScript estricto/Nitro sobre Workers Static Assets; Supabase PostgreSQL server-side, Cloudflare R2 Standard; Tailwind, shadcn-vue, Lucide, Motion cuando aporte valor, Pinia solo estado compartido necesario, Zod; pnpm, ESLint/formateador, Vitest, Playwright, GitHub Actions.

## Versiones y compatibilidad
Verificadas y fijadas en TASK-001 (consulta 2026-11-28): Node 22.22.2, pnpm 12.11.2, Nuxt 4.7.0, `@nuxt/eslint` 1.16.0, ESLint 10.16.0 y TypeScript 5.9.3. Lockfile resuelto; instalación reproducible congelada terminó con exit 0 y `pnpm peers check` sin hallazgos. Aún no se ejecutaron lint, typecheck o build.

Fuentes oficiales consultadas el 2026-11-28: [Nuxt releases](https://github.com/nuxt/nuxt/releases) identifica 4.7.0 y señala Nitro v3 como experimental. La [guía actual de Nuxt para Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/) usa Workers Assets y configuración automática; la [guía de migración desde Vercel](https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/nuxt/) describe otra ruta con Nitro v2, preset `cloudflare_module` y `compatibilityDate` >= 2025-07-17. Se registra la diferencia en OQ-016; TASK-002 seguirá la guía actual de Workers Assets y verificará build/preview local antes de fijar la configuración. No instalar Nitro v3 ni combinar ambas rutas sin evidencia. ESLint 10 requiere Node >=20.19 o >=22.13 según [requisitos oficiales](https://eslint.org/docs/latest/use/getting-started); la versión fijada de Node satisface ese mínimo.

La compatibilidad plataforma-framework no equivale a una compilación verificada del proyecto. Stack restante: Tailwind/shadcn-vue, Motion for Vue, Pinia, Lucide, Zod, Supabase client/driver, Wrangler, Vitest y Playwright quedan para TASK-002 y posteriores; se fijarán al instalar cada bloque y registrar su evidencia. No instalar Nitro v3 por su estado experimental.

## Módulos, render y datos
SSR para páginas indexables; cache con TTL/invalidation explícitos. Nunca servir stock/precio vencido como autoridad para CTA. Puertos CatalogRepository, StoreSettingsRepository, InquiryEventSink y MediaStoragePort; producción sin fallback fixture. Server revalida antes de intent. localStorage solo tema/favoritos/selección validados y sin PII.

## Validación/errores/seguridad
Zod en frontera, límites de query/page/body, errores estables sin stack. Estados 404/retirado/red/vacío/config ausente/agotado separados. RLS/grants, server-only secrets, CSP/headers, rate limit e idempotencia. Detalle en security docs.

## Imagen, rendimiento, SEO y accesibilidad
Preprocesar fuera request Worker, R2 y pipelines según infra. Metas móviles LCP <=2.5 s, CLS <=0.1, INP <=200 ms medidas no garantizadas. WCAG 2.2 AA objetivo. SSR title/description/canonical/OG, sitemap/robots, demo noindex y Product JSON-LD solo datos reales.

## Observabilidad, CI, deploy, coste/escalabilidad
Errores categorizados sin PII; métricas agregadas. CI lint/typecheck/unit/build/e2e local. Wrangler/workerd preview previo a cualquier autorización de despliegue. Workers Free, Supabase Free y R2 tienen cuotas/pausa/cargos potenciales; vigilar uso. Cost-Control cita fuentes/fecha. Escala del monolito y Postgres depende de medidas reales, no de supuestos.

## Fase 2 — CMS (2026-11-30)
Misma aplicación Nuxt y mismo despliegue; layout `admin` separado y rutas bajo `/admin`. Datos por Nitro hacia Supabase PostgreSQL con la identidad del usuario. Previstas, cada una en su fase y verificando versión y licencia antes: cliente y CLI de Supabase, shadcn-vue, ECharts modular y lazy (solo cliente si falla en SSR, con tabla alternativa), Vitest y Playwright. Fase 1 no añade dependencias.
