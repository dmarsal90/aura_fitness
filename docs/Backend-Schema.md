# Backend Schema — diseño relacional y primera migración local

**Versión:** 0.1.1 · **Fecha:** 2026-11-28 · **Estado:** TASK-003 en curso; migración escrita, aún no ejecutada

## Estado de implementación
El esquema inicial se materializó en [`supabase/migrations/20261129000000_aura_catalog_schema.sql`](../supabase/migrations/20261129000000_aura_catalog_schema.sql), con configuración local en [`supabase/config.toml`](../supabase/config.toml) y datos de desarrollo explícitamente ficticios y en borrador en [`supabase/seed.sql`](../supabase/seed.sql). Ninguna migración se ha aplicado a una base local o remota todavía. La versión PostgreSQL local se fija en 15, el valor predeterminado documentado por Supabase CLI; antes de enlazar una base alojada deberá igualarse a su versión real. Fuente: [configuración oficial de Supabase CLI](https://supabase.com/docs/guides/local-development/cli/config), consultada el 2026-11-28.

La migración habilita RLS y revoca privilegios públicos/anon/authenticated en las tablas nuevas. No añade políticas de lectura/escritura; el acceso queda cerrado hasta TASK-004.

## Principios/modelos
UUID, timestamps UTC, precios bigint minor + ISO currency, stock integer >=0, slug/SKU unique. Binarios fuera PostgreSQL. DTO público excluye coste/notas/auditoría. RLS/grants mínimos; schema propuesta, no SQL aplicado.

| Entidad | Campos/relaciones clave |
|---|---|
| categories | id, slug unique, name, parent_id self FK, status, order, timestamps |
| collections | id, slug unique, name, description, status |
| products | id, slug unique, name, description, category FK, draft/published/archived, featured, timestamps |
| product_collections | product FK, collection FK, unique pair |
| attributes/attribute_values | key unique, label/type/filterable; value FK, normalized value, optional validated swatch |
| product_variants | product FK, SKU unique, price minor, compare price, currency, stock check, active |
| variant_attribute_values | variant/value FKs, unique pair; regla una value por atributo y combinación por producto |
| media_assets | object key unique, hash, profile, MIME, bytes, dims, alpha, staged/validated/published/deleted |
| product_images/variant_images | FK producto/variante y asset, alt, orden, role, anchor |
| stock_movements | variant FK, delta, reason, reference, created_at; futuro CMS, intent no muta |
| store_settings | key/singleton, locale, currency/phone/origin públicos; secretos excluidos |
| banners | media FK, title, allowlisted target, dates, status; gestión CMS futura |
| interest_events/items | intent idempotency/kind/source/time; item FKs y qty>0, sin PII/IP |

```mermaid
erDiagram
 CATEGORIES ||--o{ PRODUCTS : categoriza
 CATEGORIES ||--o{ CATEGORIES : jerarquia
 PRODUCTS ||--o{ PRODUCT_VARIANTS : contiene
 PRODUCTS }o--o{ COLLECTIONS : agrupa
 ATTRIBUTES ||--o{ ATTRIBUTE_VALUES : define
 PRODUCT_VARIANTS }o--o{ ATTRIBUTE_VALUES : selecciona
 PRODUCTS }o--o{ MEDIA_ASSETS : muestra
 PRODUCT_VARIANTS }o--o{ MEDIA_ASSETS : muestra
 PRODUCT_VARIANTS ||--o{ STOCK_MOVEMENTS : registra
 INTEREST_EVENTS ||--o{ INTEREST_EVENT_ITEMS : contiene
```

## Integridad/índices/identificadores
UUID estables; unique slugs/SKUs, checks precio/stock/qty, FK en joins; índices published/category/slug, variant product/sku/active, media hash/profile, eventos tiempo. Parciales e índices de filtro solo con explain/volumen. Combinación variante debe ser única por producto.

## Acceso/transacciones
Catálogo solo published/active y assets published. Anon no lee evento/borrador/config privada ni muta catálogo/stock/media. Route Nitro escribe intent validado, timestamp server e idempotencia; rate limiting. Futuro Auth/MFA/roles. Cambios futuros stock en transacción + movimiento, no hay checkout.

## Migraciones y contratos
SQL numerado/reproducible local; remote solo autorización, rollback/compensación. Seeds demo no comerciales. Backup/restore definido antes de producción. Contrato TS fuente `reference/aura-web/contracts/catalog-contract.ts`; Zod adapta DTO, fixture USD ficticia. Nunca exponer campos internos.

Fase futura: Auth/admin/auditoría/notificaciones; banners, movimientos stock y administración no implican UI ahora.

## Fase 2 — CMS (2026-11-30)
Estado: la migración inicial y la de políticas de lectura pública (`20261130000000`) se aplican sin errores sobre PostgreSQL 17 desechable y Supabase local, el seed es repetible y las restricciones de stock, SKU, combinación y borrado se comprueban (`pnpm test:db`). No verificado en remoto.

Lectura pública: solo categorías, colecciones y productos publicados; variantes activas de productos visibles; opciones y atributos usados por variantes visibles; medios `published` y `public`; banners vigentes; `store_settings`. Stock es visible porque el catálogo muestra disponibilidad. Movimientos y eventos quedan cerrados.

`products.audience` (`20261130000100`): `women`, `men` o `unisex`, obligatorio y sin valor por defecto. El contrato TypeScript público se ampliará en la fase 3.

Migraciones aditivas previstas: administradores y roles, auditoría (DB-012); actor e idempotencia del ledger (DB-013); revisiones de contenido (DB-014); preferencias y outbox (DB-015); versión, SEO, referencia, moneda, orden y «nuevo» en productos; umbral de stock; reservas de bytes de medios.
