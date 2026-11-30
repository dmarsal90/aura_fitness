-- Made-up data to see the panel with figures. LOCAL ONLY (`pnpm db:demo`); names look real, so never load it on a public project.
-- Safe to repeat: existing rows are left as they are.
begin;

insert into public.categories (slug, name, status, sort_order) values
  ('leggings', 'Leggings', 'published', 1),
  ('tops', 'Tops', 'published', 2),
  ('camisetas', 'Camisetas', 'published', 3),
  ('shorts', 'Shorts', 'published', 4),
  ('sudaderas', 'Sudaderas', 'published', 5),
  ('accesorios', 'Accesorios', 'draft', 6)
on conflict (slug) do nothing;

create temporary table demo_products (slug text, category text, name text, audience text, status text, price integer, stock_m integer, stock_l integer, days_ago integer) on commit drop;
insert into demo_products values
  ('legging-alto', 'leggings', 'Legging de tiro alto', 'women', 'published', 3499, 12, 9, 12),
  ('legging-bolsillos', 'leggings', 'Legging con bolsillos', 'women', 'published', 3699, 3, 0, 9),
  ('top-cruzado', 'tops', 'Top cruzado', 'women', 'published', 2499, 15, 11, 8),
  ('top-seamless', 'tops', 'Top sin costuras', 'women', 'published', 2299, 2, 6, 6),
  ('camiseta-dry', 'camisetas', 'Camiseta transpirable', 'men', 'published', 1999, 20, 14, 5),
  ('camiseta-holgada', 'camisetas', 'Camiseta holgada', 'unisex', 'draft', 1899, 7, 7, 4),
  ('short-correr', 'shorts', 'Short de correr', 'men', 'published', 2199, 0, 0, 3),
  ('biker', 'shorts', 'Biker', 'women', 'published', 2399, 10, 1, 2),
  ('sudadera-capucha', 'sudaderas', 'Sudadera con capucha', 'unisex', 'published', 4499, 8, 5, 1),
  ('sudadera-corta', 'sudaderas', 'Sudadera corta', 'women', 'draft', 4199, 4, 4, 1),
  ('bolsa-gym', 'accesorios', 'Bolsa de gimnasio', 'unisex', 'archived', 2999, 0, 2, 20);

-- Inserted as drafts: publishing needs the variants, which come next.
create temporary table demo_new (slug text) on commit drop;
with inserted as (
  insert into public.products (category_id, slug, name, description, audience, created_at)
  select c.id, d.slug, d.name, '', d.audience, now() - make_interval(days => d.days_ago)
  from demo_products d join public.categories c on c.slug = d.category
  on conflict (slug) do nothing
  returning slug
)
insert into demo_new select slug from inserted;

insert into public.product_variants (product_id, sku, price_minor, currency, stock)
select p.id, upper(d.slug) || '-' || v.size, d.price, 'USD', v.stock
from demo_products d
join public.products p on p.slug = d.slug
cross join lateral (values ('M', d.stock_m), ('L', d.stock_l)) as v(size, stock)
on conflict (sku) do nothing;

-- Sizes make each product's two variants different, which the schema requires.
insert into public.attributes (key, label, value_type, filterable) values ('size', 'Talla', 'size', true)
on conflict (key) do nothing;
insert into public.attribute_values (attribute_id, value, normalized_value)
select a.id, v.value, lower(v.value) from public.attributes a cross join (values ('M'), ('L')) as v(value) where a.key = 'size'
on conflict (attribute_id, normalized_value) do nothing;
insert into public.variant_attribute_values (variant_id, attribute_id, attribute_value_id)
select pv.id, a.id, av.id
from demo_products d
join public.products p on p.slug = d.slug
join public.product_variants pv on pv.product_id = p.id
join public.attributes a on a.key = 'size'
join public.attribute_values av on av.attribute_id = a.id and av.normalized_value = lower(right(pv.sku, 1))
on conflict (variant_id, attribute_id) do nothing;

-- Only products created in this run: a later run keeps whatever you changed.
update public.products p
set status = d.status, published_at = case when d.status = 'published' then now() - make_interval(days => d.days_ago) end
from demo_products d
where p.slug = d.slug and p.slug in (select slug from demo_new) and d.status <> 'draft';

-- Collections and featured products, to try the home page.
insert into public.collections (slug, name, description, status, sort_order) values
  ('entrenamiento', 'Entrenamiento', 'Para moverte sin pensar en la ropa.', 'published', 1),
  ('basicos', 'Básicos', 'Piezas que combinan con todo.', 'published', 2)
on conflict (slug) do nothing;

insert into public.product_collections (product_id, collection_id)
select p.id, c.id
from (values
  ('entrenamiento', 'legging-alto'), ('entrenamiento', 'top-seamless'), ('entrenamiento', 'biker'), ('entrenamiento', 'short-correr'),
  ('basicos', 'sudadera-capucha'), ('basicos', 'camiseta-dry'), ('basicos', 'top-cruzado')
) as link(collection, product)
join public.collections c on c.slug = link.collection
join public.products p on p.slug = link.product
on conflict do nothing;

-- Only while nothing is featured, so your own choice is kept.
update public.products set featured = true
where slug in ('legging-alto', 'top-cruzado', 'biker', 'sudadera-capucha')
  and not exists (select 1 from public.products where featured);

-- Fake WhatsApp interest over the last two weeks.
insert into public.interest_events (idempotency_key, kind, source, created_at)
select format('demo-interest-event-%s-%s', day, n), 'interest', case when n % 3 = 0 then 'selection' else 'product' end,
  now() - make_interval(days => day, mins => n)
from generate_series(0, 13) as day
cross join lateral generate_series(1, 2 + (day * 5 + 3) % 7) as n
on conflict (idempotency_key) do nothing;

commit;
