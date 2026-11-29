# ADR 0002 — Nuxt y Cloudflare Workers

**Fecha:** 2026-11-28 · **Estado:** Accepted (build pendiente)

## Contexto
Nuxt/Vue/Nitro y Workers están especificados; docs Cloudflare guía Nuxt/Workers Assets.

## Problema
SSR y bindings sin APIs Node incompatibles.

## Alternativas consideradas
Node host; Workers; otro framework.

## Decisión
Nuxt/Nitro en Workers, `cloudflare_module`; prueba runtime local.

## Consecuencias positivas
SSR edge, binding R2 y stack aprobado.

## Consecuencias negativas y riesgos
CPU/subrequests limitan; DB driver edge aún no probado.

## Dependencias
TASK-002; versiones/compatibility date.

## Condición de revisión
Si build/DB edge falla, nuevo ADR sustituye.
