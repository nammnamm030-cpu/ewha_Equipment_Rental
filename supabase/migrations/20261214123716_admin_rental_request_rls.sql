-- Student records remain owner-only for regular users. Trusted admin app_metadata
-- permits the dashboard to query and process the complete request queue.
create policy "rental_requests_admin_select"
on public.rental_requests for select
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "rental_requests_admin_update"
on public.rental_requests for update
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "rental_request_items_admin_select"
on public.rental_request_items for select
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
