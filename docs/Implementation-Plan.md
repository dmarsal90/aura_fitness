# Implementation Plan

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 autorizada; TASK-001 Done

## Estado
Fase 0 fue documental. El propietario autorizó Fase 1 el 2026-11-28. Backlog detallado en [Task-Tracker](governance/Task-Tracker.md), 23 tareas: TASK-001 Done con evidencia; 22 Planned. Cada tarea tiene requisito, dependencia, aceptación y evidencia.

## Secuencia F1
- Foundation/runtime TASK-001–002: Git/lockfile/versiones y build Workers.
- Persistencia TASK-003–004: migraciones, RLS y repositorios.
- Design/catalog TASK-005–008: shell/temas, home, search/filtros, ficha/cards.
- Dominio de consulta TASK-009–011: variants, favoritos, cesta revalidada.
- Medios TASK-012–013: R2/port e importador.
- Comercio TASK-014–015: mensaje WA y evento intent anónimo.
- Calidad/publicación TASK-016–019: SEO, tests, seguridad/perf, readiness.
Dependencias explícitas en tracker; no marcar Done sin evidencia real.

## F2 CMS
TASK-020 Auth/MFA/roles; TASK-021 CRUD/publish; TASK-022 UI media; TASK-023 banners/config/events/Resend. Debe refinase y aprobarse el diseño/alcance. No arrancar automáticamente.

## Fase 2 — CMS (2026-11-30)
| Fase | Entrega | Tarea | Estado |
|---|---|---|---|
| 0 | Documentación, ADR y trazabilidad | TASK-028 | Review |
| 1 | Migraciones y lectura pública con pruebas | TASK-003, 004 | Review (parcial: sin Supabase local) |
| 2 | Auth, MFA, roles, auditoría y estructura del panel | TASK-020 | Requiere aprobación |
| 3 | Catálogo y tienda leyendo de la base | TASK-021 | Planned |
| 4 | Inventario | TASK-024 | Planned |
| 5 | Multimedia y R2 local | TASK-012, 013, 022 | Planned |
| 6 | Apariencia | TASK-025 | Planned |
| 7 | WhatsApp, actividad y dashboard | TASK-014, 015, 026 | Planned |
| 8 | Notificaciones y configuración | TASK-023 | Planned |
| 9 | Cierre: accesibilidad, seguridad, visual y workerd | TASK-027 | Planned |
