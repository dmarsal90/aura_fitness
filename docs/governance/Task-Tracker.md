# Backlog de tareas

**Versión:** 0.1.4 · **Fecha:** 2026-11-29 · **Estado:** Fase 1 autorizada — catálogo público en curso

Estados permitidos: Planned, Ready, In Progress, Blocked, Review, Done. TASK-001 está Done. TASK-002/003/005/007 siguen In Progress; las filas anotan la evidencia y los pendientes. La migración local no se ha ejecutado y el catálogo conectado a datos reales no existe aún.

| ID / fase | Épica y resultado | Pri | Dep. | Requisitos | Criterios de aceptación | Evidencia / estado |
|---|---|---|---|---|---|---|
| TASK-001 F1 | Foundation: revisar convenciones y crear package/lockfile/versiones fijadas | P0 | — | INF-001,QA-001,NFR-001,NFR-003 | git usable; lock reproducible; versiones y compat fechadas | install frozen exit 0; peers check sin hallazgos / Done |
| TASK-002 F1 | Runtime: Nuxt/Nitro Workers + UI deps + binding local | P0 | 001 | INF-002,NFR-001 | build y preview workerd con SSR y binding, sin Node incompat | Propietario informa build y servidor dev funcionando; `pnpm typecheck` pasó en este cambio; preview Workers pendiente / In Progress |
| TASK-003 F1 | Data: migraciones SQL/relaciones/indexes/checks | P0 | 001 | DB-001..010 | Supabase local `db reset` aplica migración y seed idempotente; restricciones/indexes/FK comprobadas | SQL/config/seed escritos; CLI y Docker aún no verificados, no ejecutada / In Progress |
| TASK-004 F1 | Seguridad datos: RLS, grants, repos server-only y mapper DTO | P0 | 002,003 | DB-007,SEC-001,API-001 | anon sin internos/escritura; solo published | tests negativos / Planned |
| TASK-005 F1 | Design shell: tokens, tema, fuente autorizada/fallback y shell accesible | P0 | 002 | UI-001..006,ACC-001 | tema persistente sin flash, teclado/reduced motion | Home revisada por propietario y mejorada; falta auditoría completa de accesibilidad/tema / In Progress |
| TASK-006 F1 | Home: SSR de colecciones/categorías/featured y estados | P1 | 004,005 | FR-001..003 | datos reales, loading/error/empty | E2E / Planned |
| TASK-007 F1 | Catálogo: búsqueda, filtros URL, variantes combinadas, orden/cursor | P0 | 004,006 | FR-002,DB-008 | filtros misma variante; paginación sin duplicados | Ruta `/catalogo` con fixture demo solo en dev; búsqueda por teclado, filtros de talla/color/disponibilidad persistidos en URL y combinación validada en una misma variante. API real, paginación y pruebas pendientes / In Progress; backend bloqueado por 004/006 |
| TASK-008 F1 | Product UI: ficha, galería, card/cutout y fallback | P0 | 005,006 | FR-003,UI-007..014 | overflow/focus/hover/reduced-motion/fallback conformes DESIGN | Ruta demo `/producto/[slug]` enlazada desde tarjeta, selector de combinación y variante agotada deshabilitada; imagen/galería reales, auditoría visual/a11y y pruebas pendientes / In Progress; datos productivos dependen de 004/006 |
| TASK-009 F1 | Dominio variante: atributos, talla/color/cantidad/stock/agotado | P0 | 004,008 | FR-004..005,BR-001..004 | no seleccionar agotada; qty limitada; estado desconocido no disponible | unit/E2E / Planned |
| TASK-010 F1 | Favoritos local + vista | P1 | 005,008 | FR-006,SEC-004 | almacenamiento versionado validado, sin PII/SSR mismatch | E2E / Planned |
| TASK-011 F1 | Cesta consulta: multivariante, editar/quitar y revalidar | P0 | 009 | FR-007..008,BR-005 | total estimado, expirados explícitos, sin reserva | E2E / Planned |
| TASK-012 F1 | Media: schema/port/R2 local y URL versionada | P0 | 003 | IMG-001..005,INF-004 | solo derivado público; staging privado; DB sin blobs | integration / Planned |
| TASK-013 F1 | Image processor/importer perfiles, firma, EXIF/sRGB/alfa/hash/dedupe | P0 | 001,012 | IMG-006..015,COST-003 | límites/rechazos/perfiles medidos, dry-run y cleanup | reporte fixtures / Planned |
| TASK-014 F1 | WhatsApp message/url individual y cesta | P0 | 009,011 | FR-009..010,API-006 | phone real, precio revalidado, no truncado, host fijo | unit/intercept / Planned |
| TASK-015 F1 | Endpoint intent anónimo idempotente y rate limit | P0 | 003,004,014 | FR-011..012,SEC-002,DB-009 | sin PII/IP/stock, best-effort y semántica intent | integration / Planned |
| TASK-016 F1 | SEO SSR, canonical/OG/sitemap/robots/noindex demo | P1 | 006,008,OQ-003 | SEO-001..006 | solo datos reales, sin rating falso | audit SSR / Planned |
| TASK-017 F1 | QA suites: unit/contract/integration/E2E/responsive/a11y | P0 | 005–016 | QA-001..008,ACC-001..005 | acceptance y resultados reales reproducibles | CI / Planned |
| TASK-018 F1 | Security/perf: headers/CSP/rate/deps/CWV | P0 | 002,004,015,017 | SEC-001..012,PERF-001..004 | findings triados, medición con contexto | informe / Planned |
| TASK-019 F1 | Launch readiness: datos/derechos/legal/costes y revisión | P0 | 013–018 | COST-001..005,SEO-006,SEC-012 | bloqueos firmados y owner autoriza deploy por separado | checklist / Planned |
| TASK-020 F2 | CMS Auth/MFA/roles/auditoría | P2 | 019 + nuevo approval | CMS-003,SEC-011 | threat model y ADR/diseño aprobados | review / Planned |
| TASK-021 F2 | CMS CRUD catálogo y publicación | P2 | 020 | CMS-001..004 | permisos/audit/contratos cubiertos | pruebas / Planned |
| TASK-022 F2 | CMS UI media progreso/cancel/preview | P2 | 020,013 | CMS-002,IMG-016 | pipeline autorizado/retry/orphans | E2E / Planned |
| TASK-023 F2 | banners/settings/eventos/Resend | P2 | 020,OQ-010 | CMS-002..004 | permisos, privacidad y coste aprobados | integración / Planned |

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
| TASK-024 F2 | Inventario | P1 | 021 | CMS-010,DB-013,QA-010 | atómico e idempotente | Planned |
| TASK-025 F2 | Apariencia | P1 | 021,022 | CMS-012,DB-014 | borrador, preview, restaurar | Planned |
| TASK-026 F2 | Actividad y dashboard | P1 | 015,021 | CMS-006,013 | solo datos reales | Planned |
| TASK-027 F2 | Cierre y QA | P0 | todas | QA-011,012,SEC-017 | sin bloqueantes | Planned |
| TASK-028 F2 | Documentación del CMS | P0 | — | CMS-005..015 | trazabilidad y ADR | Review |

Actualización de estado: TASK-003 aplica migraciones y seed en PostgreSQL 15 desechable (falta `supabase db reset`). TASK-004: políticas públicas y pruebas negativas hechas; faltan repositorios server-only y DTO. TASK-020 deja de depender de TASK-019.

TASK-020 (2026-11-30): login con TOTP, rol admin, auditoría y panel base verificados en local. Quedan recuperación de acceso y gestión de administradores.

TASK-021 (2026-11-30): parcial — categorías y datos generales de productos.

TASK-021 (2026-11-30): parcial — añadidos variantes, stock, publicación y tienda conectada a la base local.
