-- Remove legacy policies that exposed all borrower PII and allowed unauthenticated changes.
drop policy if exists "rental_requests_select_public_operator" on public.rental_requests;
drop policy if exists "rental_requests_update_public_operator" on public.rental_requests;
drop policy if exists "rental_request_items_select_public_operator" on public.rental_request_items;

revoke select, update on public.rental_requests from anon;
revoke select on public.rental_request_items from anon;
