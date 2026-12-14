-- 장비 단위 수령/반납 상태와 관리자 처리 RPC
-- 기존 신청·장비 행은 삭제하거나 초기화하지 않습니다.

alter table public.rental_requests
  add column if not exists source_request_id uuid references public.rental_requests(id) on delete set null;

alter table public.rental_request_items
  add column if not exists checked_out_at timestamptz,
  add column if not exists checked_out_by uuid references auth.users(id) on delete set null,
  add column if not exists return_requested_at timestamptz,
  add column if not exists returned_at timestamptz,
  add column if not exists returned_by uuid references auth.users(id) on delete set null,
  add column if not exists processing_note text not null default '';

create index if not exists rental_requests_source_request_idx on public.rental_requests(source_request_id);
create index if not exists rental_request_items_checkout_idx on public.rental_request_items(checked_out_at);
create index if not exists rental_request_items_return_idx on public.rental_request_items(returned_at);

alter table public.rental_requests drop constraint if exists rental_requests_status_check;
alter table public.rental_requests add constraint rental_requests_status_check
  check (status in ('신청', '승인', '수령 대기', '대여 중', '반납 확인 대기', '반납 완료', '거절', '취소'));

drop policy if exists "rental_request_items_admin_update" on public.rental_request_items;
create policy "rental_request_items_admin_update"
on public.rental_request_items for update
to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create or replace function public.admin_checkout_rental_items(
  p_request_id uuid,
  p_equipment_ids uuid[]
) returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  target record;
  results jsonb := '[]'::jsonb;
  changed_count integer := 0;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;

  for target in
    select i.request_id, i.equipment_id, i.checked_out_at, i.returned_at,
           r.status as request_status, e.status as equipment_status
    from public.rental_request_items i
    join public.rental_requests r on r.id = i.request_id
    join public.equipment e on e.id = i.equipment_id
    where i.request_id = p_request_id and i.equipment_id = any(p_equipment_ids)
    for update of i, e
  loop
    if target.checked_out_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 수령 처리된 장비입니다.'));
    elsif target.returned_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 완료된 장비입니다.'));
    elsif target.request_status not in ('승인', '수령 대기') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '수령 대기 상태가 아닙니다.'));
    elsif target.equipment_status not in ('승인 후 수령 대기', '대출 가능', '대여 가능') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '장비 재고 상태가 수령 처리 대상이 아닙니다.'));
    else
      update public.rental_request_items
      set checked_out_at = now(), checked_out_by = auth.uid()
      where request_id = target.request_id and equipment_id = target.equipment_id;
      update public.equipment set status = '대여 중', status_reason = '관리자 실물 수령 확인' where id = target.equipment_id;
      changed_count := changed_count + 1;
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', true));
    end if;
  end loop;

  if changed_count > 0 then
    update public.rental_requests set status = '대여 중' where id = p_request_id and status in ('승인', '수령 대기');
  end if;
  return jsonb_build_object('updated', changed_count, 'results', results);
end;
$$;

create or replace function public.create_rental_return_request(
  p_request_id uuid,
  p_source_request_id uuid,
  p_requester_id uuid,
  p_requester_name text,
  p_requester_email text,
  p_requester_phone text,
  p_student_number text,
  p_purpose text,
  p_start_date date,
  p_end_date date,
  p_items jsonb
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  created_request_id uuid;
  source_owner uuid;
  source_email text;
  source_student_number text;
  source_name text;
begin
  select requester_id, requester_email, student_number, requester_name
  into source_owner, source_email, source_student_number, source_name
  from public.rental_requests
  where id = p_source_request_id;
  if not found then
    raise exception '원본 대여 신청을 찾을 수 없습니다.' using errcode = '22023';
  end if;
  if source_owner is not null and source_owner <> auth.uid() then
    raise exception '본인의 대여 내역만 반납 신청할 수 있습니다.' using errcode = '42501';
  end if;
  if source_owner is null and (
    lower(trim(coalesce(p_requester_email, ''))) <> lower(trim(source_email))
    or upper(trim(coalesce(p_student_number, ''))) <> upper(trim(source_student_number))
    or trim(coalesce(p_requester_name, '')) <> trim(source_name)
  ) then
    raise exception '대여 신청자 정보를 확인할 수 없습니다.' using errcode = '42501';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    raise exception '반납할 장비를 하나 이상 선택해주세요.' using errcode = '22023';
  end if;
  if exists (
    select 1
    from jsonb_array_elements(p_items) as requested(item)
    where not exists (
      select 1 from public.rental_request_items source_item
      where source_item.request_id = p_source_request_id
        and source_item.equipment_id = (requested.item ->> 'equipmentId')::uuid
        and source_item.returned_at is null
    )
  ) then
    raise exception '현재 대여 중인 장비만 반납 신청할 수 있습니다.' using errcode = '22023';
  end if;
  insert into public.rental_requests (id, source_request_id, requester_id, requester_name, requester_email, requester_phone, student_number, purpose, start_date, end_date, status, request_type, return_components_confirmed)
  values (p_request_id, p_source_request_id, p_requester_id, p_requester_name, p_requester_email, p_requester_phone, p_student_number, p_purpose, p_start_date, p_end_date, '반납 확인 대기', '반납', true)
  returning id into created_request_id;
  insert into public.rental_request_items (request_id, equipment_id, asset_no_snapshot, equipment_name_snapshot, return_requested_at)
  select created_request_id, (item ->> 'equipmentId')::uuid, item ->> 'assetNo', item ->> 'name', now()
  from jsonb_array_elements(p_items) as item;
  update public.rental_request_items original
  set return_requested_at = now()
  where original.request_id = p_source_request_id
    and original.equipment_id in (select (item ->> 'equipmentId')::uuid from jsonb_array_elements(p_items) as item)
    and original.returned_at is null;
  update public.rental_requests set status = '반납 확인 대기' where id = p_source_request_id and status = '대여 중';
  return created_request_id;
end;
$$;

create or replace function public.admin_complete_rental_item_returns(
  p_request_id uuid,
  p_equipment_ids uuid[]
) returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  target record;
  results jsonb := '[]'::jsonb;
  changed_count integer := 0;
  remaining_count integer;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;

  for target in
    select i.request_id, i.equipment_id, i.returned_at, r.status as request_status
    from public.rental_request_items i
    join public.rental_requests r on r.id = i.request_id
    where i.request_id = p_request_id and i.equipment_id = any(p_equipment_ids)
    for update of i
  loop
    if target.returned_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 완료된 장비입니다.'));
    elsif target.request_status not in ('대여 중', '반납 확인 대기') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '현재 대여 중인 장비가 아닙니다.'));
    else
      update public.rental_request_items set returned_at = now(), returned_by = auth.uid() where request_id = target.request_id and equipment_id = target.equipment_id;
      update public.rental_request_items return_item
      set returned_at = now(), returned_by = auth.uid()
      from public.rental_requests return_request
      where return_request.source_request_id = target.request_id
        and return_request.id = return_item.request_id
        and return_item.equipment_id = target.equipment_id
        and return_item.returned_at is null;
      update public.rental_requests return_request
      set status = '반납 완료'
      where return_request.source_request_id = target.request_id
        and return_request.status = '반납 확인 대기'
        and not exists (select 1 from public.rental_request_items ri where ri.request_id = return_request.id and ri.returned_at is null);
      update public.equipment set status = '대여 가능', status_reason = '관리자 반납 확인 완료' where id = target.equipment_id;
      changed_count := changed_count + 1;
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', true));
    end if;
  end loop;

  select count(*) into remaining_count from public.rental_request_items where request_id = p_request_id and returned_at is null;
  if remaining_count = 0 then
    update public.rental_requests set status = '반납 완료' where id = p_request_id;
  elsif changed_count > 0 then
    update public.rental_requests set status = '반납 확인 대기' where id = p_request_id;
  end if;
  return jsonb_build_object('updated', changed_count, 'remaining', remaining_count, 'results', results);
end;
$$;

revoke all on function public.admin_checkout_rental_items(uuid, uuid[]) from public;
revoke all on function public.admin_complete_rental_item_returns(uuid, uuid[]) from public;
revoke all on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) from public;
grant execute on function public.admin_checkout_rental_items(uuid, uuid[]) to authenticated;
grant execute on function public.admin_complete_rental_item_returns(uuid, uuid[]) to authenticated;
grant execute on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) to anon, authenticated;
