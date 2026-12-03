# Guía de despliegue — pendiente, no ejecutada

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Requisitos previos
Autorización expresa, versiones/build Workers verificados, staging tests, proyecto Supabase y R2 autorizados, teléfono/moneda/dominio/fotos/licencias/privacidad reales, límites de coste y responsables aprobados. No realizar deployment ni cambios DNS en Fase 0.

## Correo de recuperación (Resend)
Proveedor elegido por el propietario: Resend. En Supabase, Authentication → Notifications → Email → SMTP Settings: host `smtp.resend.com`, puerto `465`, usuario `resend`, contraseña = clave de API de Resend (solo la escribe el propietario; no va en el repositorio), y remitente con el dominio verificado. Después, Authentication → URL Configuration con la dirección del sitio y Email Templates → Reset Password con `supabase/templates/recovery.html`.

Sin dominio verificado, Resend solo permite enviar con `onboarding@resend.dev` y solo a la dirección de la cuenta de Resend: la recuperación funciona únicamente para esa persona. Para que llegue a la dueña hace falta verificar un dominio. Con SMTP propio, Supabase limita a 30 correos por hora (ajustable en Authentication → Rate Limits); el plan gratuito de Resend admite 100 al día y 3.000 al mes (consultado 2026-12-01).

## Supabase remoto (2026-12-01)
Proyecto `aura-fitnessportwear` en la organización del propietario, plan gratuito, región us-east-1. Se aplicaron las 13 migraciones de `supabase/migrations` con `apply_migration` y se comprobó que el esquema remoto coincide con el local: mismo resumen de columnas, restricciones, funciones, permisos, índices, políticas, triggers y seguridad por fila. Guardado el número de WhatsApp en `store_settings`. Queda pendiente, en el panel de Supabase: crear la cuenta de la administradora, desactivar el registro público, la URL del sitio, el SMTP y la plantilla de «Reset password». La aplicación solo necesita `NUXT_SUPABASE_URL` y la clave pública `NUXT_SUPABASE_KEY`; nunca la `service_role`.

## Primer despliegue (2026-12-02)
Worker `aura-fitnessportwear` desplegado con `pnpm build` y `wrangler deploy` en la dirección `workers.dev` de la cuenta del propietario (el subdominio sale de su cuenta, así que no se escribe aquí). Enlaza el bucket `MEDIA_BUCKET`, el límite de peticiones y los archivos estáticos. `NUXT_SUPABASE_URL` y `NUXT_SUPABASE_KEY` (clave pública) están como secretos del Worker, puestos con `wrangler secret put`. Comprobado en producción: la portada, el catálogo y la privacidad responden; la API lee de Supabase; cabeceras y CSP presentes; el acceso y la API del panel responden 401 sin sesión; el límite de peticiones actúa. La web lleva `noindex` hasta definir `NUXT_PUBLIC_SITE_URL`.
- El límite de Cloudflare es aproximado: una ráfaga corta puede pasar de 10, por eso `pnpm test:hardening` envía 40.
- Para volver a desplegar: `pnpm build && pnpm exec wrangler deploy`. Para volver atrás: `pnpm exec wrangler rollback`.

## Solicitudes de acceso y logs (2026-12-03)
- Migración `aura_access_requests` aplicada en el proyecto remoto con la herramienta de Supabase, así que su versión remota lleva la marca de tiempo del momento (no `20261203000000`). Verificado: tabla vacía, RLS activo, `anon` sin permisos, `authenticated` solo lectura limitada a admins por política y `service_role` con escritura.
- Redespliegue con `pnpm build && pnpm exec wrangler deploy` (versión `8cfacd3c-91c0-466f-9573-a8036c60396b`; la anterior se recupera con `wrangler rollback`). Comprobado: las páginas públicas responden 200, la API de solicitudes del panel 401 sin sesión, un POST inválido 400 y `/catalogo/solicitar` lleva `noindex` y CSP. No se probó aprobar una solicitud real.
- Secretos del Worker aún sin poner (`wrangler secret put <NOMBRE>`, los escribe el propietario): `NUXT_SUPABASE_SERVICE_KEY` (salta RLS; solo la usan las rutas de solicitudes), `NUXT_RESEND_KEY`, `NUXT_MAIL_FROM` (remitente con dominio verificado) y `NUXT_PUBLIC_SITE_URL` (el enlace del correo sale de ella; poner el valor también activa la indexación). Sin los dos primeros, el formulario responde 503; sin los dos últimos no sale el aviso.
- Avisos de seguridad de Supabase: las plantillas de `supabase/templates/` hay que pegarlas en Authentication → Emails → Templates y activar los avisos de seguridad; el `config.toml` solo vale en local. Conviene activar también la protección contra contraseñas filtradas (Authentication → Passwords).
- Logs: `observability` está activado en `wrangler.jsonc`; las líneas JSON (`login_failed`, `mfa_failed`, `access_requested`, `server_error`…) se filtran por campo en Workers Logs. La retención depende del plan de Cloudflare y no se comprobó.

## Fotos (R2)
- Bucket `aura-fitnessportwear-media` creado en la cuenta de Cloudflare del propietario (2026-12-01), vinculado como `MEDIA_BUCKET` en `wrangler.jsonc`. Las fotos reales las sube la dueña desde el panel; `pnpm photos:upload --from <carpeta> --remote` copia fotos ya preparadas.
- **No desplegar con `public/images/` presente**: `nuxt build` lo copia al despliegue y esos archivos tendrían prioridad sobre `/images/**` de R2. Las fotos de muestra están desde el 2026-12-01 en `../fotos-de-muestra/`, fuera del repositorio.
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