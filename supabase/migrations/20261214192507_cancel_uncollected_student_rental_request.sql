-- Cancellation uses a narrow private SECURITY DEFINER helper because demo
-- student sign-in is local-only. Authenticated users must own the request;
-- anon requests require the opaque request UUID and matching student details.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create or replace function private.cancel_uncollected_rental_request(
  p_request_id uuid,
  p_requester_name text,
  p_requester_email text,
  p_student_number text
) returns boolean
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  request_row public.rental_requests%rowtype;
begin
  if p_request_id is null then
    raise exception '취소할 신청을 찾지 못했습니다.' using errcode = '22023';
  end if;

  select * into request_row
  from public.rental_requests
  where id = p_request_id
  for update;

  if not found then
    raise exception '신청 내역을 찾지 못했습니다.' using errcode = 'P0002';
  end if;

  if request_row.requester_id is not null then
    if request_row.requester_id is distinct from auth.uid() then
      raise exception '본인의 신청만 취소할 수 있습니다.' using errcode = '42501';
    end if;
  elsif auth.uid() is not null
    or lower(trim(request_row.requester_name)) is distinct from lower(trim(coalesce(p_requester_name, '')))
    or lower(trim(request_row.requester_email)) is distinct from lower(trim(coalesce(p_requester_email, '')))
    or upper(trim(request_row.student_number)) is distinct from upper(trim(coalesce(p_student_number, ''))) then
    raise exception '신청자 정보가 일치하지 않습니다.' using errcode = '42501';
  end if;

  if request_row.request_type <> '대여'
    or request_row.status not in ('신청', '승인', '수령 대기') then
    raise exception '신청 대기 또는 수령 대기 상태에서만 취소할 수 있습니다.' using errcode = '22023';
  end if;

  if exists (
    select 1 from public.rental_request_items i
    where i.request_id = p_request_id
      and (i.checked_out_at is not null or i.returned_at is not null)
  ) then
    raise exception '장비 수령 처리가 시작된 신청은 취소할 수 없습니다.' using errcode = '22023';
  end if;

  update public.rental_requests
  set status = '취소'
  where id = p_request_id
    and status in ('신청', '승인', '수령 대기');

  if not found then
    raise exception '신청 상태가 바뀌어 취소하지 못했습니다. 새로고침 후 다시 확인해주세요.' using errcode = '40001';
  end if;
  return true;
end;
$$;

revoke all on function private.cancel_uncollected_rental_request(uuid, text, text, text) from public;
grant execute on function private.cancel_uncollected_rental_request(uuid, text, text, text) to anon, authenticated;

create or replace function public.cancel_student_rental_request(
  p_request_id uuid,
  p_requester_name text,
  p_requester_email text,
  p_student_number text
) returns boolean
language sql
security invoker
set search_path = public, private, pg_temp
as $$
  select private.cancel_uncollected_rental_request(
    p_request_id, p_requester_name, p_requester_email, p_student_number
  );
$$;

revoke all on function public.cancel_student_rental_request(uuid, text, text, text) from public;
grant execute on function public.cancel_student_rental_request(uuid, text, text, text) to anon, authenticated;
