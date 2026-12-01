# Contrato de integración CMS futuro

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Contratos estables a preparar
El CMS será consumidor de servicios de dominio/repo compartidos, nunca acceso directo desde navegador público. Entidades: producto/categoría/colección/atributo/valor/variante/inventario/precio/descuento/media/banner/config tienda/WhatsApp/eventos/notificación/administrador/auditoría. Datos versionados con IDs estables y estado draft/published/archived.

## Publicación y media
Pipeline: draft -> validado -> listo -> published; controlar referencias, dimensiones y claves. Unpublish quita consultas públicas e invalida cache; cache/CDN no garantiza revocación instantánea. Acciones con transacción DB y compensación R2. Import local F1 es herramienta autorizada, no endpoint anónimo.

## Seguridad futura
Supabase Auth, MFA, roles mínimos, autorización por acción, auditoría inmutable razonable, sesiones seguras, revocación y protección CSRF. Resend solo con aprobación y límites configurados. Diseño de UI CMS queda sin aprobar y separado de patrones Shopify/Linear.

## No prometer compatibilidad no probada
Contrato TypeScript/Zod debe versionarse; cambios aditivos preferidos; ruptura requiere migración coordinada y ADR. No se han creado endpoints/admin ni Auth.

## Fase 2 — CMS (2026-11-30)
Autorizado el CMS por fases. Sustituye «sin aprobar y separado de patrones Shopify/Linear»: el diseño aprobado está en [CMS-DESIGN.md](../CMS-DESIGN.md). Se mantiene: el navegador público no accede a datos de administración y los contratos son compartidos y versionados.
