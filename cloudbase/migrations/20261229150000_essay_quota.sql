-- Only the server SDK can allocate one of three daily request slots.
create table public.ielts_essay_quota (
  owner_id text primary key,
  day date not null,
  attempts smallint not null check (attempts between 1 and 3)
);
alter table public.ielts_essay_quota enable row level security;
revoke all on public.ielts_essay_quota from public, anon, authenticated;

create function public.ielts_reserve_essay(p_uid text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Shanghai')::date;
begin
  insert into public.ielts_essay_quota as q (owner_id, day, attempts)
  values (p_uid, today, 1)
  on conflict (owner_id) do update
    set day = today, attempts = case when q.day = today then q.attempts + 1 else 1 end
    where q.day < today or (q.day = today and q.attempts < 3);
  return found;
end
$$;
revoke all on function public.ielts_reserve_essay(text) from public, anon, authenticated;
grant execute on function public.ielts_reserve_essay(text) to service_role;
