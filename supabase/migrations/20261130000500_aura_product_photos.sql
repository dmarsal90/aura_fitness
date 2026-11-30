-- Product photos. Writes go through functions that check the admin themselves. The order of
-- sort_order is the gallery order; the first one is the main photo.
begin;

create policy admin_read on public.media_assets for select to authenticated using (public.is_admin());
create policy admin_read on public.product_images for select to authenticated using (public.is_admin());

create function public.add_product_image(p_product uuid, p_key text, p_sha text, p_type text, p_bytes bigint, p_width integer, p_height integer) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_asset uuid;
  v_image uuid;
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  perform 1 from public.products where id = p_product for update;
  if not found then raise exception 'no such product' using errcode = 'P0002'; end if;
  -- AU005: per product limit. AU006: internal storage budget of 9 GB.
  if (select count(*) from public.product_images where product_id = p_product) >= 10 then
    raise exception 'too many photos' using errcode = 'AU005';
  end if;
  if (select coalesce(sum(byte_size), 0) from public.media_assets) + p_bytes > 9000000000 then
    raise exception 'storage full' using errcode = 'AU006';
  end if;

  insert into public.media_assets (object_key, sha256, profile, content_type, byte_size, width, height, visibility, status)
  values (p_key, p_sha, 'detail', p_type, p_bytes, p_width, p_height, 'public', 'published')
  on conflict (sha256, profile) do update set updated_at = now()
  returning id into v_asset;

  insert into public.product_images (product_id, media_asset_id, sort_order)
  select p_product, v_asset, coalesce(max(sort_order) + 1, 0) from public.product_images where product_id = p_product
  on conflict (product_id, media_asset_id) do update set sort_order = public.product_images.sort_order
  returning id into v_image;
  return v_image;
end $$;

-- p_items is the whole gallery, in order: [{"id": ..., "alt": ...}].
create function public.arrange_product_images(p_product uuid, p_items jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  perform 1 from public.products where id = p_product for update;
  -- A list that no longer matches the gallery is stale: change nothing.
  if (select array_agg(id order by id) from public.product_images where product_id = p_product)
     is distinct from (select array_agg((item ->> 'id')::uuid order by (item ->> 'id')::uuid) from jsonb_array_elements(p_items) as t(item)) then
    raise exception 'gallery changed' using errcode = 'AU004';
  end if;
  update public.product_images i set sort_order = t.position - 1, alt_text = left(coalesce(t.item ->> 'alt', ''), 200)
  from jsonb_array_elements(p_items) with ordinality as t(item, position)
  where i.id = (t.item ->> 'id')::uuid;
end $$;

-- Returns the object key when nothing else uses the file, so the caller can delete it.
create function public.remove_product_image(p_image uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_asset uuid;
  v_key text;
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  delete from public.product_images where id = p_image returning media_asset_id into v_asset;
  if v_asset is null then raise exception 'no such image' using errcode = 'P0002'; end if;
  delete from public.media_assets m where m.id = v_asset
    and not exists (select 1 from public.product_images where media_asset_id = m.id)
    and not exists (select 1 from public.variant_images where media_asset_id = m.id)
    and not exists (select 1 from public.banners where media_asset_id = m.id)
  returning object_key into v_key;
  return v_key;
end $$;

revoke all on function public.add_product_image, public.arrange_product_images, public.remove_product_image from public, anon;
grant execute on function public.add_product_image, public.arrange_product_images, public.remove_product_image to authenticated;

commit;
