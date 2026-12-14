create table public.equipment_reviews (
  id uuid primary key default gen_random_uuid(),
  asset_no text not null check (char_length(btrim(asset_no)) between 1 and 80),
  rating smallint not null check (rating between 1 and 5),
  reviewer_alias text not null default '익명' check (char_length(btrim(reviewer_alias)) between 1 and 24),
  review_text text not null check (char_length(btrim(review_text)) between 2 and 600),
  sample_url text check (sample_url is null or (char_length(sample_url) <= 1000 and sample_url ~ '^https://')),
  created_at timestamptz not null default now()
);
create index equipment_reviews_asset_created_idx on public.equipment_reviews (asset_no, created_at desc);
alter table public.equipment_reviews enable row level security;
revoke all on public.equipment_reviews from anon, authenticated;
grant select (id, asset_no, rating, reviewer_alias, review_text, sample_url, created_at) on public.equipment_reviews to anon, authenticated;
grant insert (asset_no, rating, reviewer_alias, review_text, sample_url) on public.equipment_reviews to anon, authenticated;
create policy equipment_reviews_public_read on public.equipment_reviews for select to anon, authenticated using (true);
create policy equipment_reviews_public_submit on public.equipment_reviews for insert to anon, authenticated with check (true);
comment on table public.equipment_reviews is 'Public, anonymous equipment reviews and sample links. No school email, student number, phone, or identity data is collected.';
update public.equipment set storage_location = '309호' where storage_location = '413호';
