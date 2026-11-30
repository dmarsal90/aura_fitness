# ADR 0011 — Permisos y RLS

**Fecha:** 2026-11-30 · **Estado:** Accepted en lectura pública (fase 1); escritura propuesta (fase 2)

## Contexto
Las tablas estaban cerradas sin políticas.

## Decisión
Deny-by-default. anon y authenticated sin rol solo leen contenido publicado. Un solo rol, admin. Las escrituras del panel pasan por Nitro con la identidad del usuario para que RLS aplique; service_role solo para trabajos justificados. No se puede eliminar al último administrador.

## Riesgos y revisión
Con un solo rol, toda cuenta de administrador tiene control total: MFA y auditoría son la contención.
La visibilidad pública depende de políticas en cascada: toda tabla nueva necesita política y prueba negativa.
