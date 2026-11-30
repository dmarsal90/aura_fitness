# Control de alcance

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 / documentación

Todo cambio vincula IDs, impacto de arquitectura/UX/seguridad/coste, criterios/pruebas, tareas y ADR. Conservar IDs e historial. Contradicción sin resolver bloquea implementación afectada y se registra como OQ.

**Fase 1:** catálogo público, consulta WA, lectura PostgreSQL, R2 Standard, importador local/derivados, evento anónimo, SEO, responsive/accesibilidad/pruebas.

**Excluido:** cuenta visitante, login/perfil, checkout/pagos/suscripción, reserva o descuento stock por contacto, CMS/Auth/MFA/CRUD, Resend, WhatsApp Business API, subida pública, multi-tenant/microservicios.

Solicitud -> rastrear requisitos -> analizar impactos -> resolver autorización -> actualizar documentos/matriz/tarea/acceptance -> ADR nuevo si sustituye una decisión. No borrar ADR.

## Fase 2 — CMS (2026-11-30)
El propietario incorpora el CMS al alcance (2026-11-30), por fases con aprobación. Deja de estar excluido: CMS, Auth/MFA de administradores, CRUD y Resend (sin activar envíos). Sigue excluido: cuentas de visitante, checkout, pagos, suscripciones, multi-tenant y WhatsApp Business API.
