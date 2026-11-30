# ADR 0014 — Inventario

**Fecha:** 2026-11-30 · **Estado:** Proposed (fase 4)

## Contexto
stock_movements no registra actor ni idempotencia y se puede modificar.

## Decisión
Movimientos inmutables aplicados por una función transaccional con bloqueo de la variante, motivo obligatorio, actor y clave idempotente. El stock nunca es negativo. WhatsApp no descuenta.

## Riesgos y revisión
Requiere migración y pruebas de concurrencia.

## Implementación parcial (2026-11-30)
`save_variant` y `adjust_stock` (migración `20261130000400`): bloqueo de fila, motivo, actor, clave idempotente y stock no negativo; los administradores solo pueden leer los movimientos. Pendiente: pantalla de inventario e historial, y prueba de concurrencia real.
