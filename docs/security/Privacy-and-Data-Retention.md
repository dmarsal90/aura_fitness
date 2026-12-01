# Privacidad y retención

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Datos mínimos
No cuentas, nombre, email, teléfono, perfil ni identificador publicitario del visitante. Evento guarda kind/source, IDs producto/variante, cantidad, timestamp de servidor y clave idempotente efímera; no guardar IP. Logs de plataforma pueden incluir datos técnicos bajo políticas proveedor y deben revisarse antes de producción. localStorage solo tema/favoritos/selección y sin PII.

## Retención propuesta, pendiente de confirmar
Eventos comerciales: propuesta 90 días y agregación/eliminación posterior; telemetría sin detalle no se adopta sin aprobación. Logs operativos según retención mínima disponible. Cualquier retención debe aprobarse por responsable y jurisdicción. Borrar registros por política y probar proceso. Archivos sin referencia: staging temporal con expiración y sweep; originales privados según decisión de tienda. Datos de dominio/WhatsApp podrían ser personales y requieren aviso adecuado.

## Aviso y terceros
Aviso provisional explica storage local y apertura de WhatsApp/terceros; necesita revisión legal/local antes de publicar. No afirmar que la tienda ve envío o conversación. No cargar trackers por defecto. Mecanismo de contacto/solicitud de privacidad no está definido. No usar herramientas de salud ni claims.

## Fase 2 — CMS (2026-11-30)
Datos nuevos: correo y factores de autenticación de administradores, y auditoría con actor. La auditoría no guarda tokens ni contraseñas. Los eventos de interés siguen sin identificar visitantes ni guardar IP. Los plazos de retención siguen pendientes (OQ-010, OQ-020).
