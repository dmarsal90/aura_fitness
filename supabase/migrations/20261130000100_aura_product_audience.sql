-- The store sells mainly women's clothing and also men's. No default: whoever creates a
-- product must choose, so men's items are never filed as women's by omission.

begin;

alter table public.products
  add column audience text check (audience in ('women', 'men', 'unisex'));

-- No hosted data exists yet; any earlier local row is shown to everyone until edited.
update public.products set audience = 'unisex' where audience is null;

alter table public.products alter column audience set not null;

commit;
