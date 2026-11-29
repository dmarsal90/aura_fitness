# Lista de seguridad

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

| Control | Validación requerida | Estado Fase 0 |
|---|---|---|
| Supabase RLS/grants y anon denied | SQL local + tests negativos | Planned |
| service_role server-only | revisar env/runtime bundle | Planned |
| endpoint intent size, Zod, idempotencia, rate | integration + límites | Planned |
| SQL injection/XSS/CSRF/CORS/IDOR/mass assignment | revisión/test específico | Planned |
| CSP, HSTS, referrer, nosniff, frame ancestors | inspección HTTP desplegado | Planned |
| límites de archivo y parseo seguro | fixtures corruptas/oversized | Planned |
| R2 staging y publicación | pruebas de ACL/keys | Planned |
| errores sin detalles internos | integration/E2E | Planned |
| lockfile, dependencias y secretos | CI audit/secret scan | Planned |
| privacidad/retención/backups | inspección config/restore | Planned |
| Auth/MFA futuro, registro público deshabilitado | fase CMS | Out of scope F1 |

No hay controles verificados en aplicación porque no existe implementación.