# Preguntas abiertas y bloqueos

**Versión:** 0.1.1 · **Fecha:** 2026-11-29 · **Estado:** Fase 1 / seguimiento

| ID | Pregunta | Bloquea | Resolución |
|---|---|---|---|
| OQ-001 | teléfono internacional WhatsApp autorizado | CTA/lanzamiento | propietario confirma |
| OQ-002 | moneda, país, locale, impuestos y reglas de precio | precios/publicación | decisión comercial |
| OQ-003 | dominio y canonical | SEO/deploy | confirmar propiedad/coste |
| OQ-004 | catálogo real/SKU/stock/descuentos | publicación | datos autorizados |
| OQ-005 | fotos/cutouts y derechos de catálogo | publicación comercial | aportar assets y licencias |
| OQ-006 | licencia comercial web Arista Pro y archivos | marca/legal | confirmar licencia; Inter/Cormorant fuente autorizada |
| OQ-007 | jurisdicción, aviso legal/privacidad y contacto | lanzamiento | revisión correspondiente |
| OQ-008 | presupuesto máximo y tolerancia a pausa Supabase Free | arquitectura operativa | decidir coste vs disponibilidad |
| OQ-009 | Flujo de publicación Git | No bloquea F1 | Parcialmente resuelto 2026-11-29: PR #1, #2 y #3 están mergeados. El propietario pidió PRs incrementales bajo su usuario y autorizó mergear los pendientes que existían entonces; esa autorización no se interpreta como merge automático de PRs futuros. |
| OQ-010 | retención eventos, originales y huérfanos | privacidad/coste | aprobar periodo |
| OQ-011 | regla “pocas unidades” y descuentos | copy | criterio comercial verificable |
| OQ-012 | permitir consulta reposición para agotados | UX | decisión comercial |
| OQ-013 | quién recibe consultas/horario/contacto alterno | operación | política tienda |
| OQ-014 | dominio media/R2 y operador DNS/TLS | producción | aprobación técnica y de cuenta |

Sin respuesta puede prepararse código no publicable solo después de autorizar Fase 1; no activar servicios.
| OQ-015 | ¿El nuevo logo con transparencia y la línea “Fitness & sportswear” son la versión aprobada para publicación? | Aprobación final de identidad; el asset se usa provisionalmente en F1 | PNG aportado por el propietario; el descriptor textual del sistema sigue siendo FITNESSPORTWEAR |
| OQ-016 | La guía actual Nuxt/Workers usa Workers Assets/autoconfiguración; la guía de migración Vercel usa Nitro v2 `cloudflare_module` y compatibility date mínima. ¿Qué integración queda como soporte a largo plazo? | Selección/configuración de runtime TASK-002 | Se escogió provisionalmente `cloudflare_module` porque Nuxt 4.7.0 resuelve Nitro 2.14.0 en el lockfile local y esta ruta ofrece emulación de bindings; falta build/preview local para aceptar la decisión. Revisar si Cloudflare recomienda otra ruta al validar la combinación. |
| OQ-017 | Versión PostgreSQL de la instancia alojada y compatibilidad con el baseline local | TASK-003/TASK-019 | `supabase/config.toml` fija 15, valor predeterminado documentado por Supabase CLI; consultar `SHOW server_version` y alinear el entorno local antes de enlazar la instancia. No se ha creado ni enlazado una base remota. |
| OQ-018 | Taxonomía final de categorías y relación entre las categorías ilustradas y slugs del catálogo | TASK-007 | Las ilustraciones son una propuesta visual de la home. La relación final debe venir de categorías publicadas en PostgreSQL; no se debe fingir correspondencia usando el fixture demo. |

## Fase 2 — CMS (2026-11-30)
| ID | Pregunta | Bloquea | Resolución |
|---|---|---|---|
| OQ-019 | Quién es el primer administrador y cómo recupera el acceso si pierde el segundo factor | Fase 2 | pendiente |
| OQ-020 | Plazo de retención de auditoría y actividad | Fases 2 y 7 | pendiente |
| OQ-021 | Dominio remitente y destinatario de los avisos | Envíos reales (fase 8) | pendiente |
| OQ-022 | ¿Existe el paquete `design/CMS-DESIGN.md` y el prototipo citados? | No bloquea | Resuelta: se diseña desde la web y el boceto |
| OQ-023 | Descarga de las imágenes de Supabase local para Auth | Fase 2 | avisar tamaño antes |
