-- Serialize date reservations without requiring anon users to UPDATE/lock
-- equipment rows. RLS and existing requester identity rules remain intact.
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
  requested_ids uuid[];
  requested_count integer;
  locked_count integer := 0;
  target record;
  lock_target record;
begin
  if p_request_type <> '대여' then
    raise exception '반납 신청은 반납 신청 흐름을 이용해주세요.' using errcode = '22023';
  end if;
  if p_start_date is null or p_end_date is null or p_end_date < p_start_date then
    raise exception '대여 기간을 확인해주세요.' using errcode = '22023';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    raise exception '신청할 장비를 하나 이상 선택해주세요.' using errcode = '22023';
  end if;
  select array_agg((item ->> 'equipmentId')::uuid order by (item ->> 'equipmentId')::uuid),
         count(distinct (item ->> 'equipmentId')::uuid)::integer
    into requested_ids, requested_count
  from jsonb_array_elements(p_items) as requested(item);
  if cardinality(requested_ids) <> requested_count then
    raise exception '같은 장비가 중복 선택되었습니다.' using errcode = '22023';
  end if;

  -- A transaction-scoped advisory lock serializes requests for the same unit.
  -- Lock order is stable to avoid deadlocks for multi-item applications.
  for lock_target in select unnest(requested_ids) as equipment_id order by equipment_id loop
    perform pg_advisory_xact_lock(hashtextextended(lock_target.equipment_id::text, 0));
  end loop;

  for target in
    select e.id, e.status
    from public.equipment e
    where e.id = any(requested_ids)
    order by e.id
  loop
    locked_count := locked_count + 1;
    if target.status in ('대출 불가', '대여 불가', '파손·수리', '분실', '보관', '폐기') then
      raise exception '신청할 수 없는 장비가 포함되어 있습니다.' using errcode = '22023';
    end if;
    if exists (
      select 1
      from public.rental_request_items ri
      join public.rental_requests rr on rr.id = ri.request_id
      where ri.equipment_id = target.id
        and rr.request_type = '대여'
        and rr.status in ('신청', '승인', '수령 대기', '일부 수령', '대여 중', '반납 대기', '반납 확인 대기')
        and rr.start_date <= p_end_date
        and rr.end_date >= p_start_date
    ) then
      raise exception '선택한 기간에 이미 예약된 장비가 포함되어 있습니다.' using errcode = '23P01';
    end if;
  end loop;
  if locked_count <> requested_count then
    raise exception '등록되지 않은 장비가 포함되어 있습니다.' using errcode = '22023';
  end if;

  insert into public.rental_requests (
    id, requester_id, requester_name, requester_email, requester_phone,
    student_number, purpose, start_date, end_date, status, request_type,
    return_components_confirmed
  ) values (
    p_request_id, p_requester_id, p_requester_name, p_requester_email, p_requester_phone,
    p_student_number, p_purpose, p_start_date, p_end_date, '신청', '대여', false
  ) returning id into created_request_id;

  insert into public.rental_request_items (request_id, equipment_id, asset_no_snapshot, equipment_name_snapshot)
  select created_request_id, (item ->> 'equipmentId')::uuid, item ->> 'assetNo', item ->> 'name'
  from jsonb_array_elements(p_items) as requested(item);
  return created_request_id;
end;
$$;
