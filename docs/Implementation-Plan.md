# Implementation Plan

**Versión:** 0.1.1 · **Fecha:** 2026-12-01 · **Estado:** Fase 1 y CMS en curso, en local

## Estado
A 2026-12-01 la web pública y parte del CMS funcionan en local. El estado de cada tarea está en [Task-Tracker](governance/Task-Tracker.md). Nada remoto ni desplegado.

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
TASK-020 Auth/MFA/roles; TASK-021 CRUD/publish; TASK-022 UI media; TASK-023 banners/config/events/Resend. Debe refinase y aprobarse el diseño/alcance. El propietario aprobó el CMS por fases desde el 2026-11-30.

## Fase 2 — CMS (2026-11-30)
| Fase | Entrega | Tarea | Estado |
|---|---|---|---|
| 0 | Documentación, ADR y trazabilidad | TASK-028 | Review |
| 1 | Migraciones y lectura pública con pruebas | TASK-003, 004 | Review (`db reset` falla con Docker snap) |
| 2 | Auth, MFA, roles, auditoría y estructura del panel | TASK-020 | Review (falta recuperación de acceso) |
| 3 | Catálogo y tienda leyendo de la base | TASK-021 | In Progress: faltan colecciones, atributos, subcategorías |
| 4 | Inventario | TASK-024 | In Progress |
| 5 | Multimedia y R2 local | TASK-012, 013, 022 | In Progress: fotos locales, sin R2 ni biblioteca |
| 6 | Apariencia | TASK-025 | Planned |
| 7 | WhatsApp, actividad y dashboard | TASK-014, 015, 026 | In Progress: falta vista de actividad |
| 8 | Notificaciones y configuración | TASK-023 | Planned |
| 9 | Cierre: accesibilidad, seguridad, visual y workerd | TASK-027 | Planned |
