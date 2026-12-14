create table public.equipment_wishes (
  id uuid primary key default gen_random_uuid(),
  equipment_name text not null check (char_length(btrim(equipment_name)) between 1 and 100),
  category text not null check (category in ('카메라','빔프로젝터','TV 모니터','음향','조명','주변기기','기타')),
  reason text not null check (char_length(btrim(reason)) between 1 and 500),
  reference_url text check (reference_url is null or (char_length(reference_url) <= 1000 and reference_url ~ '^https?://')),
  created_at timestamptz not null default now()
);
create index equipment_wishes_created_at_idx on public.equipment_wishes (created_at desc);
alter table public.equipment_wishes enable row level security;
revoke all on public.equipment_wishes from anon, authenticated;
grant select (id, equipment_name, category, created_at) on public.equipment_wishes to anon, authenticated;
grant insert (equipment_name, category, reason, reference_url) on public.equipment_wishes to anon, authenticated;
create policy equipment_wishes_public_board on public.equipment_wishes for select to anon, authenticated using (true);
create policy equipment_wishes_submit on public.equipment_wishes for insert to anon, authenticated with check (true);
comment on table public.equipment_wishes is 'Shared equipment suggestion board. No names, student numbers, emails or credentials stored. Public API can read only equipment name, category and date; reasons and reference links are not readable by public roles.';
