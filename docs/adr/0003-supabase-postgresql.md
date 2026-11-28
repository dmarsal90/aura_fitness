# ADR 0003 — Supabase PostgreSQL

**Fecha:** 2026-11-28 · **Estado:** Accepted (entorno pendiente)

## Contexto
Se requiere persistencia real y CMS futuro.

## Problema
Persistir catálogo limitando superficie pública.

## Alternativas consideradas
Fixtures producción; Postgres propio; Supabase.

## Decisión
Supabase Postgres con RLS/grants y adaptadores server-only.

## Consecuencias positivas
Modelo relacional y camino futuro Auth.

## Consecuencias negativas y riesgos
Free pausa inactivo y sin backup descargable; cuota/acceso edge.

## Dependencias
TASK-003/004, servicio autorizado.

## Condición de revisión
Si disponibilidad/coste no satisface.
