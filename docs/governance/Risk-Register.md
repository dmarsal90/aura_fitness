# Registro de riesgos

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 / documentación

| ID | Riesgo | Impacto / evidencia | Mitigación / señal | Estado |
|---|---|---|---|---|
| RSK-001 | faltan teléfono, moneda y catálogo real | alto / confirmado | bloquear publicación, obtener aprobación | pendiente |
| RSK-002 | logo baja resolución / Arista sin licencia | marca / confirmado | pedir master/licencia, fallback temporal | pendiente |
| RSK-003 | cuota/pausa Supabase Free | disponibilidad / documentado | vigilar actividad, restore y coste | abierto |
| RSK-004 | exceso R2 A/B pese a 9GB límite | coste / posible | medir cuota global, operaciones y objetos | control propuesto |
| RSK-005 | compatibilidad DB client edge | bloqueante / no probada | spike Nuxt Worker/Supabase | TASK-002 |
| RSK-006 | SSR stock/cache obsoleto | comercial / posible | revalidar previo a WhatsApp, TTL explícito | planificado |
| RSK-007 | archivo malicioso/decompression bomb | seguridad / posible | límites y reencode aislado | TASK-013 |
| RSK-008 | clic interpretado como venta/PII | privacidad / posible | evento intent sin PII/IP, retención | planificado |
| RSK-009 | cuotas generan cargos | financiero / posible | no activar sin permiso, alertas | abierto |
| RSK-010 | Diferencia entre contenedor de inputs y raíz del repo | trazabilidad / mitigado | raíz efectiva `aura_fitness/`, main con commit inicial; los documentos se instalaron ahí | mitigado; verificar `git status` desde raíz repo |
| RSK-011 | mockups muestran ejemplos no aprobados | alcance / confirmado | prompt/tokens prevalecen | mitigado |
| RSK-012 | jurisdicción/legal desconocidos | privacidad / sin evaluar | definir mercado y aviso antes launch | pregunta |

## Fase 2 — CMS (2026-11-30)
| ID | Riesgo | Impacto | Mitigación | Estado |
|---|---|---|---|---|
| RSK-013 | Alcance del CMS muy grande | entregas sin cerrar | fases pequeñas con verificación | abierto |
| RSK-014 | Políticas probadas en PostgreSQL simple, no en Supabase | permisos distintos en el entorno real | repetir `rls.sql` al conectar el proyecto remoto | verificado en local (2026-11-30); falta remoto |
| RSK-015 | Repositorio público con boceto y especificación del panel | expone el diseño interno, no secretos | confirmar con el propietario antes de publicar | abierto |
