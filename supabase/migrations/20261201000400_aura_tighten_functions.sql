-- Trigger functions are only for triggers: nobody needs to call them through the API.
-- Triggers keep firing, because EXECUTE is checked when the trigger is created.
revoke execute on function public.keep_one_admin(), public.require_sellable_to_publish() from public, anon, authenticated;

-- Evaluate auth.uid() once per query instead of once per row.
drop policy own_row on public.admin_users;
create policy own_row on public.admin_users for select to authenticated using (user_id = (select auth.uid()));
