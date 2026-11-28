# Modelo de amenazas

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Activos y límites
Disponibilidad/stock/precio/publicación, credenciales DB/R2, medios originales, integridad de intención y dominio. Frontera Internet -> Worker; Worker -> Supabase/R2; navegador -> WhatsApp; operador local -> importador.

| Amenaza | Riesgo | Control verificable |
|---|---|---|
| query injection/XSS | manipular catálogo o ejecutar script | Zod, query parametrizada, escape y CSP; fuzz/negative tests |
| IDOR/BOLA | leer borrador/evento o enumerar privado | filtros server + RLS/grants; pruebas directas anon |
| mass assignment | cambiar stock/publicación | DTO allowlist; mutación pública de catálogo prohibida |
| spam/event flood | cuota/ruido DB | rate limit, tamaño, idempotencia, retención, alarma |
| manipulación de precio/stock client | mensaje engañoso | revalidar en servidor; presentarlo estimado; nunca decremento |
| archivo polyglot/decompression bomb | abuso memoria/ejecución | firma, límites byte/pixel/dimensión/concurrencia, reencode aislado |
| key/path confusion R2 | overwrite o exposición privada | key derivada controlada, staging privado, IAM mínimo |
| cache stale/unpublish | medio o producto retirado sigue accesible | claves versionadas, purga documentada y TTL limitado |
| secretos en bundle/log | acceso a DB | server-only bindings, auditoría bundle/log, secret scan |
| denial wallet | exceder cuotas | límites internos, alertas, body/rate controls y controles proveedor |
| dependencia vulnerable | ejecución/filtración | lockfile, audit, revisión y actualización trazada |
| open redirect/message abuse | phishing vía WhatsApp | host fijo wa.me y número/config allowlist |

## Residual
Workers free y proveedores pueden limitar/pausar servicio; caché público sirve objeto ya almacenado; RLS mal configurada es riesgo crítico. Sin análisis de penetración no afirmar ausencia de vulnerabilidades. Ver [checklist](Security-Checklist.md).