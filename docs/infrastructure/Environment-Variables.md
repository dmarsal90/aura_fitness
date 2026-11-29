# Variables de entorno

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

No existe config actual; tabla es contrato futuro. Nunca registrar valores.

| Nombre propuesto | Uso | Público | Requerido |
|---|---|---|---|
| `SUPABASE_URL` | endpoint proyecto | no public runtime; server config only | sí producción |
| `SUPABASE_ANON_KEY` | acceso público sujeto RLS | puede exponerse solo si justificado; preferir server adapter | depende de arquitectura |
| `SUPABASE_SERVICE_ROLE_KEY` | privilegiado server-only, evitar si posible | nunca | solo caso revisado |
| `WHATSAPP_PHONE` | teléfono internacional digits | solo valor comercial publicado | sí para CTA activo |
| `CANONICAL_ORIGIN` | origin público | sí (no secreto) | publicación |
| `CURRENCY` / `LOCALE` | moneda/format locale | sí | publicación |
| R2 binding | acceso objeto | no credencial en navegador | solo integración |
| `MEDIA_PUBLIC_ORIGIN` | URLs públicas de derivados | sí | media real |

Workers binding y secretos Wrangler no se duplican en `.env` público. `.env.example` solo nombres/documentación, nunca credenciales.