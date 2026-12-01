# Guía de despliegue — pendiente, no ejecutada

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Requisitos previos
Autorización expresa, versiones/build Workers verificados, staging tests, proyecto Supabase y R2 autorizados, teléfono/moneda/dominio/fotos/licencias/privacidad reales, límites de coste y responsables aprobados. No realizar deployment ni cambios DNS en Fase 0.

## Correo de recuperación (pendiente)
En el proyecto remoto: configurar un SMTP propio, la URL del sitio y la plantilla «Reset password» con `supabase/templates/recovery.html`. Sin esto la recuperación del panel no funciona.

## Supabase remoto (2026-12-01)
Proyecto `aura-fitnessportwear` en la organización del propietario, plan gratuito, región us-east-1. Se aplicaron las 13 migraciones de `supabase/migrations` con `apply_migration` y se comprobó que el esquema remoto coincide con el local: mismo resumen de columnas, restricciones, funciones, permisos, índices, políticas, triggers y seguridad por fila. Guardado el número de WhatsApp en `store_settings`. Queda pendiente, en el panel de Supabase: crear la cuenta de la administradora, desactivar el registro público, la URL del sitio, el SMTP y la plantilla de «Reset password». La aplicación solo necesita `NUXT_SUPABASE_URL` y la clave pública `NUXT_SUPABASE_KEY`; nunca la `service_role`.

## Fotos (R2)
- Crear el bucket indicado en `wrangler.jsonc` (`MEDIA_BUCKET`; hoy `aura-media-local`, cambiar el nombre para producción) y subir las fotos con `pnpm photos:upload --remote`.
- **No desplegar con `public/images/` presente**: `nuxt build` lo copia al despliegue y esos archivos tendrían prioridad sobre `/images/**` de R2. Sacar de ahí las fotos de muestra antes de compilar.
- Cuotas gratuitas de R2 según su página de precios (consultada 2026-12): 10 GB, 1 millón de operaciones de escritura y 10 millones de lectura al mes, sin cobro por salida de datos.

## Secuencia propuesta
1. Confirmar producción config sin fixture fallback y noindex retirado solo al aprobar launch.
2. Aplicar migraciones mediante proceso revisado y backup/restore plan; nunca desde request de app.
3. Configurar bindings/secrets desde entorno protegido, revisar bundle.
4. Cargar derivados con import autorizado, conciliar DB/R2.
5. Build + smoke checks preview, HTTPS/CSP/SEO/cache; revisión de accesibilidad/performance.
6. Desplegar con rollback documentado, monitorizar cuotas/errores y comprobar rutas.
7. Asociar dominio IONOS/Cloudflare preservando MX/TXT, TLS y canonical tras aprobación. Definir `NUXT_PUBLIC_SITE_URL` con ese dominio: hasta entonces la web no se indexa ni publica sitemap.

Todo comando deploy y contacto DNS requiere autorización expresa separada.