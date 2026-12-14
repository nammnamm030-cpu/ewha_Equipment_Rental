-- Keep the return workflow strict while accepting pre-checkout-flow active
-- rentals whose physical checkout timestamp was never recorded. No rows are
-- backfilled or otherwise modified by this migration.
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
  source_status text;
  requested_ids uuid[];
  target record;
  requested_count integer;
  changed_count integer := 0;
begin
  select requester_id, requester_email, student_number, requester_name, status
    into source_owner, source_email, source_student_number, source_name, source_status
    from public.rental_requests
    where id = p_source_request_id and request_type = '대여'
    for update;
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
  if auth.uid() is not null and p_requester_id is distinct from auth.uid() then
    raise exception '대여자 계정 정보가 일치하지 않습니다.' using errcode = '42501';
  end if;
  if source_status not in ('대여 중', '일부 수령', '반납 대기') then
    raise exception '실제 대여 중인 장비만 반납 신청할 수 있습니다.' using errcode = '22023';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    raise exception '반납할 장비를 하나 이상 선택해주세요.' using errcode = '22023';
  end if;
  select array_agg((item ->> 'equipmentId')::uuid order by (item ->> 'equipmentId')::uuid),
         count(distinct (item ->> 'equipmentId')::uuid)::integer
    into requested_ids, requested_count
    from jsonb_array_elements(p_items) as requested(item);
  if cardinality(requested_ids) <> requested_count then
    raise exception '같은 장비가 중복 선택되었습니다.' using errcode = '22023';
  end if;

  for target in
    select i.equipment_id, i.checked_out_at, i.return_requested_at, i.returned_at,
           r.status as request_status, e.status as equipment_status
      from public.rental_request_items i
      join public.rental_requests r on r.id = i.request_id
      join public.equipment e on e.id = i.equipment_id
      where i.request_id = p_source_request_id and i.equipment_id = any(requested_ids)
      order by i.equipment_id
      for update of i, e
  loop
    changed_count := changed_count + 1;
    if target.returned_at is not null or target.return_requested_at is not null then
      raise exception '이미 반납 신청했거나 반납 완료된 장비가 포함되어 있습니다.' using errcode = '22023';
    end if;
    if target.checked_out_at is null and not (
      target.request_status in ('대여 중', '반납 대기')
      and target.equipment_status = '대여 중'
    ) then
      raise exception '실제 수령이 확인된 대여 중 장비만 반납 신청할 수 있습니다.' using errcode = '22023';
    end if;
  end loop;
  if changed_count <> requested_count then
    raise exception '현재 대여 중인 장비만 반납 신청할 수 있습니다.' using errcode = '22023';
  end if;

  insert into public.rental_requests (
    id, source_request_id, requester_id, requester_name, requester_email,
    requester_phone, student_number, purpose, start_date, end_date, status,
    request_type, return_components_confirmed
  ) values (
    p_request_id, p_source_request_id, p_requester_id, p_requester_name,
    p_requester_email, p_requester_phone, p_student_number, p_purpose,
    p_start_date, p_end_date, '반납 대기', '반납', true
  ) returning id into created_request_id;

  insert into public.rental_request_items (
    request_id, equipment_id, asset_no_snapshot, equipment_name_snapshot, return_requested_at
  )
  select created_request_id, (item ->> 'equipmentId')::uuid,
         item ->> 'assetNo', item ->> 'name', now()
    from jsonb_array_elements(p_items) as requested(item);
  update public.rental_request_items
    set return_requested_at = now()
    where request_id = p_source_request_id and equipment_id = any(requested_ids);
  update public.rental_requests
    set status = '반납 대기'
    where id = p_source_request_id and status in ('대여 중', '일부 수령');
  return created_request_id;
end;
$$;

revoke all on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) from public;
grant execute on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) to anon, authenticated;
