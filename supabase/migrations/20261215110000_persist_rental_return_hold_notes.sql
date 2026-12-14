-- Persist an administrator's return hold memo on both the return request and
-- the corresponding source loan item so the student can see it cross-device.
create or replace function public.admin_set_rental_return_hold(
  p_return_request_id uuid,
  p_equipment_id uuid,
  p_note text
) returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  source_id uuid;
  note_text text := left(trim(coalesce(p_note, '')), 500);
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    raise exception '관리자 권한이 필요합니다.' using errcode = '42501';
  end if;

  select source_request_id into source_id
  from public.rental_requests
  where id = p_return_request_id and request_type = '반납'
  for update;
  if not found or source_id is null then
    raise exception '반납 신청을 찾을 수 없습니다.' using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.rental_request_items
    where request_id = p_return_request_id
      and equipment_id = p_equipment_id
      and returned_at is null
  ) then
    raise exception '보류할 반납 장비를 찾을 수 없습니다.' using errcode = '22023';
  end if;

  update public.rental_requests
  set status = '반납 확인 대기', note = note_text
  where id = p_return_request_id;

  update public.rental_request_items
  set processing_note = note_text
  where request_id = source_id
    and equipment_id = p_equipment_id
    and returned_at is null;
  if not found then
    raise exception '원본 대여 장비를 찾을 수 없습니다.' using errcode = '22023';
  end if;

  return jsonb_build_object('ok', true, 'note', note_text);
end;
$$;

revoke all on function public.admin_set_rental_return_hold(uuid, uuid, text) from public, anon;
grant execute on function public.admin_set_rental_return_hold(uuid, uuid, text) to authenticated;
