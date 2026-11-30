# Auditoría documental — AURA Fitnessportwear

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Ejecutada; hay bloqueos externos y verificaciones de implementación pendientes.

## Método y evidencia
Inspección del contenido raíz y del ZIP; extracción local en `reference/aura-web/`; lectura de los documentos, contrato, fixture y tokens; apertura visual de ambos mockups y del icono original recortado y derivado; consulta de referencias Apple/Oura/Nike; comprobación automática de estructura requerida, enlaces Markdown relativos, unicidad y campos del RTM, enlaces a tareas y casos de prueba; inspección de costes/compatibilidad en fuentes oficiales. La comprobación no es una auditoría de aplicación: el repositorio Git sí es usable, pero todavía no contiene aplicación.

Estados: **PASS** comprobado en los artefactos disponibles; **FAIL** contradicción existente; **BLOCKED** depende de decisión, recurso o ejecución futura. PASS no afirma implementación.

## Resultados

| Comprobación | Estado | Resultado verificable |
|---|---|---|
| Documentos obligatorios presentes | PASS | Todos los paths requeridos existen, incluido AGENTS y los 9 ADR. |
| Referencias internas de Markdown | PASS | Revisión posterior a generar la matriz: ningún enlace relativo a archivo inexistente. |
| Prompt y paquete de recursos revisados | PASS | Prompt raíz y copia en ZIP leídos; paquete completo extraído y textos técnicos examinados. |
| Ambos mockups inspeccionados individualmente | PASS | Se reconocieron elementos descartados según el prompt. |
| Recursos de marca y tokens revisados | PASS | Archivos y dimensiones examinados; icono visualmente abierto. |
| Referencias Apple/Oura/Nike consultadas | PASS | Documentos design-md remotos abiertos el 2026-11-28. Shopify/Linear no se inspeccionaron: reservados al CMS futuro. |
| 148 requisitos identificados, IDs únicos | PASS | FR 16, NFR 8, UI 15, UX 10, BR 7, SEC 12, DB 11, API 7, INF 10, IMG 16, PERF 4, ACC 8, SEO 6, COST 6, CMS 4, QA 8. |
| Cada requisito tiene fuente, documento, fase, tarea, caso y estado/evidencia | PASS | Columnas completas en matriz; casos `TST-<ID>` en catálogo de pruebas. |
| Tareas con requisitos, dependencias, criterios, prioridad, pruebas, referencias, artefactos y riesgos | PASS | 23 tareas F1/F2 en Task-Tracker; tareas Planned. Los requisitos del tracker existen en matriz. |
| Nueve ADR documentados y estado explícito | PASS | No se sustituyeron decisiones históricas. ADR-0005 queda Proposed. |
| Stack/plataforma y cuotas oficiales consultadas con fecha | PASS | Cloudflare Workers/Nuxt/R2, Supabase y Resend contrastados en fuentes oficiales; límites anotados como mutables. |
| Versiones exactas de dependencias y compatibilidad del proyecto | BLOCKED | No hay `package.json`/lockfile ni versiones seleccionadas; no se inventaron. TASK-001/002 deberá fijarlas y ejecutar build real. |
| Compatibilidad de codecs/Web APIs en móviles objetivo | BLOCKED | Docs estándar y proyectos upstream revisados; falta matriz runtime, navegadores/dispositivos reales y medición de memoria/calidad. |
| Logo proporcionado y descriptor textual coherente | BLOCKED | El recorte y derivados muestran se aportó un PNG transparente de 719×1483 y se copió sin modificar a `public/brand/aura-logo.png`. Su tagline integrado “Fitness & sportswear” difiere del descriptor de texto aprobado `FITNESSPORTWEAR`; la publicación debe confirmar esta identidad. OQ-015. |
| Datos comerciales reales y publicables | BLOCKED | Sin teléfono, moneda, dominio, catálogo/stock, fotografías autorizadas, licencia Arista ni textos legales; OQ-001..008. El logo aportado se usa provisionalmente; OQ-015 requiere confirmar tagline para publicación. |
| Raíz y estado del repositorio Git | PASS | Checkout efectivo `aura_fitness/`, rama `main`, commit inicial; solo README preexistente. El contenedor de inputs no era la raíz Git. Documentación se encuentra en checkout, sin commit/push. |
| PostgreSQL/R2 remotos, migraciones, despliegue y costes | BLOCKED | No existen servicios ni credenciales configurados; no se ejecutó operación remota, como exige Fase 0. |
| Base PostgreSQL y R2 contemplados desde F1 | PASS | Esquema, puertos, data-flow, RLS, pipeline e infraestructura especificados; ejecución es pendiente. |
| Pipeline F1 local y futura UI CMS | PASS | Importador local F1, validación servidor y separación explícita de UI CMS F2 documentados. |
| Catálogo anónimo, sin checkout/pagos/CMS en F1 y WhatsApp como contacto | PASS | PRD, flujos, arquitectura, seguridad y ADR mantienen límites; no se generó código de aplicación. |
| Control de costes y alternativas de continuidad | PASS | Cuotas/riesgos y monitoreo documentados; presupuesto y tier de producción siguen por decidir. |
| Seguridad, privacidad, backup y threat model | PASS | Controles definidos; ninguna medida ha sido probada en app. |
| Pruebas de aplicación ejecutadas | BLOCKED | No hay código de aplicación. No se simularon resultados; únicamente se hicieron inspecciones documentales. |
| Secretos o credenciales en documentos generados | PASS | Búsqueda visual de documentos de configuración y env; solo nombres de variables/valores de ejemplo, sin credenciales. Repetir secret scan en CI cuando exista app. |
| Documentos no afirman que la app esté implementada | PASS | Estado, handoff y estrategia indican planificación; no se declara prueba/build de aplicación. |

## Inconsistencias y limitaciones
1. El prompt de fase 0 menciona `reference/aura-web/PROMPT_CODEX.md`, que no existía originalmente en raíz; el archivo equivalente estaba dentro del ZIP y ahora existe en la extracción de referencia. Además, la raíz contiene `AURA_PROMPT_CODEX_WEB_v2.md`.
2. El README del paquete describe el icono como sin aro; visualmente quedan píxeles de color en el perímetro. El requisito aprobado exige quitarlos, pero hace falta master limpio/autorizado (OQ-015); no retocar de forma unilateral.
3. El primer mockup incluye Cuenta, moneda MXN y decoraciones coloreadas que contradicen el prompt. Se consideran expresamente descartadas; segundo mockup es solo composición conceptual.
4. Recursos demo incluyen USD y producto ficticio. No sirven como precio, stock o mercancía real.
5. Compatibilidad plataforma Nuxt/Workers está descrita oficialmente, pero versión de dependencia, integración PostgreSQL en edge y build de este proyecto siguen sin verificar.
6. La carpeta contenedora inicial no coincidía con la raíz Git; el checkout real se descubrió en `aura_fitness/` y los entregables se colocaron en esa raíz para su trazabilidad.
7. Las cuotas/precios se consultaron el 2026-11-28 y pueden cambiar. La capa gratuita no garantiza coste cero.

## Cierre
La documentación obligatoria, trazabilidad y auditoría Fase 0 están completas como fuente de planificación. Las preguntas abiertas son dependencias para construir o publicar partes de Fase 1; no invalidan la entrega documental. El propietario autorizó Fase 1 el 2026-11-28; seguimiento real de TASK-001:

| Comprobación | Estado | Evidencia actual |
|---|---|---|
| Versiones foundation fijadas y sustentadas por fuentes oficiales | PASS | Nuxt 4.7.0, `@nuxt/eslint` 1.16.0, ESLint 10.16.0, TypeScript 5.9.3; Node 22.22.2 y pnpm 12.11.2 disponibles localmente. Compatibilidad documentada en TRD. |
| Lockfile reproducible | PASS | `pnpm install --frozen-lockfile --store-dir=.pnpm-store` completó exit 0; pnpm ejecutó `esbuild` autorizado y `nuxt prepare`. |
| Peer dependencies de foundation | PASS | `pnpm peers check`: “No peer dependency issues found”. |
| Lint, typecheck y build Nuxt del repositorio | BLOCKED | No ejecutados; páginas y configuración de Workers están en tareas posteriores. No se declara build verificado. |
| Logo PNG recibido | PASS | `public/brand/aura-logo.png`, 719×1483 RGBA; SHA-256 `185f4816a5580f6b589e19954d1fbce7599ef9cc9c137a9814d60055c72f21d9`. No se alteró el contenido. |
| Ruta Nuxt/Cloudflare única confirmada | BLOCKED | Guía actual Nuxt usa Workers Assets/autoconfiguración; guía de migración usa Nitro v2 `cloudflare_module`. OQ-016; TASK-002 validará ruta actual mediante build y preview local. |
| PR remoto bajo la cuenta del propietario, sin coautoría | PASS | PR #1 abierto desde `codex/task-001-foundation`, commit `4766ef76aec5891fccf4c64fbc92b9025747c7be`: https://github.com/dmarsal90/aura_fitness/pull/1. Publicado mediante la conexión GitHub autenticada del propietario. `gh` local sigue con token inválido y git push local no resolvió DNS. |

## Fase 2 — CMS (2026-11-30)
| Área | Resultado | Evidencia |
|---|---|---|
| Estilos y temas reutilizables | PASS | tokens y `main.css` |
| Esquema de catálogo | PASS parcial | `pnpm test:db` |
| Lectura pública y negación de escritura | PASS en PostgreSQL 15; pendiente en Supabase | `tests/db/rls.sql` |
| Auth, roles, auditoría, API | FAIL | no existen |
| Imágenes/R2, WhatsApp, eventos | FAIL | solo documentación y tabla |
| Pruebas E2E y visuales automatizadas | FAIL | no instaladas |
| Paquete de diseño del CMS | Sustituido | CMS-DESIGN.md |
