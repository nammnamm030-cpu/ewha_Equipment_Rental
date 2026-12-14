-- Equipment write access requires a trusted admin claim in app_metadata.
create policy "equipment_admin_insert"
on public.equipment for insert
to authenticated
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "equipment_admin_update"
on public.equipment for update
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
