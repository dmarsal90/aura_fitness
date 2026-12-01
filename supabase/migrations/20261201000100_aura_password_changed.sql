alter table public.audit_log drop constraint audit_log_action_check;
alter table public.audit_log add constraint audit_log_action_check
  check (action in ('login', 'mfa_enrolled', 'logout', 'access_reset', 'password_changed'));
