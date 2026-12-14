-- 관리자 처리 RPC는 인증된 관리자만 실행할 수 있도록 익명 권한을 제거합니다.
revoke all on function public.admin_checkout_rental_items(uuid, uuid[]) from anon, public;
revoke all on function public.admin_complete_rental_item_returns(uuid, uuid[]) from anon, public;
grant execute on function public.admin_checkout_rental_items(uuid, uuid[]) to authenticated;
grant execute on function public.admin_complete_rental_item_returns(uuid, uuid[]) to authenticated;
