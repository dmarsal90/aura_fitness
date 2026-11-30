# ADR 0015 — Notificaciones

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 8)

## Contexto
Avisos por correo sin spam ni coste inesperado.

## Decisión
Outbox transaccional con estados pending/sent/failed, deduplicación, cooldown y reintentos; Resend por HTTP desde el servidor, sin SDK; adaptador simulado en pruebas. Sin cron ni envíos reales sin permiso.

## Riesgos y revisión
Aceptado por el proveedor no significa entregado.
