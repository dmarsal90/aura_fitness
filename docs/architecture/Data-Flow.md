# Flujos de datos

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Lectura catálogo
Solicitud -> SSR route -> Zod normaliza filtros -> CatalogRepository consulta publicaciones y variante coincidente -> mapper excluye datos internos -> SSR/JSON DTO -> navegador. `Cache-Control` solo con política explícita; no cachear eventos ni respuestas de validación de stock como autoritativas por tiempo indefinido.

## Favoritos/cesta
Local storage contiene IDs/variant IDs/cantidad y versión, nunca autoridad de precio/stock ni PII. UI valida esquema, llama a API real para revalidar al recuperar y al preparar WhatsApp. Cambios concurrentes de catálogo se muestran; eliminar/discontinuar no se interpreta como stock cero definitivo.

## Media
Import local valida/decodifica y produce perfiles, reserva bytes, calcula hash, carga a staging R2, valida independientemente, escribe referencia DB en estado validado/publicable; compensación/limpieza si una parte falla. Solo publicar al cumplirse aprobación. Derivados se leen con clave inmutable/versionada. No procesar imagen pesada en Worker.

## Evento y WhatsApp
La telemetría es best-effort y separada de `wa.me`. Evento registra click/intención, timestamp de servidor y referencias mínimas. No confirma conversación ni venta.