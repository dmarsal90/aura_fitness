# ADR 0007 — Catálogo público sin autenticación

**Fecha:** 2026-11-28 · **Estado:** Accepted

## Contexto
Sin cuentas de visitante fase 1.

## Problema
Acceso desde redes sin credenciales.

## Alternativas consideradas
Visitor auth; catálogo público read-only.

## Decisión
Lectura pública de publicados; no API admin.

## Consecuencias positivas
Menos PII/fricción.

## Consecuencias negativas y riesgos
RLS y rate limit siguen necesarios.

## Dependencias
RLS/rutas.

## Condición de revisión
Nuevo requisito autorizado que modifique amenaza.
