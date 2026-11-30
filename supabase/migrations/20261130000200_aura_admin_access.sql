-- Who can use the CMS, and what they did. One role: admin.
create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid not null,
  action text not null check (action in ('login', 'mfa_enrolled', 'logout')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.audit_log enable row level security;
revoke all on public.admin_users, public.audit_log from anon, authenticated;

-- A signed-in account can only learn whether it is an admin itself.
grant select on public.admin_users to authenticated;
create policy own_row on public.admin_users for select to authenticated using (user_id = auth.uid());
grant select, insert, delete on public.admin_users to service_role;

-- Full admin: listed and past the second factor.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
$$;

grant select on public.audit_log to authenticated;
create policy admin_read on public.audit_log for select to authenticated using (public.is_admin());

-- The only way to write the log: the actor is taken from the session, never from the caller.
create function public.log_admin_event(event text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'not an admin' using errcode = '42501';
  end if;
  insert into public.audit_log (actor_id, action) values (auth.uid(), event);
end $$;

revoke all on function public.is_admin(), public.log_admin_event(text) from public, anon;
grant execute on function public.is_admin(), public.log_admin_event(text) to authenticated;

create function public.keep_one_admin() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Serialises concurrent removals, so two admins cannot delete each other.
  lock table public.admin_users in exclusive mode;
  if not exists (select 1 from public.admin_users) then
    raise exception 'cannot remove the last admin' using errcode = '23514';
  end if;
  return null;
end $$;

create trigger keep_one_admin after delete on public.admin_users
for each statement execute function public.keep_one_admin();
