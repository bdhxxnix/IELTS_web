-- Apply together with the new account page. Existing memberships stay intact.
alter table public.ielts_teachers
  add column invite_code text not null unique default upper(left(replace(gen_random_uuid()::text, '-', ''), 12)),
  add column class_name text not null default '雅思班' check (length(trim(class_name)) between 1 and 40);
grant update(class_name) on public.ielts_teachers to authenticated;
create policy edit_class on public.ielts_teachers for update to authenticated
  using (uid = auth.uid()::text) with check (uid = auth.uid()::text);

alter table public.ielts_enrollment
  add column share_details boolean not null default false,
  add constraint ielts_pair unique(student,teacher);
revoke insert on public.ielts_enrollment from authenticated;
grant update(share_details) on public.ielts_enrollment to authenticated;

-- Only an authenticated student presenting the current invitation may enroll.
create function public.ielts_invite(code text, display_name text default null)
returns table(teacher_name text, class_name text)
language plpgsql security definer set search_path = '' as $$
declare
  me text := auth.uid()::text;
  t public.ielts_teachers%rowtype;
begin
  if me is null or exists(select 1 from public.ielts_teachers where uid = me) then
    raise exception 'Student account required';
  end if;
  select * into strict t from public.ielts_teachers where invite_code = upper(trim(code)) for share;
  if display_name is not null then
    insert into public.ielts_enrollment(student, teacher, nickname)
      values (me, t.uid, trim(display_name));
  end if;
  return query select t.name, t.class_name;
end $$;
create function public.ielts_rotate_invite() returns void
language sql security definer set search_path = '' as $$
  update public.ielts_teachers set invite_code = default where uid = auth.uid()::text;
$$;
revoke all on function public.ielts_invite(text,text), public.ielts_rotate_invite() from public, anon;
grant execute on function public.ielts_invite(text,text), public.ielts_rotate_invite() to authenticated;

create policy shared_attempt_details on public.ielts_records for select to authenticated
  using (item like 'detail:ielts:%' and owner_id in (
    select student from public.ielts_enrollment where teacher = auth.uid()::text and share_details
  ));

alter table public.ielts_tasks add column done boolean not null default false;
grant update(done) on public.ielts_tasks to authenticated;
-- The original teacher policy was FOR ALL. Limit it to its original operations.
alter policy assign_tasks on public.ielts_tasks using (
  teacher = auth.uid()::text and exists (
    select 1 from public.ielts_enrollment e
    where e.teacher = ielts_tasks.teacher and e.student = ielts_tasks.student
  )
);
create policy mark_task on public.ielts_tasks for update to authenticated
  using (student = auth.uid()::text and exists (
    select 1 from public.ielts_enrollment e
    where e.teacher = ielts_tasks.teacher and e.student = ielts_tasks.student
  )) with check (student = auth.uid()::text);

create table public.ielts_reviews (
  id uuid primary key default gen_random_uuid(),
  teacher text not null,
  student text not null default auth.uid()::text,
  essay text not null check (length(trim(essay)) between 1 and 16000),
  feedback text check (length(trim(feedback)) between 1 and 4000),
  created_at timestamptz not null default now(),
  foreign key (student, teacher) references public.ielts_enrollment(student,teacher) on delete cascade
);
create index reviews_pair on public.ielts_reviews(teacher,student,created_at);
alter table public.ielts_reviews enable row level security;
revoke all on public.ielts_reviews from public, anon, authenticated;
grant select, delete, insert(teacher,student,essay), update(feedback) on public.ielts_reviews to authenticated;
create policy participants on public.ielts_reviews for select to authenticated
  using (auth.uid()::text in (student, teacher));
create policy submit_essay on public.ielts_reviews for insert to authenticated
  with check (student = auth.uid()::text);
create policy withdraw_essay on public.ielts_reviews for delete to authenticated
  using (student = auth.uid()::text);
create policy give_feedback on public.ielts_reviews for update to authenticated
  using (teacher = auth.uid()::text) with check (teacher = auth.uid()::text);

create policy only_student_marks on public.ielts_tasks as restrictive for update to authenticated
  using (student = auth.uid()::text) with check (student = auth.uid()::text);
revoke insert on public.ielts_tasks from authenticated;
grant insert(teacher,student,body) on public.ielts_tasks to authenticated;

-- Private, expiring, single-use credentials. Administrators may pin a grant to a UID.
create table public.ielts_teacher_grants (
  token uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 40),
  target_uid text,
  expires_at timestamptz not null default now() + interval '48 hours'
);
alter table public.ielts_teacher_grants enable row level security;
revoke all on public.ielts_teacher_grants from public, anon, authenticated;
create function public.ielts_activate_teacher(activation text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me text := auth.uid()::text;
  teacher_name text;
begin
  if me is null or exists(select 1 from public.ielts_enrollment where student = me) then
    raise exception 'Unenrolled account required';
  end if;
  delete from public.ielts_teacher_grants where token = trim(activation)::uuid
    and expires_at > now() and (target_uid is null or target_uid = me)
    returning name into strict teacher_name;
  insert into public.ielts_teachers(uid, name) values(me,teacher_name);
end $$;
revoke all on function public.ielts_activate_teacher(text) from public, anon;
grant execute on function public.ielts_activate_teacher(text) to authenticated;
