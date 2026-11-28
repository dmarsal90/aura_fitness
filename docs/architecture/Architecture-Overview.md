# Visión de arquitectura

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Vista lógica
```mermaid
flowchart LR
 Browser[Visitante / navegador] --> Nuxt[Nuxt SSR + Nitro en Workers]
 Nuxt --> Domain[Dominio: catálogo / selección / consulta]
 Domain --> Repo[Puertos de repositorio]
 Repo --> PG[(Supabase PostgreSQL)]
 Domain --> Media[MediaStoragePort]
 Media --> R2[(R2 Standard)]
 Browser --> Local[localStorage: tema, favoritos, selección]
 Browser --> WA[wa.me; envío manual del visitante]
 Admin[Futuro CMS autenticado] -. futuro, Fase 2 .-> Domain
```
Monolito modular, un artefacto Nuxt/Nitro y adaptadores server-side. PostgreSQL es fuente de verdad de productos/precios/stock/configuración. R2 guarda binarios optimizados; PostgreSQL referencias y metadatos. Navegador no tiene permiso administrativo. No microservicios ni pagos.

## Límites
SSR lee únicamente registros publicados. Escribir intención es el único flujo público server mutation y no cambia catálogo/stock. Media pública sirve derivados aprobados; staging y originales son privados. Dominio/DNS y proveedor son dependencias externas. CMS no forma parte de la entrega F1.