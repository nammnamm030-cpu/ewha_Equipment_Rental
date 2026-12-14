-- Central student identity. A student must verify a university email before
-- any legacy anonymous requests are attached to this Auth UUID.
create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 2 and 80),
  student_number text not null unique check (upper(trim(student_number)) ~ '^[A-Z0-9]{4,20}$'),
  email text not null unique check (lower(trim(email)) ~ '^[^@[:space:]]+@(ewhain\.net|ewha\.ac\.kr)$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.student_profiles enable row level security;
revoke all on public.student_profiles from anon, authenticated;
grant select on public.student_profiles to service_role;

create or replace function private.sync_student_auth_profile()
returns trigger
language plpgsql
security definer
set search_path = public, auth, private, pg_temp
as $$
declare
  v_name text := trim(coalesce(new.raw_user_meta_data->>'full_name', ''));
  v_student_number text := upper(trim(coalesce(new.raw_user_meta_data->>'student_number', '')));
  v_email text := lower(trim(coalesce(new.email, '')));
begin
  -- Operators and Auth users created without student profile metadata are not
  -- affected by the student profile trigger.
  if new.raw_app_meta_data->>'role' = 'admin'
    or v_name = '' or v_student_number = '' then
    return new;
  end if;
  if tg_op = 'UPDATE' and (
    old.email is distinct from new.email
    or old.raw_user_meta_data->>'full_name' is distinct from new.raw_user_meta_data->>'full_name'
    or old.raw_user_meta_data->>'student_number' is distinct from new.raw_user_meta_data->>'student_number'
  ) then
    raise exception '학생 프로필 변경은 관리자 확인이 필요합니다.' using errcode = '42501';
  end if;
  if v_email !~ '^[^@[:space:]]+@(ewhain\.net|ewha\.ac\.kr)$'
    or v_student_number !~ '^[A-Z0-9]{4,20}$'
    or char_length(v_name) < 2 then
    raise exception '학교 이메일, 이름 또는 학번을 확인해주세요.' using errcode = '22023';
  end if;

  insert into public.student_profiles(user_id, full_name, student_number, email, updated_at)
  values (new.id, v_name, v_student_number, v_email, now())
  on conflict (user_id) do update
    set full_name = excluded.full_name,
        email = excluded.email,
        updated_at = now();

  -- app_metadata is server controlled and provides a stable display identity;
  -- authorization continues to use auth.uid() and the database profile.
  if coalesce(new.raw_app_meta_data->>'student_number', '') <> v_student_number
    or coalesce(new.raw_app_meta_data->>'full_name', '') <> v_name then
    update auth.users
       set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
         || jsonb_build_object('student_number', v_student_number, 'full_name', v_name)
     where id = new.id;
  end if;

  -- A verified email plus the matching student number is required. Never
  -- transfer a request already owned by another Auth UUID.
  if new.email_confirmed_at is not null then
    update public.rental_requests
       set requester_id = new.id
     where requester_id is null
       and lower(trim(requester_email)) = v_email
       and upper(trim(student_number)) = v_student_number;
  end if;
  return new;
end;
$$;

revoke all on function private.sync_student_auth_profile() from public, anon, authenticated;

drop trigger if exists sync_student_auth_profile_after_insert on auth.users;
create trigger sync_student_auth_profile_after_insert
after insert on auth.users
for each row execute function private.sync_student_auth_profile();

drop trigger if exists sync_student_auth_profile_after_update on auth.users;
create trigger sync_student_auth_profile_after_update
after update of email, raw_user_meta_data, email_confirmed_at on auth.users
for each row execute function private.sync_student_auth_profile();

create index if not exists rental_requests_requester_created_idx
  on public.rental_requests(requester_id, created_at desc)
  where requester_id is not null;

-- Existing authenticated owner SELECT policies already limit parent and child
-- rows to auth.uid(); they are intentionally left untouched.

create or replace function private.enforce_rental_request_auth_owner()
returns trigger
language plpgsql
set search_path = auth, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null and new.requester_id is not null then
    raise exception '로그인 계정과 대여 신청자가 일치하지 않습니다.' using errcode = '42501';
  end if;
  if v_uid is not null and new.requester_id is distinct from v_uid then
    raise exception '로그인 계정과 대여 신청자가 일치하지 않습니다.' using errcode = '42501';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_rental_request_auth_owner() from public, anon, authenticated;
drop trigger if exists enforce_rental_request_auth_owner on public.rental_requests;
create trigger enforce_rental_request_auth_owner
before insert on public.rental_requests
for each row execute function private.enforce_rental_request_auth_owner();
