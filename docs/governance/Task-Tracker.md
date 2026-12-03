# Backlog de tareas

**Versión:** 0.1.5 · **Fecha:** 2026-12-01 · **Estado:** Fase 1 y fases 0–4 del CMS en curso, en local

Estados permitidos: Planned, Ready, In Progress, Blocked, Review, Done. La última columna refleja el estado al 2026-12-01; Review significa construido en local y pendiente de aceptación. Verificado el 2026-12-01 en `feat/cms-muestras-inventario`: `pnpm lint`, `pnpm typecheck`, `pnpm test` (19/19), `pnpm test:db` y `pnpm build` terminan sin errores. No se repitió la revisión en navegador, `preview` ni dispositivo real.

| ID / fase | Épica y resultado | Pri | Dep. | Requisitos | Criterios de aceptación | Evidencia / estado |
|---|---|---|---|---|---|---|
| TASK-001 F1 | Foundation: revisar convenciones y crear package/lockfile/versiones fijadas | P0 | — | INF-001,QA-001,NFR-001,NFR-003 | git usable; lock reproducible; versiones y compat fechadas | Instalación reproducible y peers sin hallazgos / Done |
| TASK-002 F1 | Runtime: Nuxt/Nitro Workers + UI deps + binding local | P0 | 001 | INF-002,NFR-001 | build y preview workerd con SSR y binding, sin Node incompat | Build pasa; respuesta en `wrangler dev` comprobada para el acceso. Falta recorrer la tienda en `preview` / In Progress |
| TASK-003 F1 | Data: migraciones SQL/relaciones/indexes/checks | P0 | 001 | DB-001..010 | Supabase local `db reset` aplica migración y seed idempotente; restricciones/indexes/FK comprobadas | 8 migraciones y seeds pasan `pnpm test:db`; Supabase local (PG 17) funciona. `supabase db reset` falla con Docker snap; sin base remota / Review |
| TASK-004 F1 | Seguridad datos: RLS, grants, repos server-only y mapper DTO | P0 | 002,003 | DB-007,SEC-001,API-001 | anon sin internos/escritura; solo published | RLS y pruebas negativas en `tests/db/rls.sql`; la tienda lee por rutas de servidor con columnas y DTO públicos / Review |
| TASK-005 F1 | Design shell: tokens, tema, fuente autorizada/fallback y shell accesible | P0 | 002 | UI-001..006,ACC-001 | tema persistente sin flash, teclado/reduced motion | Tokens, fuentes, tema sin flash y reduced motion hechos; falta auditoría de accesibilidad / In Progress |
| TASK-006 F1 | Home: SSR de colecciones/categorías/featured y estados | P1 | 004,005 | FR-001..003 | datos reales, loading/error/empty | Portada con recién llegados, destacados, colecciones y categorías de la base; faltan E2E / Review |
| TASK-007 F1 | Catálogo: búsqueda, filtros URL, variantes combinadas, orden/cursor | P0 | 004,006 | FR-002,DB-008 | filtros misma variante; paginación sin duplicados | Búsqueda, filtros en URL y orden sobre datos reales; filtrado en cliente, sin paginación (tope 500) ni E2E / In Progress |
| TASK-008 F1 | Product UI: ficha, galería, card/cutout y fallback | P0 | 005,006 | FR-003,UI-007..014 | overflow/focus/hover/reduced-motion/fallback conformes DESIGN | Ficha con datos de la base, galería y variantes; faltan fotos reales y auditoría visual/a11y / In Progress |
| TASK-009 F1 | Dominio variante: atributos, talla/color/cantidad/stock/agotado | P0 | 004,008 | FR-004..005,BR-001..004 | no seleccionar agotada; qty limitada; estado desconocido no disponible | Selección de variante, cantidad y agotado con pruebas unitarias; falta E2E / Review |
| TASK-010 F1 | Favoritos local + vista | P1 | 005,008 | FR-006,SEC-004 | almacenamiento versionado validado, sin PII/SSR mismatch | Favoritos locales versionados (`/favoritos`) con prueba unitaria; falta E2E / Review |
| TASK-011 F1 | Cesta consulta: multivariante, editar/quitar y revalidar | P0 | 009 | FR-007..008,BR-005 | total estimado, expirados explícitos, sin reserva | `/seleccion` relee precio y stock antes de consultar; falta E2E / Review |
| TASK-012 F1 | Media: schema/port/R2 local y URL versionada | P0 | 003 | IMG-001..005,INF-004 | solo derivado público; staging privado; DB sin blobs | Fotos en R2 (emulado en local) con copia de 480 px para las tarjetas; los borradores solo los ve la administradora. Falta crear el bucket real, subir las fotos y limpiar huérfanos / In Progress |
| TASK-013 F1 | Image processor/importer perfiles, firma, EXIF/sRGB/alfa/hash/dedupe | P0 | 001,012 | IMG-006..015,COST-003 | límites/rechazos/perfiles medidos, dry-run y cleanup | Redimensionado en navegador, validación en servidor y SHA-256; sin perfiles, importador ni limpieza de huérfanos / In Progress |
| TASK-014 F1 | WhatsApp message/url individual y cesta | P0 | 009,011 | FR-009..010,API-006 | phone real, precio revalidado, no truncado, host fijo | Mensaje y enlace `wa.me` desde ficha y selección con pruebas; falta confirmar el número / Review |
| TASK-015 F1 | Endpoint intent anónimo idempotente y rate limit | P0 | 003,004,014 | FR-011..012,SEC-002,DB-009 | sin PII/IP/stock, best-effort y semántica intent | Registro anónimo idempotente con límite global por minuto en la base; falta límite por cliente antes de desplegar / Review |
| TASK-016 F1 | SEO SSR, canonical/OG/sitemap/robots/noindex demo | P1 | 006,008,OQ-003 | SEO-001..006 | solo datos reales, sin rating falso | Todo el sitio sigue en `noindex`; sin sitemap, robots, canonical ni Open Graph / Planned |
| TASK-017 F1 | QA suites: unit/contract/integration/E2E/responsive/a11y | P0 | 005–016 | QA-001..008,ACC-001..005 | acceptance y resultados reales reproducibles | Unitarias, base de datos, E2E, axe, rendimiento, stock concurrente y CI; catálogo paginado de 10 en 10; falta revisión manual con lector de pantalla y paginar en la base de datos (hoy se descargan hasta 500 productos y se pagina en el navegador) / In Progress |
| TASK-018 F1 | Security/perf: headers/CSP/rate/deps/CWV | P0 | 002,004,015,017 | SEC-001..012,PERF-001..004 | findings triados, medición con contexto | CSP, cabeceras y límites por cliente hechos (2026-12-01); faltan dependencias y mediciones / In progress |
| TASK-019 F1 | Launch readiness: datos/derechos/legal/costes y revisión | P0 | 013–018 | COST-001..005,SEO-006,SEC-012 | bloqueos firmados y owner autoriza deploy por separado | Faltan datos, derechos, legal, dominio y costes / Planned |
| TASK-020 F2 | CMS Auth/MFA/roles/auditoría | P2 | 019 + nuevo approval | CMS-003,SEC-011 | threat model y ADR/diseño aprobados | Acceso con TOTP, rol admin, auditoría y panel en local; recuperación de contraseña por correo y `pnpm admin:reset` para el segundo factor (probado en local); solicitudes de acceso aprobadas por un admin (ADR 0016, sin probar de extremo a extremo ni aplicada en remoto) y registro de logs JSON; falta gestión de administradores ya existentes (PR #5 y #6 abiertos) / Review |
| TASK-021 F2 | CMS CRUD catálogo y publicación | P2 | 020 | CMS-001..004 | permisos/audit/contratos cubiertos | Categorías, productos, variantes, stock y publicación; faltan colecciones, atributos reutilizables, subcategorías, duplicado y edición masiva / In Progress |
| TASK-022 F2 | CMS UI media progreso/cancel/preview | P2 | 020,013 | CMS-002,IMG-016 | pipeline autorizado/retry/orphans | Fotos en alta y ficha de producto; sin biblioteca, progreso, cancelación ni reintento / In Progress |
| TASK-023 F2 | banners/settings/eventos/Resend | P2 | 020,OQ-010 | CMS-002..004 | permisos, privacidad y coste aprobados | Campana de stock y aviso de solicitudes de acceso por Resend (código, sin secretos ni remitente configurados); sin banners ni configuración / In Progress |

## Pruebas requeridas por tarea
Los casos individuales se identifican como `TST-<ID requisito>` en Test-Cases y en la matriz. Aplicar todos los casos de los requisitos vinculados a la tarea; pruebas transversales: TASK-001–002 build/lint/typecheck; TASK-003–004 DB-TEST/SEC-TEST; TASK-005/008 ACC-TEST/E2E visual; TASK-006–011 unit/integration/E2E; TASK-012–013 IMG-TEST; TASK-014–015 CONTRACT/SEC/E2E interceptado; TASK-016 SEO-TEST; TASK-017 QA-TEST; TASK-018 COST/PERF/SEC review; TASK-019 release checklist; tareas CMS pruebas CMS-TEST con entorno aislado. La evidencia es salida real/artefacto, no simulación.

## Desglose por tarea: referencias, artefactos y riesgos
| Tarea | Documentos de referencia | Archivos/artefactos esperados | Riesgo principal |
|---|---|---|---|
| TASK-001 | TRD, Local-Development, AGENTS | package.json, pnpm-lock, lint/typecheck config, .nvmrc, .gitignore, pnpm-workspace.yaml | fijar stack incompatible o pisar repo ajeno |
| TASK-002 | TRD, Architecture-Overview, ADR-0002 | Nuxt config, Wrangler config y spike reproducible | binding/runtime incompatibles o coste runtime |
| TASK-003 | Backend-Schema, ADR-0003 | `supabase/config.toml`, migrations SQL, seed exclusivamente demo/draft y notas de reset | esquema de combinación de variantes o versión PostgreSQL local/remota incompatible |
| TASK-004 | Security-Requirements, API-Contract | server repositories/adapters, RLS policy migration, tests | fuga por grants/RLS o service key |
| TASK-005 | DESIGN, UI-UX-Brief, ADR-0008 | tokens/theme config, shell componentes y tests | flash SSR, fuente sin licencia o contraste fallido |
| TASK-006 | PRD, AppFlow, Data-Flow | páginas home/categoría/colección, data loaders | contenido demo indexado o cache stale |
| TASK-007 | PRD, API-Contract, Test-Cases | catalog page/filter schemas/repository query | combinación falsa de variantes y paging dup |
| TASK-008 | DESIGN, UI-UX-Brief, Image-Pipeline | cards/gallery/product page/media mapper | clipping, desplazamiento o foto sin derechos |
| TASK-009 | Backend-Schema, PRD, AppFlow | domain variant selector/quantity/stock states | stock obsoleto o combinación imposible |
| TASK-010 | Privacy, AppFlow | local schema/favorites page/tests | estado corrupto o SSR mismatch |
| TASK-011 | API-Contract, Privacy | selection state, cart view, revalidation route | confianza en precio/stock cliente |
| TASK-012 | Infrastructure, Backend-Schema | MediaStoragePort/R2 adapter local bindings/schema | publicación accidental de staging |
| TASK-013 | Image-Pipeline, presets | library/import CLI/fixtures/tests/report | pixel bomb, mala calidad o cambio de color |
| TASK-014 | API-Contract, AppFlow, Open-Questions | message/url builder/UI CTA/tests | phone/currency sin confirmar; URL demasiado larga |
| TASK-015 | Security, Privacy, Threat-Model | Nitro route/schema/rate adapter/tests | spam, persistencia PII o confundir intent con venta |
| TASK-016 | TRD, PRD | metadata/sitemap/robots/JSON-LD | indexar demo o datos falsos |
| TASK-017 | Testing Strategy/Acceptance/DoD | unit/integration/E2E/a11y test suites | falsos positivos o dependencia remota |
| TASK-018 | Threat Model, Cost-Control, TRD | hardening configs, measurement/audit report | falsa seguridad o coste/medición no repetible |
| TASK-019 | Deployment-Guide, Open-Questions, Cost-Control | checklist de release firmable, no deploy | publicar sin datos/derechos/presupuesto |
| TASK-020 | CMS contract, Security | ADR, auth threat model, role matrices (F2) | privilegios excesivos/MFA incompleta |
| TASK-021 | CMS contract, Backend-Schema | admin domain/routes/tests (F2, solo aprobación) | IDOR y publicación parcial |
| TASK-022 | Image-Pipeline, Threat-Model | CMS upload UI/workers and integration tests (F2) | payload/memoria y archivo huérfano |
| TASK-023 | Privacy, Cost-Control, CMS contract | approved settings/banner/event/notification modules (F2) | envío no autorizado, privacidad y cobro |

Los archivos son propuestos hasta autorizar implementación. Los tests específicos son todos los `TST-<requirement>` del caso; ver el catálogo completo en Test-Cases.

## Fase 2 — CMS (2026-11-30)
El CMS está autorizado; esta tabla amplía TASK-020..023.

| ID / fase | Resultado | Pri | Dep. | Requisitos | Criterios | Evidencia / estado |
|---|---|---|---|---|---|---|
| TASK-024 F2 | Inventario | P1 | 021 | CMS-010,DB-013,QA-010 | atómico e idempotente | Pantalla con ajustes y movimientos; faltan CSV, filtro de historial, umbral configurable y prueba de concurrencia / In Progress |
| TASK-025 F2 | Apariencia | P1 | 021,022 | CMS-012,DB-014 | borrador, preview, restaurar | Sin empezar / Planned |
| TASK-026 F2 | Actividad y dashboard | P1 | 015,021 | CMS-006,013 | solo datos reales | Dashboard con datos reales; falta la vista de actividad / In Progress |
| TASK-027 F2 | Cierre y QA | P0 | todas | QA-011,012,SEC-017 | sin bloqueantes | Sin empezar / Planned |
| TASK-028 F2 | Documentación del CMS | P0 | — | CMS-005..015 | trazabilidad y ADR | Documentación, ADR y trazabilidad escritas / Review |
