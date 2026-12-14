create or replace function public.admin_complete_rental_item_returns(
  p_request_id uuid,
  p_equipment_ids uuid[]
) returns jsonb
language plpgsql
set search_path = public, pg_temp
as $$
declare
  target record;
  results jsonb := '[]'::jsonb;
  changed_count integer := 0;
  remaining_count integer;
  total_count integer;
  parent_status text;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;
  if coalesce(cardinality(p_equipment_ids), 0) = 0 then
    raise exception '반납 확인할 장비를 선택해주세요.' using errcode = '22023';
  end if;

  for target in
    select i.request_id, i.equipment_id, i.checked_out_at, i.return_requested_at,
           i.returned_at, r.status as request_status, r.request_type,
           e.status as equipment_status
      from public.rental_request_items i
      join public.rental_requests r on r.id = i.request_id
      join public.equipment e on e.id = i.equipment_id
      where i.request_id = p_request_id and i.equipment_id = any(p_equipment_ids)
      order by i.equipment_id
      for update of i, e
  loop
    if target.request_type <> '대여' then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '대여 장비가 아닙니다.'));
    elsif target.checked_out_at is null and not (
      target.request_status in ('대여 중', '반납 대기')
      and target.equipment_status = '대여 중'
    ) then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '실제 수령이 확인되지 않은 장비입니다.'));
    elsif target.returned_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 완료된 장비입니다.'));
    elsif target.request_status not in ('대여 중', '일부 수령', '반납 대기', '반납 확인 대기') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '현재 반납 확인 대상이 아닙니다.'));
    else
      update public.rental_request_items
        set return_requested_at = coalesce(return_requested_at, now()),
            returned_at = now(), returned_by = auth.uid()
        where request_id = p_request_id and equipment_id = target.equipment_id and returned_at is null;
      if not found then
        results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 처리되었습니다.'));
      else
        update public.equipment set status = '대여 가능', status_reason = '관리자 QR 반납 확인 완료' where id = target.equipment_id;
        changed_count := changed_count + 1;
        results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', true));
      end if;
    end if;
  end loop;

  update public.rental_request_items return_item
    set returned_at = coalesce(return_item.returned_at, now()),
        returned_by = coalesce(return_item.returned_by, auth.uid())
    from public.rental_requests return_request
    where return_request.source_request_id = p_request_id
      and return_request.request_type = '반납'
      and return_item.request_id = return_request.id
      and return_item.equipment_id = any(p_equipment_ids)
      and return_item.returned_at is null;
  update public.rental_requests return_request
    set status = '반납 완료'
    where return_request.source_request_id = p_request_id
      and return_request.request_type = '반납'
      and return_request.status in ('반납 대기', '반납 확인 대기', '신청')
      and not exists (select 1 from public.rental_request_items ri where ri.request_id = return_request.id and ri.returned_at is null);

  select count(*)::integer, count(*) filter (where returned_at is null)::integer
    into total_count, remaining_count
    from public.rental_request_items where request_id = p_request_id;
  if remaining_count = 0 then
    parent_status := '반납 완료';
  elsif exists (
    select 1 from public.rental_request_items
    where request_id = p_request_id and return_requested_at is not null and returned_at is null
  ) then
    parent_status := '반납 대기';
  else
    parent_status := '대여 중';
  end if;
  if changed_count > 0 then
    update public.rental_requests set status = parent_status where id = p_request_id;
  end if;
  return jsonb_build_object('updated', changed_count, 'returned', total_count - remaining_count,
                            'remaining', remaining_count, 'status', parent_status, 'results', results);
end;
$$;

revoke all on function public.admin_complete_rental_item_returns(uuid, uuid[]) from public, anon;
grant execute on function public.admin_complete_rental_item_returns(uuid, uuid[]) to authenticated;
