-- An administrator can pause paid requests by setting daily_limit to zero.
create table public.ielts_essay_budget (
  singleton boolean primary key default true check (singleton),
  day date not null,
  used integer not null default 0 check (used >= 0),
  daily_limit integer not null default 100 check (daily_limit >= 0)
);
alter table public.ielts_essay_budget enable row level security;
revoke all on public.ielts_essay_budget from public, anon, authenticated;
insert into public.ielts_essay_budget(day) values ((now() at time zone 'Asia/Shanghai')::date);

create or replace function public.ielts_reserve_essay(p_uid text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Shanghai')::date;
  budget public.ielts_essay_budget%rowtype;
begin
  if nullif(trim(p_uid), '') is null then return false; end if;
  select * into budget from public.ielts_essay_budget where singleton for update;
  if not found or budget.daily_limit = 0 or budget.day > today or
     (budget.day = today and budget.used >= budget.daily_limit) then
    return false;
  end if;
  insert into public.ielts_essay_quota as q (owner_id, day, attempts)
    values (p_uid, today, 1)
  on conflict (owner_id) do update
    set day = today, attempts = case when q.day = today then q.attempts + 1 else 1 end
    where q.day < today or (q.day = today and q.attempts < 3);
  if not found then return false; end if;
  update public.ielts_essay_budget
    set day = today, used = case when day = today then used + 1 else 1 end
    where singleton;
  return true;
end $$;
revoke all on function public.ielts_reserve_essay(text) from public, anon, authenticated;
grant execute on function public.ielts_reserve_essay(text) to service_role;
