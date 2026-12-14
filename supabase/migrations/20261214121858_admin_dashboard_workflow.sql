-- Administrator asset metadata and audit log foundation.
-- Sensitive writes are intentionally not granted to browser anon clients;
-- wire these operations through a verified server-side admin identity.

alter table public.equipment
  add column if not exists image_url text,
  add column if not exists damage_history text not null default '',
  add column if not exists status_reason text not null default '',
  add column if not exists archived_at timestamptz,
  add column if not exists disposed_at timestamptz;

alter table public.equipment drop constraint if exists equipment_status_check;
alter table public.equipment add constraint equipment_status_check
  check (status in ('대출 가능', '대출 중', '대출 불가', '승인 후 수령 대기', '파손·수리', '분실', '보관', '폐기'));

create table if not exists public.admin_activity_log (
  id uuid primary key default gen_random_uuid(),
  actor_email text not null,
  action text not null,
  subject text not null,
  reason text not null default '',
  equipment_id uuid references public.equipment(id) on delete set null,
  request_id uuid references public.rental_requests(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists admin_activity_log_created_idx
  on public.admin_activity_log (created_at desc);

alter table public.admin_activity_log enable row level security;
revoke all on public.admin_activity_log from anon, authenticated;
revoke all on public.equipment from anon;
grant select on public.equipment to anon, authenticated;
