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

## Fase 2 — CMS (2026-11-30)
Endpoints propuestos, sin crear: `/api/admin/*` para catálogo, inventario, medios, contenido, notificaciones y configuración. Todos verifican sesión, AAL2 y rol; entradas validadas con Zod; respuestas `private, no-store`; errores 401/403/404/409/422/429 sin detalles internos; escrituras con versión y, en stock, clave idempotente. DTO privados separados de los públicos.

## CMS: sesión (2026-11-30)
| Ruta | Requiere | Respuesta |
|---|---|---|
| `GET /api/catalogo/session` | nada | `{ stage: anonymous\|enroll\|verify\|ready, email }` |
| `POST /api/catalogo/login` `{ email, password }` | nada | `{ stage }`; 401 igual para contraseña errónea y cuenta sin rol; 429 |
| `POST /api/catalogo/mfa/enroll` | admin sin factor | `{ qr, secret }` |
| `POST /api/catalogo/mfa/verify` `{ code }` | admin con contraseña | `{ stage: ready }`; 401, 429 |
| `POST /api/catalogo/logout` | nada | `{ stage: anonymous }` |

Las rutas de datos del panel deberán comprobar `adminSession(...).stage === 'ready'` en cada petición.

## CMS: catálogo (2026-11-30)
Todas exigen admin con segundo factor (401 si no). Bajo `/api/catalogo/admin/`: `categorias` (GET, POST), `categorias/:id` (PATCH, DELETE), `productos` (GET con `q`, `estado`, `publico`, `categoria`, `pagina`; POST), `productos/:id` (GET, PATCH), `resumen` (GET). Los PATCH envían `updated_at`; 409 con `reason`: `duplicate`, `in-use`, `changed`, `needs-variants`. Entrada validada con Zod.

## CMS: variantes, stock y tienda (2026-11-30)
Admin con segundo factor: `productos/:id/variantes` (GET, POST), `variantes/:id` (PATCH), `variantes/:id/stock` (POST `delta`, `reason`, `note`, `key`; repetir la clave no mueve stock dos veces). Público y anónimo: `/api/tienda/productos` y `/api/tienda/productos/:slug`; solo publicados, el resto responde 404. El listado devuelve como máximo 500, sin paginar.

`GET /api/catalogo/admin/inventario` (2026-11-30): admin con segundo factor; hasta 1000 variantes y los últimos 50 movimientos.

## CMS: fotos (2026-11-30)
Admin con segundo factor: `productos/:id/fotos` (GET; POST con el binario `image/webp` o `image/jpeg`, máx. 2 MB y 1280 px; PUT con la galería completa en orden), `fotos/:id` (DELETE). 409 con `reason`: `too-many-photos`, `storage-full`, `changed`.

Público (2026-11-30): `/api/tienda/categorias` y `/api/tienda/colecciones`, solo publicadas; `/catalogo?coleccion=<slug>` filtra.
