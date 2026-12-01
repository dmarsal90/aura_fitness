# Criterios de aceptación

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Producto
- Acceso social a home/categoría/ficha sin login, favoritos y selección locales.
- Búsqueda y filtros coherentes por misma variante con URL recuperable.
- Precios/stock refrescados desde DB antes de consulta; nada descuenta stock.
- WhatsApp real solo con configuración autorizada; mensaje editable y consentimiento de envío del visitante.
- Evento solo significa intento de contacto; sin PII/IP persistida.
- Retirada/no encontrado, error, loading, empty, agotado y combinación inválida comunicados.

## Técnica/seguridad
- Nuxt Workers build y preview locales reproducibles, PostgreSQL real en entorno de fase aprobado, R2 binding sin mock de producción.
- RLS/grants negativos pasan; secretos no aparecen en bundle.
- Derivados en perfiles, metadata privada removida, transparencia/color verificados, import backend revalidado.
- SEO SSR y noindex demo, WCAG AA evaluada, responsive/keyboard/reduced-motion comprobados.
- CI evidencia resultados; migración/backup restore comprobados.

## Release gate
Catálogo/medios con derechos, phone/currency/canonical/domain/legal aprobados; límites/costes verificados; el propietario autoriza despliegue expresamente. No equivale a autorización dada en Fase 0.

## Fase 2 — CMS (2026-11-30)
- Sin sesión AAL2 y rol válido no se lee ni modifica nada privado.
- Lo publicado desde el panel se ve en la tienda; los borradores no.
- Un ajuste de stock repetido o concurrente no descuenta dos veces ni deja stock negativo.
- El dashboard no muestra cifras sin fuente real.
- La tienda mantiene diseño, rutas y funcionamiento sin login.
