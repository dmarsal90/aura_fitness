-- Public storefront read access (anon and signed-in users without a role).
-- Policy subqueries run under the caller's RLS, so visibility cascades from products.
-- Nothing here grants writes; stock_movements and interest_events stay closed.

begin;

grant select on
  public.categories, public.collections, public.products, public.product_collections,
  public.attributes, public.attribute_values, public.product_variants,
  public.variant_attribute_values, public.media_assets, public.product_images,
  public.variant_images, public.store_settings, public.banners
to anon, authenticated;

create policy public_read on public.categories for select to anon, authenticated
  using (status = 'published');

create policy public_read on public.collections for select to anon, authenticated
  using (status = 'published');

create policy public_read on public.products for select to anon, authenticated
  using (status = 'published' and published_at <= now()
    and exists (select 1 from public.categories c where c.id = category_id));

create policy public_read on public.product_collections for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id)
    and exists (select 1 from public.collections c where c.id = collection_id));

create policy public_read on public.product_variants for select to anon, authenticated
  using (active and exists (select 1 from public.products p where p.id = product_id));

create policy public_read on public.variant_attribute_values for select to anon, authenticated
  using (exists (select 1 from public.product_variants v where v.id = variant_id));

create policy public_read on public.attribute_values for select to anon, authenticated
  using (exists (select 1 from public.variant_attribute_values x where x.attribute_value_id = attribute_values.id));

create policy public_read on public.attributes for select to anon, authenticated
  using (exists (select 1 from public.attribute_values v where v.attribute_id = attributes.id));

create policy public_read on public.media_assets for select to anon, authenticated
  using (status = 'published' and visibility = 'public');

create policy public_read on public.product_images for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id)
    and exists (select 1 from public.media_assets m where m.id = media_asset_id));

create policy public_read on public.variant_images for select to anon, authenticated
  using (exists (select 1 from public.product_variants v where v.id = variant_id)
    and exists (select 1 from public.media_assets m where m.id = media_asset_id));

create policy public_read on public.store_settings for select to anon, authenticated
  using (true);

create policy public_read on public.banners for select to anon, authenticated
  using (status = 'published'
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at > now())
    and (media_asset_id is null or exists (select 1 from public.media_assets m where m.id = media_asset_id)));

commit;
