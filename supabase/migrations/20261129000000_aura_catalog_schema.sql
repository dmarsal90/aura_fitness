-- AURA public catalog schema, initial local migration.
-- Do not apply to a hosted project without an explicit deployment/database approval.

begin;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories (id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) between 1 and 120),
  description text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (parent_id is null or parent_id <> id)
);

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) between 1 and 120),
  description text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) between 1 and 180),
  description text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, category_id),
  check (status <> 'published' or published_at is not null)
);

create table public.product_collections (
  product_id uuid not null references public.products (id) on delete cascade,
  collection_id uuid not null references public.collections (id) on delete cascade,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  primary key (product_id, collection_id)
);

create table public.attributes (
  id uuid primary key default gen_random_uuid(),
  key text not null unique check (key ~ '^[a-z][a-z0-9_]{0,63}$'),
  label text not null check (length(btrim(label)) between 1 and 80),
  value_type text not null check (value_type in ('text', 'color', 'size', 'number', 'boolean')),
  filterable boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.attribute_values (
  id uuid primary key default gen_random_uuid(),
  attribute_id uuid not null references public.attributes (id) on delete restrict,
  value text not null check (length(btrim(value)) between 1 and 120),
  normalized_value text not null check (length(btrim(normalized_value)) between 1 and 160),
  swatch_hex text check (swatch_hex is null or swatch_hex ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (attribute_id, normalized_value),
  unique (id, attribute_id)
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete restrict,
  sku text not null unique check (length(btrim(sku)) between 1 and 80),
  price_minor bigint not null check (price_minor >= 0),
  compare_at_price_minor bigint check (compare_at_price_minor is null or compare_at_price_minor > price_minor),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  stock integer not null default 0 check (stock >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, product_id)
);

create table public.variant_attribute_values (
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  attribute_id uuid not null,
  attribute_value_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (variant_id, attribute_id),
  unique (variant_id, attribute_value_id),
  foreign key (attribute_value_id, attribute_id)
    references public.attribute_values (id, attribute_id) on delete restrict
);

-- Enforce unique attribute combinations per product, including the empty combination.
-- The deferred check allows a transaction to replace several option rows atomically.
create function public.enforce_unique_variant_combinations()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  affected_products uuid[] := array[]::uuid[];
  affected_product uuid;
begin
  if tg_table_name = 'product_variants' then
    if tg_op in ('UPDATE', 'DELETE') then
      affected_products := array_append(affected_products, old.product_id);
    end if;
    if tg_op in ('INSERT', 'UPDATE') then
      affected_products := array_append(affected_products, new.product_id);
    end if;
  else
    if tg_op in ('UPDATE', 'DELETE') then
      select product_id into affected_product
      from public.product_variants where id = old.variant_id;
      affected_products := array_append(affected_products, affected_product);
    end if;
    if tg_op in ('INSERT', 'UPDATE') then
      select product_id into affected_product
      from public.product_variants where id = new.variant_id;
      affected_products := array_append(affected_products, affected_product);
    end if;
  end if;

  foreach affected_product in array affected_products loop
    if affected_product is not null and exists (
      select 1
      from (
        select v.id,
          coalesce(
            string_agg(vav.attribute_id::text || '=' || vav.attribute_value_id::text, ',' order by vav.attribute_id),
            ''
          ) as combination_key
        from public.product_variants as v
        left join public.variant_attribute_values as vav on vav.variant_id = v.id
        where v.product_id = affected_product
        group by v.id
      ) as combinations
      group by combinations.combination_key
      having count(*) > 1
    ) then
      raise exception 'Duplicate attribute combination for product %', affected_product
        using errcode = '23505', constraint = 'product_variant_combination_unique';
    end if;
  end loop;

  return null;
end;
$$;

create constraint trigger product_variant_combination_unique
after insert or update or delete on public.product_variants
deferrable initially deferred
for each row execute function public.enforce_unique_variant_combinations();

create constraint trigger variant_attribute_combination_unique
after insert or update or delete on public.variant_attribute_values
deferrable initially deferred
for each row execute function public.enforce_unique_variant_combinations();

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  object_key text not null unique check (object_key <> '' and left(object_key, 1) <> '/' and object_key !~ '(^|/)\.\.(/|$)'),
  sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$'),
  profile text not null check (profile in ('thumbnail', 'card', 'detail', 'zoom', 'cutout', 'hero', 'category')),
  content_type text not null check (content_type in ('image/jpeg', 'image/png', 'image/webp', 'image/avif')),
  byte_size bigint not null check (byte_size > 0),
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  has_alpha boolean not null default false,
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  status text not null default 'staged' check (status in ('staged', 'validated', 'published', 'deleted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (sha256, profile),
  check (status <> 'published' or visibility = 'public')
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete restrict,
  media_asset_id uuid not null references public.media_assets (id) on delete restrict,
  alt_text text not null default '',
  role text not null default 'gallery' check (role in ('primary', 'gallery', 'hero')),
  sort_order integer not null default 0,
  anchor_x numeric(5, 4) check (anchor_x is null or anchor_x between 0 and 1),
  anchor_y numeric(5, 4) check (anchor_y is null or anchor_y between 0 and 1),
  created_at timestamptz not null default now(),
  unique (product_id, media_asset_id)
);

create unique index product_images_one_primary_per_product
  on public.product_images (product_id) where role = 'primary';

create table public.variant_images (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants (id) on delete restrict,
  media_asset_id uuid not null references public.media_assets (id) on delete restrict,
  alt_text text not null default '',
  role text not null default 'gallery' check (role in ('primary', 'gallery', 'cutout')),
  sort_order integer not null default 0,
  anchor_x numeric(5, 4) check (anchor_x is null or anchor_x between 0 and 1),
  anchor_y numeric(5, 4) check (anchor_y is null or anchor_y between 0 and 1),
  created_at timestamptz not null default now(),
  unique (variant_id, media_asset_id)
);

create unique index variant_images_one_primary_per_variant
  on public.variant_images (variant_id) where role = 'primary';

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants (id) on delete restrict,
  quantity_delta integer not null check (quantity_delta <> 0),
  reason text not null check (reason in ('restock', 'correction', 'sale', 'return', 'damage', 'other')),
  reference text,
  note text,
  created_at timestamptz not null default now()
);

create table public.store_settings (
  id boolean primary key default true check (id),
  locale text,
  currency char(3) check (currency is null or currency ~ '^[A-Z]{3}$'),
  whatsapp_phone text check (whatsapp_phone is null or whatsapp_phone ~ '^[1-9][0-9]{7,14}$'),
  canonical_origin text check (canonical_origin is null or canonical_origin ~ '^https://[^[:space:]]+$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.banners (
  id uuid primary key default gen_random_uuid(),
  media_asset_id uuid references public.media_assets (id) on delete restrict,
  title text not null check (length(btrim(title)) between 1 and 180),
  description text not null default '',
  target_path text check (target_path is null or (left(target_path, 1) = '/' and left(target_path, 2) <> '//')),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create table public.interest_events (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique check (length(btrim(idempotency_key)) between 16 and 160),
  kind text not null check (kind in ('interest', 'restock')),
  source text not null check (source in ('product', 'selection')),
  created_at timestamptz not null default now()
);

create table public.interest_event_items (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.interest_events (id) on delete restrict,
  product_id uuid not null,
  variant_id uuid not null,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  foreign key (variant_id, product_id)
    references public.product_variants (id, product_id) on delete restrict,
  unique (event_id, variant_id)
);

create index categories_parent_sort on public.categories (parent_id, sort_order);
create index categories_public_sort on public.categories (sort_order, slug) where status = 'published';
create index collections_public_sort on public.collections (sort_order, slug) where status = 'published';
create index products_public_category on public.products (category_id, published_at desc, id) where status = 'published';
create index products_public_featured on public.products (published_at desc, id) where status = 'published' and featured;
create index product_collections_collection_sort on public.product_collections (collection_id, sort_order, product_id);
create index attribute_values_normalized on public.attribute_values (attribute_id, normalized_value);
create index product_variants_product_active on public.product_variants (product_id, active, id);
create index variant_attribute_values_value_variant on public.variant_attribute_values (attribute_value_id, variant_id);
create index media_assets_public_status on public.media_assets (status, profile) where visibility = 'public';
create index product_images_product_order on public.product_images (product_id, sort_order, id);
create index variant_images_variant_order on public.variant_images (variant_id, sort_order, id);
create index stock_movements_variant_created on public.stock_movements (variant_id, created_at desc);
create index banners_public_schedule on public.banners (starts_at, ends_at, sort_order) where status = 'published';
create index interest_events_created on public.interest_events (created_at desc);
create index interest_event_items_product_variant on public.interest_event_items (product_id, variant_id);

-- Default-deny public access until TASK-004 adds the reviewed public read policies.
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_collections enable row level security;
alter table public.attributes enable row level security;
alter table public.attribute_values enable row level security;
alter table public.product_variants enable row level security;
alter table public.variant_attribute_values enable row level security;
alter table public.media_assets enable row level security;
alter table public.product_images enable row level security;
alter table public.variant_images enable row level security;
alter table public.stock_movements enable row level security;
alter table public.store_settings enable row level security;
alter table public.banners enable row level security;
alter table public.interest_events enable row level security;
alter table public.interest_event_items enable row level security;

revoke all on table
  public.categories, public.collections, public.products, public.product_collections,
  public.attributes, public.attribute_values, public.product_variants,
  public.variant_attribute_values, public.media_assets, public.product_images,
  public.variant_images, public.stock_movements, public.store_settings, public.banners,
  public.interest_events, public.interest_event_items
from public, anon, authenticated;

alter default privileges in schema public revoke all on tables from public, anon, authenticated;

commit;
