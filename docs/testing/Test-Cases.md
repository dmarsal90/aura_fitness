# Casos de prueba planeados

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

| ID | Caso | Resultado esperado |
|---|---|---|
| UNIT-001 | formato dinero minor + locale | exacto en moneda configurada; config ausente bloquea publicación |
| INT-001 | filtros talla/color/stock | todos pertenecen a una misma variante |
| UNIT-002 | selección inválida/agotada | no habilita contacto de disponibilidad inmediata |
| UNIT-003 | cantidad > stock | se rechaza/reduce con mensaje explícito |
| UNIT-004 | serializar local v/version inválida | datos validados o recuperación no bloqueante, sin PII |
| UNIT-005 | texto español/tildes en wa.me | URL codificada y host fijo |
| UNIT-006 | WhatsApp no configurado | CTA informativo, no enlace ficticio |
| UNIT-007 | cesta multivariante larga | todos items visibles o error accionable; nunca truncado silencioso |
| DB-001 | migrar schema vacío | migraciones locales reproducibles |
| SEC-001 | anon lee/escribe filas internas | denegado por RLS/grants |
| API-001 | intent repetido | idempotente y sin cambio de stock |
| E2E-001 | catálogo sin login | rutas funcionan, no existe cuenta/admin público |
| E2E-002 | tema y reload | selección persistida light/dark/system |
| E2E-003 | WA | enlace interceptado; no enviar mensaje |
| IMG-001 | rotación/alfa/metadata | orientación correcta, alfa intacto, EXIF privado eliminado |
| IMG-002 | corrupta/oversize/40MP+ | rechazo antes de publicación sin crash |
| IMG-003 | dedupe/reserva | hashes/keys y contabilidad reproducibles |
| PERF-001 | viewport 320 | sin scroll horizontal ni solapamiento |
| ACC-001 | teclado/reduced-motion | foco visible y movimiento reducido |

## Catálogo trazable de casos pendientes

Cada caso lleva el mismo ID que su requisito en la matriz. Son planes, no pruebas ejecutadas. Acceptance observable: satisfacer literalmente la condición del requisito bajo prueba y los criterios asociados en PRD/DESIGN/seguridad.

| ID prueba | Requisito bajo prueba | Verificación planeada | Estado |
|---|---|---|---|
| TST-FR-001 | FR-001 | Comprobar el comportamiento y criterio descritos: Inicio editorial mobile-first, categorías y colecciones destacadas | Planned; no ejecutado |
| TST-FR-002 | FR-002 | Comprobar el comportamiento y criterio descritos: Catálogo público con búsqueda, filtros, orden y paginación | Planned; no ejecutado |
| TST-FR-003 | FR-003 | Comprobar el comportamiento y criterio descritos: Ficha con galería y enlaces de producto compartibles | Planned; no ejecutado |
| TST-FR-004 | FR-004 | Comprobar el comportamiento y criterio descritos: Variantes dinámicas por atributo, color y talla | Planned; no ejecutado |
| TST-FR-005 | FR-005 | Comprobar el comportamiento y criterio descritos: Precio, descuento configurado, disponibilidad e inventario por variante | Planned; no ejecutado |
| TST-FR-006 | FR-006 | Comprobar el comportamiento y criterio descritos: Favoritos locales validados y versionados | Planned; no ejecutado |
| TST-FR-007 | FR-007 | Comprobar el comportamiento y criterio descritos: Cesta multivariante con edición, eliminación y total orientativo | Planned; no ejecutado |
| TST-FR-008 | FR-008 | Comprobar el comportamiento y criterio descritos: Revalidación server-side de precio y stock al recuperar cesta y consultar | Planned; no ejecutado |
| TST-FR-009 | FR-009 | Comprobar el comportamiento y criterio descritos: Consulta individual WhatsApp con mensaje natural y URL de producto | Planned; no ejecutado |
| TST-FR-010 | FR-010 | Comprobar el comportamiento y criterio descritos: Consulta de múltiples productos sin truncado silencioso | Planned; no ejecutado |
| TST-FR-011 | FR-011 | Comprobar el comportamiento y criterio descritos: Registro anónimo de intención best-effort | Planned; no ejecutado |
| TST-FR-012 | FR-012 | Comprobar el comportamiento y criterio descritos: Rutas de agotado con consulta de reposición separada | Planned; no ejecutado |
| TST-FR-013 | FR-013 | Comprobar el comportamiento y criterio descritos: PostgreSQL real como fuente catálogo/config/eventos | Planned; no ejecutado |
| TST-FR-014 | FR-014 | Comprobar el comportamiento y criterio descritos: R2 Standard para derivados en Fase 1 | Planned; no ejecutado |
| TST-FR-015 | FR-015 | Comprobar el comportamiento y criterio descritos: Contratos preparados para CMS futuro | Planned; no ejecutado |
| TST-NFR-001 | NFR-001 | Comprobar el comportamiento y criterio descritos: Nuxt, Vue 3, TypeScript estricto y Nitro como stack declarado | Planned; no ejecutado |
| TST-NFR-002 | NFR-002 | Comprobar el comportamiento y criterio descritos: Monolito modular, sin microservicios | Planned; no ejecutado |
| TST-NFR-003 | NFR-003 | Comprobar el comportamiento y criterio descritos: Versiones estables fijadas tras verificar compatibilidad | Planned; no ejecutado |
| TST-NFR-004 | NFR-004 | Comprobar el comportamiento y criterio descritos: SSR/híbrido compatible con Workers y SEO | Planned; no ejecutado |
| TST-NFR-005 | NFR-005 | Comprobar el comportamiento y criterio descritos: Producción sin fallback silencioso a fixture | Planned; no ejecutado |
| TST-NFR-006 | NFR-006 | Comprobar el comportamiento y criterio descritos: Errores, carga, vacío y agotado con estados claros | Planned; no ejecutado |
| TST-NFR-007 | NFR-007 | Comprobar el comportamiento y criterio descritos: Tema persistido sin flash de SSR | Planned; no ejecutado |
| TST-NFR-008 | NFR-008 | Comprobar el comportamiento y criterio descritos: Rendimiento con metas reportadas, no garantizadas | Planned; no ejecutado |
| TST-UI-001 | UI-001 | Comprobar el comportamiento y criterio descritos: Identidad AURA y descriptor FITNESSPORTWEAR exactos | Planned; no ejecutado |
| TST-UI-002 | UI-002 | Comprobar el comportamiento y criterio descritos: Arista Pro solo con licencia web; fallback autorizado | Planned; no ejecutado |
| TST-UI-003 | UI-003 | Comprobar el comportamiento y criterio descritos: Cormorant Garamond editorial e Inter funcional | Planned; no ejecutado |
| TST-UI-004 | UI-004 | Comprobar el comportamiento y criterio descritos: Icono monocromático sin halo Instagram; solicitar original de alta resolución | Planned; no ejecutado |
| TST-UI-005 | UI-005 | Comprobar el comportamiento y criterio descritos: Paletas/tokens aprobados en modo claro y oscuro | Planned; no ejecutado |
| TST-UI-006 | UI-006 | Comprobar el comportamiento y criterio descritos: Regla 60/30/10 orienta superficies | Planned; no ejecutado |
| TST-UI-007 | UI-007 | Comprobar el comportamiento y criterio descritos: Card radio 20–24px desktop, 16–20px móvil | Planned; no ejecutado |
| TST-UI-008 | UI-008 | Comprobar el comportamiento y criterio descritos: Producto cutout sobresale 8–16px en reposo | Planned; no ejecutado |
| TST-UI-009 | UI-009 | Comprobar el comportamiento y criterio descritos: Hover eleva 18–32px y escala 1.04–1.07 | Planned; no ejecutado |
| TST-UI-010 | UI-010 | Comprobar el comportamiento y criterio descritos: Hover 250–350ms sin movimiento de vecinos | Planned; no ejecutado |
| TST-UI-011 | UI-011 | Comprobar el comportamiento y criterio descritos: Capas superficie/imagen/info independientes | Planned; no ejecutado |
| TST-UI-012 | UI-012 | Comprobar el comportamiento y criterio descritos: Wrapper overflow visible y sin recorte del padre | Planned; no ejecutado |
| TST-UI-013 | UI-013 | Comprobar el comportamiento y criterio descritos: Fallback de foto opaca sin fingir alfa | Planned; no ejecutado |
| TST-UI-014 | UI-014 | Comprobar el comportamiento y criterio descritos: Touch útil sin hover; focus-visible visible | Planned; no ejecutado |
| TST-UI-015 | UI-015 | Comprobar el comportamiento y criterio descritos: Reduced motion quita desplazamiento/escala | Planned; no ejecutado |
| TST-UX-001 | UX-001 | Comprobar el comportamiento y criterio descritos: Entrada desde redes resuelve rutas compartibles | Planned; no ejecutado |
| TST-UX-002 | UX-002 | Comprobar el comportamiento y criterio descritos: Filtros conservan estado en URL | Planned; no ejecutado |
| TST-UX-003 | UX-003 | Comprobar el comportamiento y criterio descritos: Filtros de talla/color/stock coinciden en misma variante | Planned; no ejecutado |
| TST-UX-004 | UX-004 | Comprobar el comportamiento y criterio descritos: Bottom sheet móvil con gestión de foco | Planned; no ejecutado |
| TST-UX-005 | UX-005 | Comprobar el comportamiento y criterio descritos: Cambio de color actualiza imágenes/variantes sin elegir agotada | Planned; no ejecutado |
| TST-UX-006 | UX-006 | Comprobar el comportamiento y criterio descritos: Errores de red y producto retirado permiten recuperación | Planned; no ejecutado |
| TST-UX-007 | UX-007 | Comprobar el comportamiento y criterio descritos: Error telemetry no bloquea enlace WA | Planned; no ejecutado |
| TST-UX-008 | UX-008 | Comprobar el comportamiento y criterio descritos: Usuario debe confirmar envío en WhatsApp | Planned; no ejecutado |
| TST-UX-009 | UX-009 | Comprobar el comportamiento y criterio descritos: Visita/interés/clic/conversación/venta se distinguen | Planned; no ejecutado |
| TST-UX-010 | UX-010 | Comprobar el comportamiento y criterio descritos: Tema claro/oscuro/sistema y persistencia | Planned; no ejecutado |
| TST-BR-001 | BR-001 | Comprobar el comportamiento y criterio descritos: Consulta no se presenta como venta confirmada | Planned; no ejecutado |
| TST-BR-002 | BR-002 | Comprobar el comportamiento y criterio descritos: Favorito/cesta/abrir WhatsApp no reserva ni descuenta inventario | Planned; no ejecutado |
| TST-BR-003 | BR-003 | Comprobar el comportamiento y criterio descritos: No consultar combinación inexistente o agotada como disponible | Planned; no ejecutado |
| TST-BR-004 | BR-004 | Comprobar el comportamiento y criterio descritos: Precio/stock cliente no es fuente autoritativa | Planned; no ejecutado |
| TST-BR-005 | BR-005 | Comprobar el comportamiento y criterio descritos: No inventar dominio, teléfono, moneda ni país | Planned; no ejecutado |
| TST-BR-006 | BR-006 | Comprobar el comportamiento y criterio descritos: Fixture y productos ficticios no se presentan como inventario | Planned; no ejecutado |
| TST-BR-007 | BR-007 | Comprobar el comportamiento y criterio descritos: Número no configurado bloquea enlace ficticio | Planned; no ejecutado |
| TST-SEC-001 | SEC-001 | Comprobar el comportamiento y criterio descritos: Superficie pública read-only salvo intent limitado | Planned; no ejecutado |
| TST-SEC-002 | SEC-002 | Comprobar el comportamiento y criterio descritos: RLS/grants mínimos deniegan escritura anónima catálogo/stock/media | Planned; no ejecutado |
| TST-SEC-003 | SEC-003 | Comprobar el comportamiento y criterio descritos: Secretos service_role no salen al navegador | Planned; no ejecutado |
| TST-SEC-004 | SEC-004 | Comprobar el comportamiento y criterio descritos: Zod valida parámetros/body/contratos | Planned; no ejecutado |
| TST-SEC-005 | SEC-005 | Comprobar el comportamiento y criterio descritos: Controles aplicables XSS, CSRF, SQLi, SSRF, IDOR/BOLA y mass assignment | Planned; no ejecutado |
| TST-SEC-006 | SEC-006 | Comprobar el comportamiento y criterio descritos: CORS/CSP/headers seguros documentados y verificados | Planned; no ejecutado |
| TST-SEC-007 | SEC-007 | Comprobar el comportamiento y criterio descritos: Rate limit/idempotencia/antispam en intents | Planned; no ejecutado |
| TST-SEC-008 | SEC-008 | Comprobar el comportamiento y criterio descritos: Validar firma/dimensiones/límites archivos | Planned; no ejecutado |
| TST-SEC-009 | SEC-009 | Comprobar el comportamiento y criterio descritos: R2 staging privado y medios públicos solo publicados | Planned; no ejecutado |
| TST-SEC-010 | SEC-010 | Comprobar el comportamiento y criterio descritos: Auditar dependencias y secretos | Planned; no ejecutado |
| TST-SEC-011 | SEC-011 | Comprobar el comportamiento y criterio descritos: Sin auth/admin público; Auth/MFA CMS futuro | Planned; no ejecutado |
| TST-SEC-012 | SEC-012 | Comprobar el comportamiento y criterio descritos: Evento no almacena PII ni IP persistida | Planned; no ejecutado |
| TST-DB-001 | DB-001 | Comprobar el comportamiento y criterio descritos: Modelar products/categories/collections y relaciones | Planned; no ejecutado |
| TST-DB-002 | DB-002 | Comprobar el comportamiento y criterio descritos: Modelar attributes/values/variants y unicidad de combinación | Planned; no ejecutado |
| TST-DB-003 | DB-003 | Comprobar el comportamiento y criterio descritos: Modelar media_assets, imágenes de producto/variante y perfiles | Planned; no ejecutado |
| TST-DB-004 | DB-004 | Comprobar el comportamiento y criterio descritos: Modelar stock_movements sin mutación desde intent | Planned; no ejecutado |
| TST-DB-005 | DB-005 | Comprobar el comportamiento y criterio descritos: Modelar store_settings, banners, interest_events/items | Planned; no ejecutado |
| TST-DB-006 | DB-006 | Comprobar el comportamiento y criterio descritos: FK, índices, checks stock/precio y slugs/SKU únicos | Planned; no ejecutado |
| TST-DB-007 | DB-007 | Comprobar el comportamiento y criterio descritos: Dinero minor entero e ISO currency | Planned; no ejecutado |
| TST-DB-008 | DB-008 | Comprobar el comportamiento y criterio descritos: Estados draft/published/archived diferenciados | Planned; no ejecutado |
| TST-DB-009 | DB-009 | Comprobar el comportamiento y criterio descritos: Postgres almacena refs, nunca binario de imágenes | Planned; no ejecutado |
| TST-DB-010 | DB-010 | Comprobar el comportamiento y criterio descritos: Migraciones y seeder local reproducibles | Planned; no ejecutado |
| TST-DB-011 | DB-011 | Comprobar el comportamiento y criterio descritos: RLS/grants y backup/restore definidos | Planned; no ejecutado |
| TST-API-001 | API-001 | Comprobar el comportamiento y criterio descritos: CatalogRepository público filtra contenido publicado y pagina | Planned; no ejecutado |
| TST-API-002 | API-002 | Comprobar el comportamiento y criterio descritos: StoreSettingsRepository expone configuración pública permitida | Planned; no ejecutado |
| TST-API-003 | API-003 | Comprobar el comportamiento y criterio descritos: InquiryEventSink acepta escritura limitada y no lectura pública | Planned; no ejecutado |
| TST-API-004 | API-004 | Comprobar el comportamiento y criterio descritos: MediaStoragePort oculta proveedor | Planned; no ejecutado |
| TST-API-005 | API-005 | Comprobar el comportamiento y criterio descritos: DTO excluye costos/notas/auditoría | Planned; no ejecutado |
| TST-API-006 | API-006 | Comprobar el comportamiento y criterio descritos: wa.me fija host y normaliza digits internacionales | Planned; no ejecutado |
| TST-API-007 | API-007 | Comprobar el comportamiento y criterio descritos: Precio/stock se revalidan server-side antes de intención | Planned; no ejecutado |
| TST-INF-001 | INF-001 | Comprobar el comportamiento y criterio descritos: IONOS para dominio elegido por propietario | Planned; no ejecutado |
| TST-INF-002 | INF-002 | Comprobar el comportamiento y criterio descritos: Cloudflare Workers Static Assets/Nitro | Planned; no ejecutado |
| TST-INF-003 | INF-003 | Comprobar el comportamiento y criterio descritos: Supabase Postgres real F1 | Planned; no ejecutado |
| TST-INF-004 | INF-004 | Comprobar el comportamiento y criterio descritos: Cloudflare R2 Standard medios F1 | Planned; no ejecutado |
| TST-INF-005 | INF-005 | Comprobar el comportamiento y criterio descritos: Cloudflare CDN con caché e invalidación consciente | Planned; no ejecutado |
| TST-INF-006 | INF-006 | Comprobar el comportamiento y criterio descritos: GitHub y GitHub Actions | Planned; no ejecutado |
| TST-INF-007 | INF-007 | Comprobar el comportamiento y criterio descritos: Resend futuro/no activo F1 | Planned; no ejecutado |
| TST-INF-008 | INF-008 | Comprobar el comportamiento y criterio descritos: Supabase Auth/MFA solo CMS futuro | Planned; no ejecutado |
| TST-INF-009 | INF-009 | Comprobar el comportamiento y criterio descritos: Supabase local y R2 emulado para desarrollo | Planned; no ejecutado |
| TST-INF-010 | INF-010 | Comprobar el comportamiento y criterio descritos: Guía deployment sin despliegue ni cambio DNS | Planned; no ejecutado |
| TST-IMG-001 | IMG-001 | Comprobar el comportamiento y criterio descritos: Validar firma binaria y estructura, no MIME/extensión solamente | Planned; no ejecutado |
| TST-IMG-002 | IMG-002 | Comprobar el comportamiento y criterio descritos: Límites propuestos 20MB/40MP/lado 12000px | Planned; no ejecutado |
| TST-IMG-003 | IMG-003 | Comprobar el comportamiento y criterio descritos: Orientación EXIF única, conversión sRGB y stripping metadata privada | Planned; no ejecutado |
| TST-IMG-004 | IMG-004 | Comprobar el comportamiento y criterio descritos: Resize proporcional sin upscale y compresión adaptativa | Planned; no ejecutado |
| TST-IMG-005 | IMG-005 | Comprobar el comportamiento y criterio descritos: WebP principal, AVIF opcional probado y fallback | Planned; no ejecutado |
| TST-IMG-006 | IMG-006 | Comprobar el comportamiento y criterio descritos: WebP lossless cuando corresponda sin prometer lossless en recodificación con pérdida | Planned; no ejecutado |
| TST-IMG-007 | IMG-007 | Comprobar el comportamiento y criterio descritos: Preservar alfa y evitar halos | Planned; no ejecutado |
| TST-IMG-008 | IMG-008 | Comprobar el comportamiento y criterio descritos: Generar siete perfiles thumbnail/card/detail/zoom/cutout/hero/category | Planned; no ejecutado |
| TST-IMG-009 | IMG-009 | Comprobar el comportamiento y criterio descritos: Deduplicación SHA-256 y operaciones idempotentes | Planned; no ejecutado |
| TST-IMG-010 | IMG-010 | Comprobar el comportamiento y criterio descritos: Backend revalida archivo antes de publicar | Planned; no ejecutado |
| TST-IMG-011 | IMG-011 | Comprobar el comportamiento y criterio descritos: Upload autorizado; sin endpoint público anónimo | Planned; no ejecutado |
| TST-IMG-012 | IMG-012 | Comprobar el comportamiento y criterio descritos: URLs versionadas, Cache-Control, referencias DB | Planned; no ejecutado |
| TST-IMG-013 | IMG-013 | Comprobar el comportamiento y criterio descritos: Retención configurable de originales y limpieza segura | Planned; no ejecutado |
| TST-IMG-014 | IMG-014 | Comprobar el comportamiento y criterio descritos: F1 tiene procesador/importador local, CMS UI posterior | Planned; no ejecutado |
| TST-IMG-015 | IMG-015 | Comprobar el comportamiento y criterio descritos: Eliminación de fondos es operación separada | Planned; no ejecutado |
| TST-PERF-001 | PERF-001 | Comprobar el comportamiento y criterio descritos: Metas móviles LCP <=2.5s, CLS <=0.1, INP <=200ms reportadas como objetivos | Planned; no ejecutado |
| TST-PERF-002 | PERF-002 | Comprobar el comportamiento y criterio descritos: srcset/sizes, width/height y lazy salvo LCP | Planned; no ejecutado |
| TST-PERF-003 | PERF-003 | Comprobar el comportamiento y criterio descritos: Caché no sirve stock/precio obsoleto para CTA | Planned; no ejecutado |
| TST-PERF-004 | PERF-004 | Comprobar el comportamiento y criterio descritos: Animación no causa reflow ni scroll horizontal | Planned; no ejecutado |
| TST-ACC-001 | ACC-001 | Comprobar el comportamiento y criterio descritos: Objetivo WCAG 2.2 AA medido en implementación | Planned; no ejecutado |
| TST-ACC-002 | ACC-002 | Comprobar el comportamiento y criterio descritos: Semántica, labels, alt y contraste | Planned; no ejecutado |
| TST-ACC-003 | ACC-003 | Comprobar el comportamiento y criterio descritos: Teclado/focus visible y no tapado | Planned; no ejecutado |
| TST-ACC-004 | ACC-004 | Comprobar el comportamiento y criterio descritos: Touch target recomendado 44px | Planned; no ejecutado |
| TST-ACC-005 | ACC-005 | Comprobar el comportamiento y criterio descritos: No depender solo del color | Planned; no ejecutado |
| TST-ACC-006 | ACC-006 | Comprobar el comportamiento y criterio descritos: Dialogs/sheets gestionan focus trap, Escape y retorno | Planned; no ejecutado |
| TST-ACC-007 | ACC-007 | Comprobar el comportamiento y criterio descritos: Reduced motion respeta preferencia | Planned; no ejecutado |
| TST-ACC-008 | ACC-008 | Comprobar el comportamiento y criterio descritos: Anuncio asistivo de resultados/disponibilidad/error | Planned; no ejecutado |
| TST-SEO-001 | SEO-001 | Comprobar el comportamiento y criterio descritos: Title/description/canonical SSR | Planned; no ejecutado |
| TST-SEO-002 | SEO-002 | Comprobar el comportamiento y criterio descritos: Open Graph usa imagen autorizada | Planned; no ejecutado |
| TST-SEO-003 | SEO-003 | Comprobar el comportamiento y criterio descritos: Sitemap y robots para dominio real | Planned; no ejecutado |
| TST-SEO-004 | SEO-004 | Comprobar el comportamiento y criterio descritos: Preview/demo noindex | Planned; no ejecutado |
| TST-SEO-005 | SEO-005 | Comprobar el comportamiento y criterio descritos: JSON-LD Product solo datos reales sin rating/claims inventados | Planned; no ejecutado |
| TST-SEO-006 | SEO-006 | Comprobar el comportamiento y criterio descritos: Productos retirados no se publican disponibles | Planned; no ejecutado |
| TST-COST-001 | COST-001 | Comprobar el comportamiento y criterio descritos: No activación facturable ni garantía coste cero | Planned; no ejecutado |
| TST-COST-002 | COST-002 | Comprobar el comportamiento y criterio descritos: Cuotas Workers y Free verificadas antes de uso | Planned; no ejecutado |
| TST-COST-003 | COST-003 | Comprobar el comportamiento y criterio descritos: R2 límite interno 9GB y alertas 70/85/95% de cuota 10GB-month | Planned; no ejecutado |
| TST-COST-004 | COST-004 | Comprobar el comportamiento y criterio descritos: Control conjunto GB-month y operaciones Class A/B/buckets | Planned; no ejecutado |
| TST-COST-005 | COST-005 | Comprobar el comportamiento y criterio descritos: Precio/fuente/fecha documentados y reevaluados | Planned; no ejecutado |
| TST-COST-006 | COST-006 | Comprobar el comportamiento y criterio descritos: No Workers Paid ni Resend sin autorización | Planned; no ejecutado |
| TST-CMS-001 | CMS-001 | Comprobar el comportamiento y criterio descritos: CMS administra productos/categorías/colecciones/atributos/variantes/stock/precio/descuento | Planned; no ejecutado |
| TST-CMS-002 | CMS-002 | Comprobar el comportamiento y criterio descritos: CMS administra medios/cutouts/banners/WhatsApp/apariencia/publicación | Planned; no ejecutado |
| TST-CMS-003 | CMS-003 | Comprobar el comportamiento y criterio descritos: Admin/Auth/MFA/auditoría/notificaciones están fuera F1 | Planned; no ejecutado |
| TST-CMS-004 | CMS-004 | Comprobar el comportamiento y criterio descritos: CMS comparte contratos/repositorios sin exponer CRUD público | Planned; no ejecutado |
| TST-QA-001 | QA-001 | Comprobar el comportamiento y criterio descritos: Unit money/filtros/variants/qty/serialization/WhatsApp | Planned; no ejecutado |
| TST-QA-002 | QA-002 | Comprobar el comportamiento y criterio descritos: Integration SSR/Postgres/RLS/R2/migraciones | Planned; no ejecutado |
| TST-QA-003 | QA-003 | Comprobar el comportamiento y criterio descritos: E2E público sin auth, cesta, tema y WhatsApp interceptado | Planned; no ejecutado |
| TST-QA-004 | QA-004 | Comprobar el comportamiento y criterio descritos: Visual ambos temas y viewport 320/390/desktop | Planned; no ejecutado |
| TST-QA-005 | QA-005 | Comprobar el comportamiento y criterio descritos: A11y, seguridad, rendimiento y compatibilidad | Planned; no ejecutado |
| TST-QA-006 | QA-006 | Comprobar el comportamiento y criterio descritos: Imágenes EXIF/alfa/limit/hash/dedupe/orphans | Planned; no ejecutado |
| TST-QA-007 | QA-007 | Comprobar el comportamiento y criterio descritos: CI lint/typecheck/unit/build/e2e según entorno | Planned; no ejecutado |
| TST-QA-008 | QA-008 | Comprobar el comportamiento y criterio descritos: Solo evidencia real cuenta como test ejecutado | Planned; no ejecutado |
| TST-IMG-016 | IMG-016 | En CMS futuro validar progreso, cancelación, preview y errores de upload sin exponer endpoint público. | Planned; no ejecutado |
| TST-FR-016 | FR-016 | Verificar que handle y enlace Instagram coinciden con `aura_fitnessportwear` configurado, sin inventar URLs de otras redes. | Planned; no ejecutado |

## Fase 2 — CMS (2026-11-30)
| ID | Caso | Resultado esperado |
|---|---|---|
| TST-CMS-005 | Rutas /admin privadas con layout propio, sin enlace desde la tienda | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-006 | Dashboard solo con métricas reales; «No disponible» cuando no haya datos | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-007 | Productos con borrador/publicado/archivado, previsualización, duplicado sin SKU ni stock, búsqueda y paginación | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-008 | Matriz de variantes sin duplicados, SKU único, límites y edición masiva con vista previa | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-009 | Categorías jerárquicas sin ciclos, colecciones manuales y atributos reutilizables | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-010 | Inventario por variante con movimientos motivados, umbral, histórico y exportación CSV segura | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-011 | Biblioteca multimedia con progreso, cancelación, reintento y vista previa en ambos temas | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-012 | Editor de apariencia estructurado con borrador, vista previa, publicación y restauración | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-013 | Actividad de interés agregada, sin identificar visitantes ni confundir clic con venta | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-014 | Notificaciones con outbox, deduplicación, límites e historial | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-015 | Configuración de marca, moneda, zona horaria, WhatsApp, redes, umbrales y retención | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-013 | Sin registro público; alta de administradores por procedimiento autorizado | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-014 | MFA TOTP obligatorio y AAL2 verificado en servidor | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-015 | Rol único admin; altas y bajas protegidas; no eliminar al último administrador | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-016 | Sesión en cookies seguras, rotación y protección CSRF | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-017 | Admin con noindex y Cache-Control private/no-store; rate limit y cabeceras | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-018 | Auditoría inmutable y redactada de acciones sensibles | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-SEC-019 | anon y usuarios sin rol solo leen contenido publicado y no escriben | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-IMG-017 | Subida autorizada a staging privado y validación en servidor antes de publicar | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-IMG-018 | Dedupe SHA-256, referencias compartidas y no borrar objetos en uso | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-IMG-019 | Límite interno de 9 GB con reservas concurrentes y alertas | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-API-008 | Cada endpoint de administración verifica identidad y rol | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-API-009 | Control de concurrencia con versión y respuesta 409 | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-API-010 | Publicar invalida caché sin exponer borradores | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-DB-012 | Migraciones de administradores, roles y auditoría | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-DB-013 | Ledger de stock inmutable con actor e idempotencia | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-DB-014 | Revisiones de contenido para borrador y restauración | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-DB-015 | Preferencias y outbox de notificaciones | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-UX-011 | Sidebar 248/72 px y drawer móvil accesible | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-UX-012 | Paleta, tipografías y tema claro/oscuro iguales a la web | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-UX-013 | Estados vacío/carga/error/confirmación y aviso de cambios sin guardar | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-UX-014 | Tablas con paginación, filtros y orden en servidor, sin desbordar en móvil | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-QA-009 | Pruebas negativas de permisos: anónimo, sin rol, AAL1, sesión caducada y escalada | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-QA-010 | Pruebas de concurrencia, rollback e integridad de inventario | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-QA-011 | E2E de login/MFA, CRUD, publicación y subida | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-QA-012 | Revisión visual 320/390/768/1440, contraste, teclado y reduced motion | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-COST-007 | Ningún envío real ni activación de Resend sin autorización | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
| TST-CMS-016 | Producto sin público o con valor no válido se rechaza; filtrar por mujer u hombre incluye unisex | Parcial: base de datos comprobada |
| TST-COST-008 | Desarrollo en local, sin proyecto remoto ni recursos facturables | Se cumple de forma observable; pendiente salvo evidencia en la matriz |
