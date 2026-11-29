# Límites de módulos

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

| Módulo | Responsabilidad | Dependencias permitidas |
|---|---|---|
| app/presentation | páginas, UI, accesibilidad | dominio público |
| catalog/domain | reglas de catálogo, filtros variante | puertos tipados |
| catalog/adapters | lectura Supabase y mapping DTO | Supabase server-only |
| inquiry/domain | validación intención y mensaje | settings/catalog ports |
| inquiry/adapters | Nitro event sink, rate limit | DB, bindings |
| media/domain | metadatos/perfiles/validación contratos | MediaStoragePort |
| media/import | herramienta local fuera runtime edge | codec/importer autorizado |
| infrastructure | configuración Nuxt/Workers/R2 | servicios externos |
| future admin | no implementado F1 | contratos CMS, auth fase 2 |

Importar un adaptador server-only desde client debe fallar en revisión/build. No mezclar lógica de precio/variante con componentes ni lógica de dominio con R2/SQL.