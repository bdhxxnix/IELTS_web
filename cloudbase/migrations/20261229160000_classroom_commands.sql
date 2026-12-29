-- Derive the actor from the authenticated session. The supplied actor is only
-- a consistency check for requests queued before a browser account switch.
create function public.ielts_classroom_change(
  actor text, operation text, peer text default null, target uuid default null,
  content text default null, enabled boolean default null
) returns void language plpgsql security definer set search_path = '' as $$
declare
  me text := auth.uid()::text;
  tutor text;
  learner text;
begin
  if me is null or actor is distinct from me then
    raise exception 'Session changed' using errcode = '42501';
  end if;
  if operation = 'rename' then
    update public.ielts_teachers set class_name = trim(content) where uid = me;
    if not found then raise exception 'Teacher required' using errcode = '42501'; end if;
    return;
  end if;
  if operation in ('assign', 'cancel_task', 'feedback') then
    tutor := me;
    learner := peer;
  else
    tutor := peer;
    learner := me;
  end if;
  perform 1 from public.ielts_enrollment
    where teacher = tutor and student = learner for update;
  if not found then raise exception 'Membership required' using errcode = '42501'; end if;

  case operation
    when 'share' then
      update public.ielts_enrollment set share_all = enabled where teacher = tutor and student = learner;
    when 'leave' then
      delete from public.ielts_enrollment where teacher = tutor and student = learner;
    when 'assign' then
      insert into public.ielts_tasks(teacher, student, body) values(tutor, learner, trim(content));
    when 'cancel_task' then
      delete from public.ielts_tasks where id = target and teacher = tutor and student = learner;
    when 'mark' then
      update public.ielts_tasks set done = enabled where id = target and teacher = tutor and student = learner;
    when 'submit' then
      insert into public.ielts_reviews(teacher, student, essay) values(tutor, learner, trim(content));
    when 'withdraw' then
      delete from public.ielts_reviews where id = target and teacher = tutor and student = learner;
    when 'feedback' then
      update public.ielts_reviews set feedback = trim(content) where id = target and teacher = tutor and student = learner;
    else raise exception 'Unknown classroom command';
  end case;
  if not found then raise exception 'Record unavailable' using errcode = 'P0002'; end if;
end $$;
revoke all on function public.ielts_classroom_change(text,text,text,uuid,text,boolean) from public, anon;
grant execute on function public.ielts_classroom_change(text,text,text,uuid,text,boolean) to authenticated;

-- A null result means another device saved first. Never overwrite it.
create function public.ielts_save_record(actor text, record_key text, body text, previous uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  me text := auth.uid()::text;
  saved uuid;
begin
  if me is null or actor is distinct from me then
    raise exception 'Session changed' using errcode = '42501';
  end if;
  if previous is null then
    insert into public.ielts_records(owner_id, item, payload) values(me, record_key, body)
      on conflict (owner_id, item) do nothing returning revision into saved;
  else
    update public.ielts_records set payload = body, revision = gen_random_uuid()
      where owner_id = me and item = record_key and revision = previous returning revision into saved;
  end if;
  return saved;
end $$;
revoke all on function public.ielts_save_record(text,text,text,uuid) from public, anon;
grant execute on function public.ielts_save_record(text,text,text,uuid) to authenticated;
