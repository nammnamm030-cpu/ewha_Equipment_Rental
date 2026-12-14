-- Keep borrower PII private while allowing date-only availability reads.
alter table public.rental_requests
  add column if not exists is_anonymous_request boolean
  generated always as (requester_id is null) stored;

grant select (id, start_date, end_date, status, request_type, is_anonymous_request)
  on public.rental_requests to anon;
grant select (request_id, equipment_id)
  on public.rental_request_items to anon;

drop policy if exists rental_requests_public_schedule_select on public.rental_requests;
create policy rental_requests_public_schedule_select
  on public.rental_requests for select to anon
  using (request_type = '대여' and status in ('신청', '승인', '대여 중'));
drop policy if exists rental_requests_public_pending_return_select on public.rental_requests;
create policy rental_requests_public_pending_return_select
  on public.rental_requests for select to anon
  using (request_type = '반납' and status = '신청' and is_anonymous_request);

drop policy if exists rental_request_items_public_schedule_select on public.rental_request_items;
create policy rental_request_items_public_schedule_select
  on public.rental_request_items for select to anon
  using (exists (
    select 1
    from public.rental_requests r
    where r.id = rental_request_items.request_id
      and r.request_type = '대여'
      and r.status in ('신청', '승인', '대여 중')
  ));

-- The old item policy queried requester_id from rental_requests as anon,
-- but anon deliberately has no permission to read that private column.
drop policy if exists rental_request_items_insert_owner_or_demo on public.rental_request_items;
create policy rental_request_items_insert_anon_request
  on public.rental_request_items for insert to anon
  with check (exists (
    select 1
    from public.rental_requests r
    where r.id = rental_request_items.request_id
      and r.is_anonymous_request
  ));
create policy rental_request_items_insert_authenticated_owner
  on public.rental_request_items for insert to authenticated
  with check (exists (
    select 1
    from public.rental_requests r
    where r.id = rental_request_items.request_id
      and r.requester_id = (select auth.uid())
  ));

-- Insert the request and all its equipment rows as one transaction. This
-- avoids leaving an incomplete parent request if an item insert is rejected.
create or replace function public.create_rental_request(
  p_request_id uuid,
  p_requester_id uuid,
  p_requester_name text,
  p_requester_email text,
  p_requester_phone text,
  p_student_number text,
  p_purpose text,
  p_start_date date,
  p_end_date date,
  p_request_type text,
  p_return_components_confirmed boolean,
  p_items jsonb
) returns uuid
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  created_request_id uuid;
begin
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    raise exception '신청할 장비를 하나 이상 선택해주세요.' using errcode = '22023';
  end if;

  insert into public.rental_requests (
    id, requester_id, requester_name, requester_email, requester_phone,
    student_number, purpose, start_date, end_date, status, request_type,
    return_components_confirmed
  ) values (
    p_request_id, p_requester_id, p_requester_name, p_requester_email,
    p_requester_phone, p_student_number, p_purpose, p_start_date, p_end_date,
    '신청', p_request_type, coalesce(p_return_components_confirmed, false)
  ) returning id into created_request_id;

  insert into public.rental_request_items (
    request_id, equipment_id, asset_no_snapshot, equipment_name_snapshot
  )
  select
    created_request_id,
    (item ->> 'equipmentId')::uuid,
    item ->> 'assetNo',
    item ->> 'name'
  from jsonb_array_elements(p_items) as item;

  return created_request_id;
end;
$$;

revoke all on function public.create_rental_request(uuid, uuid, text, text, text, text, text, date, date, text, boolean, jsonb) from public;
grant execute on function public.create_rental_request(uuid, uuid, text, text, text, text, text, date, date, text, boolean, jsonb) to anon, authenticated;
