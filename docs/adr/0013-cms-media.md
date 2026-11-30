# ADR 0013 — Medios en el CMS

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 5)

## Contexto
El pipeline de fase 1 está documentado pero no construido.

## Decisión
Un solo pipeline según media/IMAGE-PIPELINE.md e image-presets.json: proceso en navegador, revalidación en servidor, staging privado y claves generadas en servidor. Si el plan gratuito no permite validar con seguridad, no se publica.

## Riesgos y revisión
Compatibilidad de códecs y límites de CPU sin comprobar.
