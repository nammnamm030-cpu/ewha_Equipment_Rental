-- Allow the remaining items in a multi-item request to be checked out
-- after an earlier item changed the parent request to "대여 중".
-- Per-item checkout timestamps remain the source of truth for eligibility.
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
  total_count integer;
  checked_out_count integer;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;

  -- Serialize pickup operations for this request, including concurrent batches.
  perform 1 from public.rental_requests where id = p_request_id for update;
  if not found then
    raise exception '대여 신청을 찾을 수 없습니다.' using errcode = '22023';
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
    elsif target.request_status not in ('승인', '수령 대기', '대여 중') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '수령 대기 상태가 아닙니다.'));
    elsif target.equipment_status not in ('승인 후 수령 대기', '대출 가능', '대여 가능') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '장비 재고 상태가 수령 처리 대상이 아닙니다.'));
    else
      update public.rental_request_items
      set checked_out_at = now(), checked_out_by = auth.uid()
      where request_id = target.request_id and equipment_id = target.equipment_id;
      update public.equipment
      set status = '대여 중', status_reason = '관리자 실물 수령 확인'
      where id = target.equipment_id;
      changed_count := changed_count + 1;
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', true));
    end if;
  end loop;

  if changed_count > 0 then
    select count(*), count(*) filter (where checked_out_at is not null)
    into total_count, checked_out_count
    from public.rental_request_items
    where request_id = p_request_id;

    -- The parent status remains compatible with the existing schema; item
    -- timestamps distinguish partial pickup from fully checked-out requests.
    update public.rental_requests
    set status = '대여 중'
    where id = p_request_id and status in ('승인', '수령 대기', '대여 중');
  end if;

  return jsonb_build_object('updated', changed_count, 'results', results);
end;
$$;

revoke all on function public.admin_checkout_rental_items(uuid, uuid[]) from public;
grant execute on function public.admin_checkout_rental_items(uuid, uuid[]) to authenticated;
