-- Student rental reads now use Auth UUID owner policies. Remove the prior
-- unauthenticated helper that accepted a caller supplied profile and IDs.
drop function if exists public.list_student_rental_requests(uuid[], text, text, text);
drop function if exists private.list_student_rental_requests(uuid[], text, text, text);
