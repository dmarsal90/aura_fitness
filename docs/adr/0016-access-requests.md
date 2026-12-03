# ADR 0016 — Solicitudes de acceso al panel

**Fecha:** 2026-12-03 · **Estado:** Accepted (instrucción del propietario)

## Contexto
Las cuentas del panel se creaban a mano y el registro estaba cerrado. Hace falta que alguien pueda pedir acceso sin abrir el registro.

## Decisión
`enable_signup` sigue en `false`. Un formulario público guarda una solicitud (nombre y correo, sin contraseña) en `access_requests` y avisa por Resend a todos los admins. Solo un admin con segundo factor verificado aprueba o rechaza desde el panel. Al aprobar, el servidor crea la cuenta, la añade a `admin_users`, registra la decisión en `audit_log` y envía el enlace de recuperación para que la persona ponga su contraseña y active el TOTP. Tope de 20 solicitudes pendientes, una por correo y límite de peticiones.

## Riesgos y revisión
El servidor usa `NUXT_SUPABASE_SERVICE_KEY` (salta RLS) solo en estas rutas; es un secreto nuevo en Workers. Requiere `NUXT_RESEND_KEY` y remitente verificado. Un aprobado recibe acceso completo (hay un solo rol). Si el aviso no sale, la solicitud se ve igual en el panel.
