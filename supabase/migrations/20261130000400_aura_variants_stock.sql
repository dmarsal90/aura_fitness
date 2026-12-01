-- Variants, stock and publishing. Multi-table writes go through functions that check the admin
-- themselves, so no table gets direct write access and stock can only move with a ledger entry.
begin;

grant select on public.stock_movements to authenticated;
create policy admin_read on public.stock_movements for select to authenticated using (public.is_admin());
create policy admin_read on public.attributes for select to authenticated using (public.is_admin());
create policy admin_read on public.attribute_values for select to authenticated using (public.is_admin());
create policy admin_read on public.variant_attribute_values for select to authenticated using (public.is_admin());

alter table public.stock_movements add column actor_id uuid, add column idempotency_key text unique;

create trigger touch_updated_at before update on public.product_variants
for each row execute function public.touch_updated_at();

-- AU001: a product needs an active variant with a price before it can be published.
create function public.require_sellable_to_publish() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    if not exists (select 1 from public.product_variants where product_id = new.id and active and price_minor > 0) then
      raise exception 'product has no sellable variant' using errcode = 'AU001';
    end if;
    new.published_at := coalesce(new.published_at, now());
  end if;
  return new;
end $$;
create trigger require_sellable_to_publish before insert or update on public.products
for each row execute function public.require_sellable_to_publish();

-- Creates (p_variant null) or edits a variant with its size and colour. Stock is only set at creation.
create function public.save_variant(
  p_product uuid, p_variant uuid, p_sku text, p_price bigint, p_compare bigint, p_currency text, p_active boolean,
  p_size text, p_color text, p_swatch text, p_initial_stock integer, p_updated_at timestamptz
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := p_variant;
  v_attribute uuid;
  v_value uuid;
  item record;
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  -- One change at a time per product, so the checks below see the final state.
  perform 1 from public.products where id = p_product for update;
  if not found then raise exception 'no such product' using errcode = 'P0002'; end if;

  if v_id is null then
    if (select count(*) from public.product_variants where product_id = p_product) >= 100 then
      raise exception 'too many variants' using errcode = '23514';
    end if;
    insert into public.product_variants (product_id, sku, price_minor, compare_at_price_minor, currency, active, stock)
    values (p_product, btrim(p_sku), p_price, p_compare, p_currency, p_active, p_initial_stock)
    returning id into v_id;
    if p_initial_stock > 0 then
      insert into public.stock_movements (variant_id, quantity_delta, reason, note, actor_id)
      values (v_id, p_initial_stock, 'restock', 'Stock inicial', auth.uid());
    end if;
  else
    update public.product_variants
    set sku = btrim(p_sku), price_minor = p_price, compare_at_price_minor = p_compare, currency = p_currency, active = p_active
    where id = v_id and product_id = p_product and updated_at = p_updated_at;
    if not found then raise exception 'variant changed' using errcode = 'AU004'; end if;
  end if;

  for item in
    select * from (values ('size', 'Talla', btrim(coalesce(p_size, '')), null::text),
                          ('color', 'Color', btrim(coalesce(p_color, '')), p_swatch)) as t(key, label, value, swatch)
  loop
    insert into public.attributes (key, label, value_type, filterable) values (item.key, item.label, item.key, true)
    on conflict (key) do nothing;
    select id into v_attribute from public.attributes where key = item.key;
    delete from public.variant_attribute_values where variant_id = v_id and attribute_id = v_attribute;
    if item.value <> '' then
      insert into public.attribute_values (attribute_id, value, normalized_value, swatch_hex)
      values (v_attribute, item.value, lower(item.value), item.swatch)
      on conflict (attribute_id, normalized_value)
      do update set swatch_hex = coalesce(excluded.swatch_hex, public.attribute_values.swatch_hex)
      returning id into v_value;
      insert into public.variant_attribute_values (variant_id, attribute_id, attribute_value_id)
      values (v_id, v_attribute, v_value);
    end if;
  end loop;

  -- AU003: a published product cannot be left with nothing to sell.
  if exists (select 1 from public.products where id = p_product and status = 'published')
     and not exists (select 1 from public.product_variants where product_id = p_product and active and price_minor > 0) then
    raise exception 'published product needs a sellable variant' using errcode = 'AU003';
  end if;
  return v_id;
end $$;

-- Moves stock and records why. Repeating the same key does nothing the second time.
create function public.adjust_stock(p_variant uuid, p_delta integer, p_reason text, p_note text, p_key text) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  v_stock integer;
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  if (p_reason in ('restock', 'return') and p_delta < 0) or (p_reason in ('sale', 'damage') and p_delta > 0) then
    raise exception 'quantity does not match the reason' using errcode = '23514';
  end if;
  -- Locking the row first makes a concurrent retry wait and then see the recorded key.
  select stock into v_stock from public.product_variants where id = p_variant for update;
  if not found then raise exception 'no such variant' using errcode = 'P0002'; end if;
  if exists (select 1 from public.stock_movements where idempotency_key = p_key) then return v_stock; end if;
  if v_stock + p_delta < 0 then raise exception 'not enough stock' using errcode = 'AU002'; end if;

  update public.product_variants set stock = v_stock + p_delta where id = p_variant;
  insert into public.stock_movements (variant_id, quantity_delta, reason, note, actor_id, idempotency_key)
  values (p_variant, p_delta, p_reason, nullif(btrim(coalesce(p_note, '')), ''), auth.uid(), p_key);
  return v_stock + p_delta;
end $$;

revoke all on function public.save_variant, public.adjust_stock, public.require_sellable_to_publish from public, anon;
grant execute on function public.save_variant, public.adjust_stock to authenticated;

commit;
