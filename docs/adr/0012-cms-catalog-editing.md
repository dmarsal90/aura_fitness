# ADR 0012 — Edición del catálogo

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 3)

## Contexto
Edición concurrente y publicación segura.

## Decisión
Estados draft/published/archived; control optimista de versión con respuesta 409; archivar en lugar de borrar cuando haya movimientos o auditoría; invalidar caché de catálogo, sitemap y OG al publicar.

## Riesgos y revisión
El esquema actual no tiene versión, SEO, referencia ni moneda de producto: requiere migración aditiva.

## Implementación parcial (2026-11-30)
La versión es `updated_at`, actualizado por trigger. Los productos se archivan, no se borran. No se puede publicar un producto desde el panel hasta que se editen variantes. Pendiente: variantes, colecciones, atributos, subcategorías, SEO, duplicar, previsualización e invalidación de caché; la tienda aún no lee de la base.

## Actualización 2026-11-30
Ya se editan variantes, se publica (exige variante activa con precio) y la tienda lee de la base. Siguen pendientes: fotos, colecciones, atributos libres, subcategorías, SEO, duplicar, previsualización e invalidación de caché.
