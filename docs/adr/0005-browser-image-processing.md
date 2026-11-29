# ADR 0005 — Pipeline de imagen y límites de cómputo

**Fecha:** 2026-11-28 · **Estado:** Proposed

## Contexto
Pipeline común exigido; UI CMS después; Workers Free CPU bajo.

## Problema
Procesar seguro en móvil y runtime edge.

## Alternativas consideradas
Todo Worker; browser WASM; import local; servicio pago.

## Decisión
Módulo compartido; browser worker/WASM con fallback y procesador local seguro; revalidación backend.

## Consecuencias positivas
Evita cargar cómputo al Worker y habilita reutilización.

## Consecuencias negativas y riesgos
Compatibilidad/memoria móvil y librerías sin verificar.

## Dependencias
TASK-013 y pruebas/licencias.

## Condición de revisión
Si pruebas muestran riesgo o API no disponible.
