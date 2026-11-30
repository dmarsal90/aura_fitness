-- Local-only sample rows for schema and repository development.
-- Every row is fictitious and stays draft; never publish as store inventory.
begin;

insert into public.categories (slug, name, status)
values ('ropa-deportiva-demo', 'Ropa deportiva (demo)', 'draft')
on conflict (slug) do nothing;

insert into public.collections (slug, name, description, status)
values ('esenciales-demo', 'Esenciales (demo)', 'Colección ficticia de desarrollo.', 'draft')
on conflict (slug) do nothing;

insert into public.attributes (key, label, value_type, filterable)
values ('color', 'Color', 'color', true), ('size', 'Talla', 'size', true)
on conflict (key) do nothing;

insert into public.attribute_values (attribute_id, value, normalized_value, swatch_hex)
select a.id, values_to_add.value, values_to_add.normalized_value, values_to_add.swatch_hex
from (values
  ('color', 'Negro', 'negro', '#222222'),
  ('size', 'M', 'm', null::text),
  ('size', 'L', 'l', null::text)
) as values_to_add(attribute_key, value, normalized_value, swatch_hex)
join public.attributes as a on a.key = values_to_add.attribute_key
on conflict (attribute_id, normalized_value) do nothing;

insert into public.products (category_id, slug, name, description, status, featured, audience)
select c.id, 'pullover-demo', 'Pullover de ejemplo (demo)',
  'Producto ficticio para desarrollo; no disponible para venta.', 'draft', false, 'unisex'
from public.categories as c
where c.slug = 'ropa-deportiva-demo'
on conflict (slug) do nothing;

insert into public.product_collections (product_id, collection_id)
select p.id, c.id
from public.products as p
join public.collections as c on c.slug = 'esenciales-demo'
where p.slug = 'pullover-demo'
on conflict (product_id, collection_id) do nothing;

insert into public.product_variants (product_id, sku, price_minor, currency, stock, active)
select p.id, v.sku, 2999, 'USD', v.stock, true
from public.products as p
cross join (values ('DEMO-01-N-M', 5), ('DEMO-01-N-L', 0)) as v(sku, stock)
where p.slug = 'pullover-demo'
on conflict (sku) do nothing;

insert into public.variant_attribute_values (variant_id, attribute_id, attribute_value_id)
select v.id, a.id, av.id
from public.product_variants as v
join public.products as p on p.id = v.product_id and p.slug = 'pullover-demo'
join public.attributes as a on a.key = 'color'
join public.attribute_values as av on av.attribute_id = a.id and av.normalized_value = 'negro'
where v.sku in ('DEMO-01-N-M', 'DEMO-01-N-L')
on conflict (variant_id, attribute_id) do nothing;

insert into public.variant_attribute_values (variant_id, attribute_id, attribute_value_id)
select v.id, a.id, av.id
from public.product_variants as v
join public.products as p on p.id = v.product_id and p.slug = 'pullover-demo'
join public.attributes as a on a.key = 'size'
join public.attribute_values as av on av.attribute_id = a.id
  and av.normalized_value = case v.sku when 'DEMO-01-N-M' then 'm' when 'DEMO-01-N-L' then 'l' end
where v.sku in ('DEMO-01-N-M', 'DEMO-01-N-L')
on conflict (variant_id, attribute_id) do nothing;

commit;
