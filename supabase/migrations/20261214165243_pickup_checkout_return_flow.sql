-- Separate request approval from physical checkout and return. Existing rows
-- and timestamps are retained; only new workflow actions write these states.
alter table public.rental_requests
  drop constraint if exists rental_requests_status_check;
alter table public.rental_requests
  add constraint rental_requests_status_check
  check (status in ('신청', '승인', '수령 대기', '일부 수령', '대여 중', '반납 대기', '반납 확인 대기', '반납 완료', '거절', '취소'));

-- Keep date-only public availability in sync with the new request states.
drop policy if exists rental_requests_public_schedule_select on public.rental_requests;
create policy rental_requests_public_schedule_select
  on public.rental_requests for select to anon
  using (request_type = '대여' and status in ('신청', '승인', '수령 대기', '일부 수령', '대여 중', '반납 대기', '반납 확인 대기'));
drop policy if exists rental_request_items_public_schedule_select on public.rental_request_items;
create policy rental_request_items_public_schedule_select
  on public.rental_request_items for select to anon
  using (exists (
    select 1 from public.rental_requests r
    where r.id = rental_request_items.request_id
      and r.request_type = '대여'
      and r.status in ('신청', '승인', '수령 대기', '일부 수령', '대여 중', '반납 대기', '반납 확인 대기')
  ));

-- Requests are serialized by equipment row locks before checking overlapping
-- reservations, so simultaneous submissions cannot reserve the same unit.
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

  for target in
    select e.id, e.status
    from public.equipment e
    where e.id = any(requested_ids)
    order by e.id
    for update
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
revoke all on function public.create_rental_request(uuid, uuid, text, text, text, text, text, date, date, text, boolean, jsonb) from public;
grant execute on function public.create_rental_request(uuid, uuid, text, text, text, text, text, date, date, text, boolean, jsonb) to anon, authenticated;

create or replace function public.admin_review_rental_request(
  p_request_id uuid,
  p_approve boolean,
  p_note text default null
) returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  request_row public.rental_requests%rowtype;
  item_count integer;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;
  select * into request_row from public.rental_requests where id = p_request_id for update;
  if not found or request_row.request_type <> '대여' or request_row.status <> '신청' then
    raise exception '승인 대기 중인 대여 신청이 아닙니다.' using errcode = '22023';
  end if;
  perform 1 from public.rental_request_items i
    where i.request_id = p_request_id order by i.equipment_id for update;
  select count(*)::integer into item_count from public.rental_request_items where request_id = p_request_id;
  if item_count = 0 then
    raise exception '신청 장비가 없습니다.' using errcode = '22023';
  end if;

  update public.rental_requests
    set status = case when p_approve then '수령 대기' else '거절' end,
        note = case when p_note is null or btrim(p_note) = '' then note else btrim(p_note) end
    where id = p_request_id;
  update public.equipment e
    set status = case when p_approve then '승인 후 수령 대기' else '대여 가능' end,
        status_reason = case when p_approve then '대여 승인 · 실물 수령 대기' else '대여 신청 거절' end
    from public.rental_request_items i
    where i.request_id = p_request_id and e.id = i.equipment_id;
  return jsonb_build_object('request_id', p_request_id, 'status', case when p_approve then '수령 대기' else '거절' end, 'items', item_count);
end;
$$;

create or replace function public.admin_checkout_rental_items(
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
  total_count integer;
  checked_out_count integer;
  next_status text;
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;
  if coalesce(cardinality(p_equipment_ids), 0) = 0 then
    raise exception '출고할 장비를 선택해주세요.' using errcode = '22023';
  end if;

  for target in
    select i.request_id, i.equipment_id, i.checked_out_at, i.returned_at,
           r.status as request_status, r.request_type, r.start_date, e.status as equipment_status
    from public.rental_request_items i
    join public.rental_requests r on r.id = i.request_id
    join public.equipment e on e.id = i.equipment_id
    where i.request_id = p_request_id and i.equipment_id = any(p_equipment_ids)
    order by i.equipment_id
    for update of i, e
  loop
    if target.checked_out_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 수령 처리된 장비입니다.'));
    elsif target.returned_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 완료된 장비입니다.'));
    elsif target.request_type <> '대여' or target.request_status not in ('수령 대기', '일부 수령', '승인') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '승인된 수령 대기 신청이 아닙니다.'));
    elsif target.start_date > (now() at time zone 'Asia/Seoul')::date then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '지정된 수령일 이후에 장비를 출고할 수 있습니다.'));
    elsif target.equipment_status not in ('승인 후 수령 대기', '대여 가능', '대출 가능') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '장비가 수령 처리 대상 상태가 아닙니다.'));
    else
      update public.rental_request_items
        set checked_out_at = now(), checked_out_by = auth.uid()
        where request_id = p_request_id and equipment_id = target.equipment_id and checked_out_at is null;
      if not found then
        results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 출고 처리되었습니다.'));
      else
        update public.equipment set status = '대여 중', status_reason = '관리자 QR 실물 수령 확인' where id = target.equipment_id;
        changed_count := changed_count + 1;
        results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', true));
      end if;
    end if;
  end loop;

  select count(*)::integer, count(*) filter (where checked_out_at is not null)::integer
    into total_count, checked_out_count
    from public.rental_request_items where request_id = p_request_id;
  next_status := case when checked_out_count = total_count then '대여 중' else '일부 수령' end;
  if changed_count > 0 then
    update public.rental_requests set status = next_status where id = p_request_id and status in ('수령 대기', '일부 수령', '승인');
  end if;
  return jsonb_build_object('updated', changed_count, 'checked_out', checked_out_count, 'total', total_count, 'status', next_status, 'results', results);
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
  requested_ids uuid[];
  target record;
  requested_count integer;
  changed_count integer := 0;
begin
  select requester_id, requester_email, student_number, requester_name
    into source_owner, source_email, source_student_number, source_name
    from public.rental_requests where id = p_source_request_id and request_type = '대여' for update;
  if not found then raise exception '원본 대여 신청을 찾을 수 없습니다.' using errcode = '22023'; end if;
  if source_owner is not null and source_owner <> auth.uid() then
    raise exception '본인의 대여 내역만 반납 신청할 수 있습니다.' using errcode = '42501';
  end if;
  if source_owner is null and (
    lower(trim(coalesce(p_requester_email, ''))) <> lower(trim(source_email))
    or upper(trim(coalesce(p_student_number, ''))) <> upper(trim(source_student_number))
    or trim(coalesce(p_requester_name, '')) <> trim(source_name)
  ) then raise exception '대여 신청자 정보를 확인할 수 없습니다.' using errcode = '42501'; end if;
  if auth.uid() is not null and p_requester_id is distinct from auth.uid() then
    raise exception '대여자 계정 정보가 일치하지 않습니다.' using errcode = '42501';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0 then
    raise exception '반납할 장비를 하나 이상 선택해주세요.' using errcode = '22023';
  end if;
  select array_agg((item ->> 'equipmentId')::uuid order by (item ->> 'equipmentId')::uuid),
         count(distinct (item ->> 'equipmentId')::uuid)::integer
    into requested_ids, requested_count from jsonb_array_elements(p_items) as requested(item);
  if cardinality(requested_ids) <> requested_count then
    raise exception '같은 장비가 중복 선택되었습니다.' using errcode = '22023';
  end if;
  for target in
    select i.equipment_id, i.checked_out_at, i.return_requested_at, i.returned_at
      from public.rental_request_items i
      where i.request_id = p_source_request_id and i.equipment_id = any(requested_ids)
      order by i.equipment_id for update
  loop
    changed_count := changed_count + 1;
    if target.checked_out_at is null or target.returned_at is not null or target.return_requested_at is not null then
      raise exception '이미 반납 신청했거나 실제 대여 중이 아닌 장비가 포함되어 있습니다.' using errcode = '22023';
    end if;
  end loop;
  if changed_count <> requested_count then raise exception '현재 대여 중인 장비만 반납 신청할 수 있습니다.' using errcode = '22023'; end if;

  insert into public.rental_requests (id, source_request_id, requester_id, requester_name, requester_email, requester_phone, student_number, purpose, start_date, end_date, status, request_type, return_components_confirmed)
  values (p_request_id, p_source_request_id, p_requester_id, p_requester_name, p_requester_email, p_requester_phone, p_student_number, p_purpose, p_start_date, p_end_date, '반납 대기', '반납', true)
  returning id into created_request_id;
  insert into public.rental_request_items (request_id, equipment_id, asset_no_snapshot, equipment_name_snapshot, return_requested_at)
  select created_request_id, (item ->> 'equipmentId')::uuid, item ->> 'assetNo', item ->> 'name', now()
    from jsonb_array_elements(p_items) as requested(item);
  update public.rental_request_items original set return_requested_at = now()
    where original.request_id = p_source_request_id and original.equipment_id = any(requested_ids);
  update public.rental_requests set status = '반납 대기'
    where id = p_source_request_id and status in ('대여 중', '일부 수령', '반납 확인 대기');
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
    select i.request_id, i.equipment_id, i.checked_out_at, i.return_requested_at, i.returned_at,
           r.status as request_status, r.request_type, e.status as equipment_status
    from public.rental_request_items i
    join public.rental_requests r on r.id = i.request_id
    join public.equipment e on e.id = i.equipment_id
    where i.request_id = p_request_id and i.equipment_id = any(p_equipment_ids)
    order by i.equipment_id
    for update of i, e
  loop
    if target.request_type <> '대여' or target.checked_out_at is null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '실제 출고 기록이 없는 장비입니다.'));
    elsif target.returned_at is not null then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '이미 반납 완료된 장비입니다.'));
    elsif target.request_status not in ('대여 중', '일부 수령', '반납 대기', '반납 확인 대기') then
      results := results || jsonb_build_array(jsonb_build_object('equipment_id', target.equipment_id, 'ok', false, 'reason', '현재 반납 확인 대상이 아닙니다.'));
    else
      update public.rental_request_items
        set return_requested_at = coalesce(return_requested_at, now()), returned_at = now(), returned_by = auth.uid()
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
    set returned_at = coalesce(return_item.returned_at, now()), returned_by = coalesce(return_item.returned_by, auth.uid())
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
    into total_count, remaining_count from public.rental_request_items where request_id = p_request_id;
  if remaining_count = 0 then
    parent_status := '반납 완료';
  elsif exists (select 1 from public.rental_request_items where request_id = p_request_id and return_requested_at is not null and returned_at is null) then
    parent_status := '반납 대기';
  else
    parent_status := '대여 중';
  end if;
  if changed_count > 0 then update public.rental_requests set status = parent_status where id = p_request_id; end if;
  return jsonb_build_object('updated', changed_count, 'returned', total_count - remaining_count, 'remaining', remaining_count, 'status', parent_status, 'results', results);
end;
$$;

-- Preserve notification meaning: approval notification occurs at approval;
-- checkout notification only occurs when all units are physically issued.
create or replace function public.enqueue_rental_notification()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare notification_event text;
begin
  if tg_op = 'INSERT' then
    notification_event := 'request_submitted';
  elsif new.status is distinct from old.status then
    notification_event := case new.status
      when '승인' then 'approved'
      when '수령 대기' then 'approved'
      when '대여 중' then 'checked_out'
      when '반납 완료' then 'returned'
      when '거절' then 'rejected'
      else null
    end;
  end if;
  if notification_event is not null then
    insert into public.notification_outbox (request_id, event_type, recipient_email, payload)
    values (new.id, notification_event, lower(trim(new.requester_email)), jsonb_build_object(
      'request_id', new.id, 'event_type', notification_event, 'requester_name', new.requester_name,
      'requester_email', lower(trim(new.requester_email)), 'student_number', upper(trim(new.student_number)),
      'requester_phone', new.requester_phone, 'purpose', new.purpose, 'start_date', new.start_date,
      'end_date', new.end_date, 'request_type', new.request_type,
      'return_components_confirmed', new.return_components_confirmed, 'status', new.status, 'note', new.note
    )) on conflict (request_id, event_type) do nothing;
  end if;
  return new;
end;
$$;

revoke all on function public.admin_review_rental_request(uuid, boolean, text) from public, anon;
revoke all on function public.admin_checkout_rental_items(uuid, uuid[]) from public, anon;
revoke all on function public.admin_complete_rental_item_returns(uuid, uuid[]) from public, anon;
grant execute on function public.admin_review_rental_request(uuid, boolean, text) to authenticated;
grant execute on function public.admin_checkout_rental_items(uuid, uuid[]) to authenticated;
grant execute on function public.admin_complete_rental_item_returns(uuid, uuid[]) to authenticated;
revoke all on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) from public;
grant execute on function public.create_rental_return_request(uuid, uuid, uuid, text, text, text, text, text, date, date, jsonb) to anon, authenticated;
