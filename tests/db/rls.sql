-- Assertions for constraints and public read access. Any failed assert aborts the run.
begin;

create function public.expect_error(statement text, expected text) returns void language plpgsql as $$
begin
  begin
    execute statement;
    set constraints all immediate;
  exception when others then
    if sqlstate = expected then return; end if;
    raise exception 'expected % but got %: % (%)', expected, sqlstate, sqlerrm, statement;
  end;
  raise exception 'expected % but statement succeeded: %', expected, statement;
end $$;
grant execute on function public.expect_error to anon, authenticated;

-- Constraints (as owner).
select public.expect_error($q$update public.product_variants set stock = -1$q$, '23514');
select public.expect_error($q$update public.product_variants set sku = 'PULL-N-M' where sku = 'PULL-N-L'$q$, '23505');
select public.expect_error($q$update public.variant_attribute_values x set attribute_value_id = (select id from public.attribute_values where normalized_value = 'm')
  where x.attribute_id = (select id from public.attributes where key = 'size')$q$, '23505');
select public.expect_error($q$delete from public.categories$q$, '23503');
select public.expect_error($q$update public.products set audience = 'kids'$q$, '23514');
select public.expect_error($q$update public.products set audience = null$q$, '23502');

-- Everything seeded is draft: the public sees nothing.
set local role anon;
do $$ begin
  assert (select count(*) from public.categories) = 0, 'draft category visible';
  assert (select count(*) from public.products) = 0, 'draft product visible';
  assert (select count(*) from public.product_variants) = 0, 'draft variant visible';
  assert (select count(*) from public.variant_attribute_values) = 0, 'draft option visible';
  assert (select count(*) from public.attributes) = 0, 'unused attribute visible';
end $$;
reset role;

-- Publishing the product alone is not enough while its category is draft.
update public.products set status = 'published', published_at = now();
set local role anon;
do $$ begin assert (select count(*) from public.products) = 0, 'product of a draft category visible'; end $$;
reset role;

update public.categories set status = 'published';
update public.product_variants set active = false where sku = 'PULL-N-L';
insert into public.media_assets (object_key, sha256, profile, content_type, byte_size, width, height)
  values ('staging/a.webp', repeat('a', 64), 'card', 'image/webp', 1, 1, 1);
insert into public.product_images (product_id, media_asset_id) select p.id, m.id from public.products p, public.media_assets m;

set local role anon;
do $$ begin
  assert (select count(*) from public.products) = 1, 'published product hidden';
  assert (select count(*) from public.product_variants) = 1, 'inactive variant visible';
  assert (select count(*) from public.attribute_values) = 2, 'values of inactive variants leak';
  assert (select count(*) from public.attributes) = 2, 'used attributes hidden';
  assert (select count(*) from public.collections) = 0, 'draft collection visible';
  assert (select count(*) from public.product_collections) = 0, 'link to draft collection visible';
  assert (select count(*) from public.media_assets) = 0, 'staged media visible';
  assert (select count(*) from public.product_images) = 0, 'link to staged media visible';
end $$;

-- Public roles can never write, and internal tables are unreadable.
select public.expect_error(statement, '42501') from unnest(array[
  'insert into public.categories (slug, name) values (''x'', ''x'')',
  'update public.product_variants set stock = 99',
  'delete from public.products',
  'update public.store_settings set currency = ''USD''',
  'select * from public.stock_movements',
  'select * from public.interest_events',
  'select * from public.interest_event_items',
  'insert into public.interest_events (idempotency_key, kind, source) values (repeat(''k'', 20), ''interest'', ''product'')'
]) as statement;

set local role authenticated;
-- Signed in without the admin role: row security leaves nothing to change.
with changed as (update public.products set name = 'x' returning 1) select set_config('test.changed', count(*)::text, true) from changed;
do $$ begin assert current_setting('test.changed') = '0', 'non-admin updated products'; end $$;
select public.expect_error($q$insert into public.categories (slug, name) values ('intruso', 'Intruso')$q$, '42501');
do $$ begin assert (select count(*) from public.stock_movements) = 0, 'non-admin reads the ledger'; end $$;

-- Admin access. Two throwaway accounts, rolled back with everything else.
reset role;
insert into auth.users (id) values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');
delete from public.audit_log;
insert into public.admin_users (user_id) values ('00000000-0000-0000-0000-00000000000a');

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","aal":"aal2"}';
do $$ begin
  assert not public.is_admin(), 'non-admin passes is_admin';
  assert not exists (select 1 from public.admin_users where user_id <> auth.uid()), 'sees other admins';
end $$;
select public.expect_error($q$select public.log_admin_event('login')$q$, '42501');
select public.expect_error($q$insert into public.admin_users (user_id) values ('00000000-0000-0000-0000-00000000000b')$q$, '42501');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","aal":"aal1"}';
do $$ begin
  assert not public.is_admin(), 'admin without second factor passes is_admin';
  assert (select count(*) from public.admin_users where user_id = auth.uid()) = 1, 'admin cannot see own row';
end $$;
select public.expect_error($q$select public.log_admin_event('login')$q$, '42501');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","aal":"aal2"}';
select public.log_admin_event('login');
do $$ begin
  assert public.is_admin(), 'admin with aal2 rejected';
  assert (select count(*) from public.audit_log where actor_id = auth.uid()) = 1, 'event not recorded';
end $$;
select public.expect_error($q$select public.log_admin_event('anything')$q$, '23514');
select public.expect_error('delete from public.audit_log', '42501');
select public.expect_error($q$insert into public.audit_log (actor_id, action) values (auth.uid(), 'login')$q$, '42501');

set local role anon;
select public.expect_error('select * from public.admin_users', '42501');
select public.expect_error('select * from public.audit_log', '42501');
select public.expect_error('select public.is_admin()', '42501');

reset role;
-- Only removable while another admin remains. Skipped rows from a real local admin are fine.
insert into public.admin_users (user_id) values ('00000000-0000-0000-0000-00000000000b');
delete from public.admin_users where user_id = '00000000-0000-0000-0000-00000000000b';
select public.expect_error('delete from public.admin_users', '23514');

-- Catalog writes need the admin role and the second factor.
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","aal":"aal1"}';
select public.expect_error($q$insert into public.categories (slug, name) values ('sin-factor', 'Sin factor')$q$, '42501');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","aal":"aal2"}';
insert into public.categories (slug, name) values ('de-admin', 'De admin');
do $$
declare before timestamptz; after timestamptz;
begin
  select updated_at into before from public.categories where slug = 'de-admin';
  update public.categories set name = 'De admin 2' where slug = 'de-admin';
  select updated_at into after from public.categories where slug = 'de-admin';
  assert after > before, 'updated_at did not move';
  insert into public.products (category_id, slug, name, audience)
    select id, 'borrador-de-admin', 'Borrador', 'unisex' from public.categories where slug = 'de-admin';
  assert exists (select 1 from public.products where slug = 'borrador-de-admin' and status = 'draft'), 'admin cannot see drafts';
  perform count(*) from public.product_variants;
  perform count(*) from public.interest_events;
end $$;
select public.expect_error($q$delete from public.categories where slug = 'de-admin'$q$, '23503');
select public.expect_error($q$insert into public.interest_events (idempotency_key, kind, source) values (repeat('k', 20), 'interest', 'product')$q$, '42501');
select public.expect_error('delete from public.products', '42501');

-- Variants, publishing and stock.
reset role;
insert into public.categories (slug, name, status) values ('prueba-stock', 'Prueba', 'published');
insert into public.products (id, category_id, slug, name, audience)
  select '00000000-0000-0000-0000-0000000000f1', id, 'prueba-stock', 'Prueba', 'unisex' from public.categories where slug = 'prueba-stock';

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","aal":"aal2"}';
select public.expect_error($q$select public.save_variant('00000000-0000-0000-0000-0000000000f1', null, 'X', 100, null, 'USD', true, 'M', '', null, 1, null)$q$, '42501');
select public.expect_error($q$select public.adjust_stock(gen_random_uuid(), 1, 'restock', null, 'k')$q$, '42501');
select public.expect_error('select public.remove_product_image(gen_random_uuid())', '42501');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","aal":"aal2"}';
select public.expect_error($q$update public.products set status = 'published' where slug = 'prueba-stock'$q$, 'AU001');
select public.save_variant('00000000-0000-0000-0000-0000000000f1', null, 'PRUEBA-M', 1000, null, 'USD', true, 'M', 'Negro', '#000000', 3, null);
select public.expect_error($q$select public.save_variant('00000000-0000-0000-0000-0000000000f1', null, 'PRUEBA-M2', 1000, null, 'USD', true, 'm', 'negro', null, 0, null)$q$, '23505');
select public.expect_error($q$update public.product_variants set stock = 99$q$, '42501');
update public.products set status = 'published' where slug = 'prueba-stock';
do $$
declare v public.product_variants;
begin
  select * into v from public.product_variants where sku = 'PRUEBA-M';
  assert (select published_at from public.products where slug = 'prueba-stock') is not null, 'published_at not set';
  assert public.adjust_stock(v.id, -2, 'sale', '', 'venta-1') = 1, 'sale not applied';
  assert public.adjust_stock(v.id, -2, 'sale', '', 'venta-1') = 1, 'repeated sale applied twice';
  assert (select count(*) from public.stock_movements where variant_id = v.id) = 2, 'ledger wrong';
  perform public.expect_error(format($q$select public.adjust_stock(%L, -5, 'sale', '', 'venta-2')$q$, v.id), 'AU002');
  perform public.expect_error(format($q$select public.adjust_stock(%L, 1, 'sale', '', 'venta-3')$q$, v.id), '23514');
  select * into v from public.product_variants where sku = 'PRUEBA-M';
  perform public.expect_error(format($q$select public.save_variant(%L, %L, 'PRUEBA-M', 1000, null, 'USD', false, 'M', 'Negro', null, 0, %L)$q$, v.product_id, v.id, v.updated_at), 'AU003');
  perform public.expect_error(format($q$select public.save_variant(%L, %L, 'PRUEBA-M', 1000, null, 'USD', true, 'M', 'Negro', null, 0, '2000-01-01')$q$, v.product_id, v.id), 'AU004');
end $$;
select public.expect_error('delete from public.stock_movements', '42501');

do $$
declare
  v_product uuid := (select id from public.products where slug = 'prueba-stock');
  a uuid; b uuid;
begin
  a := public.add_product_image(v_product, 'products/a.webp', repeat('a', 64), 'image/webp', 100, 10, 10);
  b := public.add_product_image(v_product, 'products/b.webp', repeat('b', 64), 'image/webp', 100, 10, 10);
  assert public.add_product_image(v_product, 'products/a.webp', repeat('a', 64), 'image/webp', 100, 10, 10) = a, 'same photo added twice';
  perform public.arrange_product_images(v_product, jsonb_build_array(jsonb_build_object('id', b, 'alt', 'Frente'), jsonb_build_object('id', a)));
  assert (select array_agg(id order by sort_order) from public.product_images where product_id = v_product) = array[b, a], 'order not saved';
  perform public.expect_error(format($q$select public.arrange_product_images(%L, jsonb_build_array(jsonb_build_object('id', %L)))$q$, v_product, a), 'AU004');
  assert public.remove_product_image(a) = 'products/a.webp', 'orphan key not returned';
end $$;
select public.expect_error('delete from public.product_images', '42501');

set local role anon;
do $$ begin
  assert (select count(*) from public.product_variants where sku = 'PRUEBA-M') = 1, 'published variant hidden from the public';
  assert (select count(*) from public.product_images i join public.products p on p.id = i.product_id where p.slug = 'prueba-stock') = 1, 'published photo hidden from the public';
end $$;
select public.expect_error($q$select public.adjust_stock(gen_random_uuid(), 1, 'restock', null, 'k')$q$, '42501');

do $$
declare v uuid := (select id from public.product_variants where sku = 'PRUEBA-M');
begin
  perform public.record_interest('clave-de-prueba-0001', 'interest', 'product', jsonb_build_array(jsonb_build_object('variant_id', v, 'quantity', 2)));
  perform public.record_interest('clave-de-prueba-0001', 'interest', 'product', jsonb_build_array(jsonb_build_object('variant_id', v, 'quantity', 2)));
  perform public.expect_error(format($q$select public.record_interest('clave-de-prueba-0002', 'interest', 'product', jsonb_build_array(jsonb_build_object('variant_id', %L, 'quantity', 1), jsonb_build_object('variant_id', gen_random_uuid(), 'quantity', 1)))$q$, v), '23514');
end $$;
select public.expect_error('insert into public.interest_events (idempotency_key, kind, source) values (''clave-directa-00001'', ''interest'', ''product'')', '42501');

-- Access requests: closed to the public, one open request per address.
reset role;
insert into public.access_requests (email, name) values ('nueva@example.com', 'Nueva');
select public.expect_error($q$insert into public.access_requests (email, name) values ('nueva@example.com', 'Otra')$q$, '23505');
select public.expect_error($q$insert into public.access_requests (email, name) values ('Mayus@example.com', 'X')$q$, '23514');
set local role anon;
select public.expect_error($q$select * from public.access_requests$q$, '42501');
select public.expect_error($q$insert into public.access_requests (email, name) values ('a@example.com', 'A')$q$, '42501');
reset role;
set local request.jwt.claims = '';
set local role authenticated;
do $$ begin assert (select count(*) from public.access_requests) = 0, 'a non-admin reads access requests'; end $$;
reset role;

rollback;
