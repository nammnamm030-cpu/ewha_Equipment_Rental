-- Student sessions are currently stored locally, so the browser cannot use
-- auth.uid() to read its own rows. Allow status refresh only for request UUIDs
-- already held by that browser and only when all stored student identifiers
-- match. Do not grant direct SELECT on rental_requests or its item table.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create or replace function private.list_student_rental_requests(
  p_request_ids uuid[],
  p_requester_name text,
  p_requester_email text,
  p_student_number text
) returns setof jsonb
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
begin
  if p_request_ids is null or cardinality(p_request_ids) = 0 then
    return;
  end if;
  if cardinality(p_request_ids) > 100
    or p_requester_name is null or length(trim(p_requester_name)) < 2
    or p_requester_email is null or position('@' in p_requester_email) < 3
    or p_student_number is null or length(trim(p_student_number)) < 4 then
    raise exception '신청자 정보 또는 조회 범위를 확인해주세요.' using errcode = '22023';
  end if;

  return query
  select jsonb_build_object(
    'id', r.id,
    'request_type', r.request_type,
    'purpose', r.purpose,
    'start_date', r.start_date,
    'end_date', r.end_date,
    'status', r.status,
    'note', r.note,
    'created_at', r.created_at,
    'rental_request_items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'request_id', i.request_id,
        'equipment_id', i.equipment_id,
        'asset_no_snapshot', i.asset_no_snapshot,
        'equipment_name_snapshot', i.equipment_name_snapshot,
        'checked_out_at', i.checked_out_at,
        'checked_out_by', i.checked_out_by,
        'return_requested_at', i.return_requested_at,
        'returned_at', i.returned_at,
        'returned_by', i.returned_by,
        'processing_note', i.processing_note
      ) order by i.created_at)
      from public.rental_request_items i
      where i.request_id = r.id
    ), '[]'::jsonb)
  )
  from public.rental_requests r
  where r.id = any(p_request_ids)
    and r.request_type = '대여'
    and (
      (r.requester_id is not null and auth.uid() is not null and r.requester_id = auth.uid())
      or (
        lower(trim(r.requester_name)) = lower(trim(p_requester_name))
        and lower(trim(r.requester_email)) = lower(trim(p_requester_email))
        and upper(trim(r.student_number)) = upper(trim(p_student_number))
      )
    )
  order by r.created_at desc;
end;
$$;

revoke all on function private.list_student_rental_requests(uuid[], text, text, text) from public;
grant execute on function private.list_student_rental_requests(uuid[], text, text, text) to anon, authenticated;

create or replace function public.list_student_rental_requests(
  p_request_ids uuid[],
  p_requester_name text,
  p_requester_email text,
  p_student_number text
) returns setof jsonb
language sql
security invoker
set search_path = private, pg_temp
as $$
  select * from private.list_student_rental_requests(
    p_request_ids, p_requester_name, p_requester_email, p_student_number
  );
$$;

revoke all on function public.list_student_rental_requests(uuid[], text, text, text) from public;
grant execute on function public.list_student_rental_requests(uuid[], text, text, text) to anon, authenticated;
