-- Units at or below which a variant counts as low on stock. Empty means "use the category's, then the store's default".
begin;

alter table public.categories add column low_stock_threshold integer check (low_stock_threshold between 0 and 100000);
alter table public.products add column low_stock_threshold integer check (low_stock_threshold between 0 and 100000);

commit;
