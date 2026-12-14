-- Allow only users whose trusted app_metadata role is admin to read/append logs.
-- The browser-local student profile is not used for database authorization.
create policy "admin_activity_log_admin_select"
on public.admin_activity_log for select
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "admin_activity_log_admin_insert"
on public.admin_activity_log for insert
to authenticated
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
