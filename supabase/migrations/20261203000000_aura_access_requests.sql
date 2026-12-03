-- Requests to join the panel. Nobody signs up on their own: an admin decides each one.
create table public.access_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email = lower(email) and length(email) <= 254),
  name text not null check (length(name) between 1 and 80),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  decided_by uuid references auth.users (id) on delete set null,
  decided_at timestamptz
);

-- One open or rejected request per address; a removed admin can ask again.
create unique index access_requests_email_open on public.access_requests (email) where status <> 'approved';

alter table public.access_requests enable row level security;
revoke all on public.access_requests from anon, authenticated;
grant select on public.access_requests to authenticated;
create policy admin_read on public.access_requests for select to authenticated using (public.is_admin());
-- Writes come from the server after it has checked the admin session.
grant select, insert, update on public.access_requests to service_role;

alter table public.audit_log drop constraint audit_log_action_check;
alter table public.audit_log add constraint audit_log_action_check
  check (action in ('login', 'mfa_enrolled', 'logout', 'access_reset', 'access_approved', 'access_rejected'));
