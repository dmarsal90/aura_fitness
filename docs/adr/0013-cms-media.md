# ADR 0013 — Medios en el CMS

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 5)

## Contexto
El pipeline de fase 1 está documentado pero no construido.

## Decisión
Un solo pipeline según media/IMAGE-PIPELINE.md e image-presets.json: proceso en navegador, revalidación en servidor, staging privado y claves generadas en servidor. Si el plan gratuito no permite validar con seguridad, no se publica.

## Riesgos y revisión
Compatibilidad de códecs y límites de CPU sin comprobar.

## Implementación (2026-11-30)
Decidido por el propietario: las fotos se gestionan dentro del producto. Un solo tamaño (`detail`, 1280 px); el servidor valida contenedor, dimensiones y metadatos, sin decodificar ni recodificar. Por decisión del propietario, de momento las fotos se guardan en `public/images/products/` y no en R2, hasta definir el almacenamiento. Solo funciona con `nuxt dev`; las fotos de borradores son accesibles a quien tenga la dirección. Pendiente: tamaños `card`/`thumbnail`, imágenes por variante, anclaje, alertas de cuota y limpieza de objetos huérfanos. Revisar la validación antes de publicar en remoto o permitir subidas a otros roles.
