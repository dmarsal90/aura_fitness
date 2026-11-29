# Contrato API público propuesto

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

Los paths son una propuesta para validar al implementar; no se han creado endpoints.

| Método / ruta propuesta | Entrada | Respuesta/errores | Cache / acceso |
|---|---|---|---|
| GET `/api/catalog` | q, category, collection, attributes, availability, min/max minor, sort, cursor (Zod) | items/total/nextCursor; 400 filtros inválidos, 503 repositorio | pública; cache según freshness aprobada |
| GET `/api/products/:slug` | slug validado | DTO publicado; 404 inexistente/no publicado | pública, cache invalidable |
| GET `/api/store-settings` | — | solo configuración pública; omitir campos privados | cache versionada |
| POST `/api/inquiry-intents` | idempotency key, kind/source/items; sin precio autoritativo | 202 accepted intent o 400/404/409/429 | nunca cache; anonimato; rate limit |
| POST? validación cesta | payload IDs/cantidad | precios/stock vigentes por servidor | no se persiste cesta |

Servidor determina timestamp y precio/stock actual; no confiar en price/client, origin arbitrario ni identidad declarada. POST requiere limitación y tamaño máximo. CORS same-origin por defecto; responses con no-store para escritura. Para compatibilidad Cloudflare/Supabase driver falta prueba local; bloquea elección final.

## wa.me
Generar en cliente o server una URL allowlisted `https://wa.me/<digits>?text=<encoded>`. Exigir phone internacional autorizado y solo dígitos, tamaño limitado. No redirección abierta. Texto: nombre, SKU, atributos, unidades, precio/moneda y total estimado, canonical URL, disponibilidad en pregunta. Mensaje multi artículo con límite visible, sin truncar silenciosamente.