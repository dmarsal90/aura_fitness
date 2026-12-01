-- Catalog editing from the CMS. Writes run as the signed-in admin, so these policies apply.
begin;

grant insert, update, delete on public.categories to authenticated;
-- Products are archived, never deleted.
grant insert, update on public.products to authenticated;

create policy admin_all on public.categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy admin_all on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Dashboard figures. Read only: stock changes and events are written elsewhere.
create policy admin_read on public.product_variants for select to authenticated using (public.is_admin());
grant select on public.interest_events, public.interest_event_items to authenticated;
create policy admin_read on public.interest_events for select to authenticated using (public.is_admin());
create policy admin_read on public.interest_event_items for select to authenticated using (public.is_admin());

-- updated_at doubles as the version for detecting concurrent edits.
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;

create trigger touch_updated_at before update on public.categories
for each row execute function public.touch_updated_at();
create trigger touch_updated_at before update on public.products
for each row execute function public.touch_updated_at();

commit;
