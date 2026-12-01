# Backups y recuperación

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## DB
Fase 0 no tiene proyecto ni snapshot. Propuesta: migraciones idempotentes/versionadas, export PostgreSQL cifrada fuera del proveedor con acceso restringido, retención definida por propietario, restauración en entorno aislado y reconciliación. Supabase Free no incluye backups descargables, por lo que no asumir respaldo administrado. Elegir RPO/RTO tras conocer operación. No guardar secretos en export.

## R2
R2 objetos derivados reproducibles desde originales autorizados/maestros; inventario hash/DB, listado de keys, export de metadatos, reconciliación y retención. R2 no equivale por sí mismo a backup. Mantener claves versionadas, no eliminar objeto con referencias activas. Recuperación de huérfano via sweep con dry-run.

## Incidente
Poner catálogo en modo aviso si DB no responde; no fallback fixture. Mantener errores explícitos, no afirmar stock. Restaurar en entorno validado, conciliar media y datos, ejecutar smoke/integridad y documentar evento. RTO/RPO y responsables pendientes.

## Fase 2 — CMS (2026-11-30)
Antes de producción: export cifrado y restauración ensayada que incluya usuarios y auditoría; migraciones solo hacia delante, con compensación documentada para deshacer. Recuperación de acceso si un owner pierde el segundo factor: procedimiento pendiente (OQ-019).
