# Guía de despliegue — pendiente, no ejecutada

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Requisitos previos
Autorización expresa, versiones/build Workers verificados, staging tests, proyecto Supabase y R2 autorizados, teléfono/moneda/dominio/fotos/licencias/privacidad reales, límites de coste y responsables aprobados. No realizar deployment ni cambios DNS en Fase 0.

## Correo de recuperación (pendiente)
En el proyecto remoto: configurar un SMTP propio, la URL del sitio y la plantilla «Reset password» con `supabase/templates/recovery.html`. Sin esto la recuperación del panel no funciona.

## Secuencia propuesta
1. Confirmar producción config sin fixture fallback y noindex retirado solo al aprobar launch.
2. Aplicar migraciones mediante proceso revisado y backup/restore plan; nunca desde request de app.
3. Configurar bindings/secrets desde entorno protegido, revisar bundle.
4. Cargar derivados con import autorizado, conciliar DB/R2.
5. Build + smoke checks preview, HTTPS/CSP/SEO/cache; revisión de accesibilidad/performance.
6. Desplegar con rollback documentado, monitorizar cuotas/errores y comprobar rutas.
7. Asociar dominio IONOS/Cloudflare preservando MX/TXT, TLS y canonical tras aprobación. Definir `NUXT_PUBLIC_SITE_URL` con ese dominio: hasta entonces la web no se indexa ni publica sitemap.

Todo comando deploy y contacto DNS requiere autorización expresa separada.