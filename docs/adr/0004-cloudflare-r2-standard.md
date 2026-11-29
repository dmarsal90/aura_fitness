# ADR 0004 — Cloudflare R2 Standard

**Fecha:** 2026-11-28 · **Estado:** Accepted (activación no autorizada)

## Contexto
Paquete prescribe R2 Standard y medios derivados.

## Problema
Servir binarios sin blobs en DB.

## Alternativas consideradas
Supabase Storage; R2; otro CDN.

## Decisión
R2 detrás de MediaStoragePort; Standard.

## Consecuencias positivas
Alineación con Workers y cuota gratuita.

## Consecuencias negativas y riesgos
A/B y GB-month excedentes facturables; separar privado/público.

## Dependencias
TASK-012/013, cuenta/dominio.

## Condición de revisión
Si costo/limites/medios requieren cambio.
