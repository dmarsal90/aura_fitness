# ADR 0013 — Medios en el CMS

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 5)

## Contexto
El pipeline de fase 1 está documentado pero no construido.

## Decisión
Un solo pipeline según media/IMAGE-PIPELINE.md e image-presets.json: proceso en navegador, revalidación en servidor, staging privado y claves generadas en servidor. Si el plan gratuito no permite validar con seguridad, no se publica.

## Riesgos y revisión
Compatibilidad de códecs y límites de CPU sin comprobar.

## Implementación (2026-11-30)
Decidido por el propietario: las fotos se gestionan dentro del producto. Dos tamaños: la foto (`detail`, 1280 px, 2 MB como máximo) y una copia de 480 px (300 kB como máximo) para las tarjetas. El navegador las prepara (WebP al 90 %, y si pesa de más baja la calidad y luego el tamaño) y el servidor valida contenedor, dimensiones y metadatos, sin decodificar ni recodificar. Se guardan en el bucket R2 `MEDIA_BUCKET` (emulado en local) con el nombre `products/<sha256>.webp` y `-480` para la copia; `/images/**` las sirve y solo muestra las de productos publicados, salvo a la administradora. La copia queda registrada en `media_assets.thumb_key`; el presupuesto de almacenamiento de 9 GB no la cuenta. Pendiente: imágenes por variante, anclaje, alertas de cuota, limpieza de objetos huérfanos y caché en el borde para las fotos publicadas. Revisar la validación antes de permitir subidas a otros roles.
