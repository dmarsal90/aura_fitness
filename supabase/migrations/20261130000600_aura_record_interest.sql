-- Anonymous record of a WhatsApp click: no personal data, never touches stock.
begin;

create function public.record_interest(p_key text, p_kind text, p_source text, p_items jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_event uuid;
  v_count integer := coalesce(jsonb_array_length(p_items), 0);
begin
  if v_count < 1 or v_count > 20 then raise exception 'bad items' using errcode = '23514'; end if;
  -- Callable with the public key, so the limit lives here and not only in the web server.
  if (select count(*) from public.interest_events where created_at > now() - interval '1 minute') >= 60 then
    raise exception 'too many events' using errcode = 'AU007';
  end if;
  insert into public.interest_events (idempotency_key, kind, source) values (p_key, p_kind, p_source)
  on conflict (idempotency_key) do nothing returning id into v_event;
  if v_event is null then return; end if;

  insert into public.interest_event_items (event_id, product_id, variant_id, quantity)
  select v_event, v.product_id, v.id, (item ->> 'quantity')::integer
  from jsonb_array_elements(p_items) as t(item)
  join public.product_variants v on v.id = (item ->> 'variant_id')::uuid and v.active
  join public.products p on p.id = v.product_id and p.status = 'published'
  join public.categories c on c.id = p.category_id and c.status = 'published'
  where (item ->> 'quantity')::integer between 1 and 99;
  -- One unknown or hidden line refuses the whole event.
  if (select count(*) from public.interest_event_items where event_id = v_event) <> v_count then
    raise exception 'unavailable item' using errcode = '23514';
  end if;
end $$;

revoke all on function public.record_interest from public;
grant execute on function public.record_interest to anon, authenticated;

commit;
