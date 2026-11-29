# Instrucciones operativas AURA

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 autorizada — TASK-001 completada

## Inicio de sesión
1. Leer este archivo, `docs/README.md`, `docs/governance/Project-Status.md`, `Session-Handoff.md`, `Task-Tracker.md`.
2. Revisar la matriz, ADR relacionados, `git status`, cambios existentes y repositorio real.
3. Elegir tarea autorizada `Ready`; comprobar dependencias y acceptance. Si falta autorización o decisión bloqueante, detener esa tarea y registrarlo.

## Reglas
La documentación es fuente de verdad. No improvisar requisitos, cambiar alcance/stack/tokens sin autorización y actualización trazada, eliminar IDs, sobrescribir cambios ajenos, exponer secretos ni introducir dependencias innecesarias. Catálogo público sin operaciones admin. No convertir consulta de WhatsApp en venta, envío confirmado, reserva o decremento de stock. Fase 0 solo autorizó documentación; Fase 1 está autorizada desde 2026-11-28 según `Project-Status.md` y `Task-Tracker.md`. Esta autorización no incluye migraciones remotas, servicios billables, DNS, deploy ni CMS. Una prueba es real únicamente con evidencia reproducible.

## Cierre
Actualizar Project-Status, Task-Tracker, Session-Handoff, matriz, ADR/decisiones, resultados de pruebas y CHANGELOG cuando corresponda. Registrar archivos, bloqueos, errores, incompleto y siguiente tarea. No declarar Done sin criterios/evidencia.

El prompt raíz es `AURA_PROMPT_CODEX_WEB_v2.md`; paquete preservado en `reference/aura-web/`. Si fuentes difieren, prevalencia en Assumptions-and-Constraints; contradicción no resuelta bloquea implementación afectada.
