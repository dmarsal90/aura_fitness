# Requisitos de seguridad

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

Alineación proporcional con OWASP Top 10/ASVS aplicable; no es certificación. Amenazas y tareas concretas en Threat-Model.

- Superficie pública read-only salvo registro limitado de intención; denegar cambios CRUD/stock/media.
- Validar todo query/body/path con Zod; límites de longitud, cardinalidad, cantidad y paginación.
- SQL parametrizado; no construir SQL con strings de usuario. Evitar mass assignment mediante DTO allowlist.
- Escape contextual; no `v-html` para contenido tienda sin sanitización revisada. CSP sin `unsafe-inline` salvo excepción justificada.
- CORS same-origin; CSRF controles si una mutación usa cookies/sesión; rate limit y anti-spam para intención.
- Cabeceras HTTPS/HSTS producción, Referrer-Policy, nosniff, frame-ancestors; no revelar stack ni secretos.
- Supabase RLS/grants mínimos, pruebas anon/auth y no exponer service_role en runtime public.
- R2 privado para staging/original y público solo derivatives validados; no llaves de destino elegidas por usuario.
- Dependencias fijadas por lockfile, revisión de advisories, escaneo CI con gestión de falsos positivos.
- Sin trackers por defecto; minimización y retención definida; backups y restore practicado.
- CMS posterior: Auth, MFA, roles y revisión OWASP dedicada. No crear usuarios públicos.