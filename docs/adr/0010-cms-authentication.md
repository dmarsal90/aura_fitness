# ADR 0010 — Autenticación del CMS

**Fecha:** 2026-11-30 · **Estado:** Accepted (fase 2, en local)

## Contexto
El panel necesita identidad solo para administradores.

## Decisión
Supabase Auth sin registro público; alta inicial por procedimiento documentado, sin contraseña por defecto; MFA TOTP obligatorio; el servidor verifica identidad, rol y AAL2 en cada operación; sesión en cookies, no en localStorage.

## Riesgos y revisión
Verificar en la documentación vigente la estrategia SSR y los atributos de cookie antes de instalar.

## Implementación (2026-11-30)
- `@supabase/ssr` y `@supabase/supabase-js` solo en el servidor; cookie `aura-admin` HttpOnly, SameSite=Strict y Secure fuera de desarrollo.
- Rutas fijas `/catalogo/login` y `/catalogo/panel`, elegidas por el propietario; `/catalogo` no pide identificarse. La dirección no es una defensa.
- Pendiente: la primera persona que entre con la contraseña registra el segundo factor, así que el alta debe completarse enseguida; el límite de intentos vive en memoria de una instancia (añadir regla en Cloudflare antes de desplegar); duración máxima de sesión, recuperación de contraseña y de MFA; los intentos fallidos no se registran en `audit_log`.
