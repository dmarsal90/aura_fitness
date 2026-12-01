-- A small copy (480 px) of each product photo for the cards, so a phone does not download the large one.
-- Its name is always the photo's name plus -480, so the database stores it only to know it exists.
begin;

alter table public.media_assets add column thumb_key text
  check (thumb_key is null or thumb_key ~ '^products/[0-9a-f]{64}-480\.(webp|jpg)$');

create function public.set_product_image_thumb(p_image uuid, p_key text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not an admin' using errcode = '42501'; end if;
  update public.media_assets m set thumb_key = p_key, updated_at = now()
  where m.id = (select media_asset_id from public.product_images where id = p_image)
    and p_key = regexp_replace(m.object_key, '\.(webp|jpg)$', '-480.\1');
  if not found then raise exception 'no such image or wrong name' using errcode = 'P0002'; end if;
end $$;

revoke all on function public.set_product_image_thumb from public, anon;
grant execute on function public.set_product_image_thumb to authenticated;

commit;
