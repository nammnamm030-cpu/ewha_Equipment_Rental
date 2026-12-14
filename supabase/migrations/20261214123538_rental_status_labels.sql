-- Keep older rows readable while using the requested current label.
alter table public.equipment drop constraint if exists equipment_status_check;
update public.equipment set status = '대여 가능' where status = '대출 가능';
alter table public.equipment add constraint equipment_status_check
  check (status in ('대여 가능', '대출 가능', '대여 중', '대출 중', '대출 불가', '승인 후 수령 대기', '파손·수리', '분실', '보관', '폐기'));
