# ADR 0009 — Contrato CMS futuro

**Fecha:** 2026-11-28 · **Estado:** Accepted boundary; design pending

## Contexto
Fase 1 persiste datos; CMS posterior sin UI.

## Problema
Evitar rehacer catálogo/media.

## Alternativas consideradas
CRUD público; contratos/ports.

## Decisión
DTO/ports versionados, Auth/MFA/CRUD Fase 2.

## Consecuencias positivas
Reutilización de modelo y pipeline.

## Consecuencias negativas y riesgos
Modelo puede evolucionar; permisos admin no definidos.

## Dependencias
TASK-020+, diseño aprobado.

## Condición de revisión
Requisitos admin revisados.
