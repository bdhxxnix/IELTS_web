-- Teacher grants are managed exclusively from the CloudBase SQL console.
create table public.ielts_teachers (
  uid text primary key,
  name text not null check (length(name) between 1 and 40)
);
create table public.ielts_records (
  owner_id text not null default auth.uid()::text,
  item text not null check (length(item) between 1 and 250),
  payload text check (octet_length(payload) <= 1048576),
  revision uuid not null default gen_random_uuid(),
  primary key (owner_id, item)
);
create table public.ielts_enrollment (
  student text primary key default auth.uid()::text,
  teacher text not null references public.ielts_teachers(uid),
  nickname text not null check (length(trim(nickname)) between 1 and 40)
);
create index ielts_by_teacher on public.ielts_enrollment(teacher);
create table public.ielts_tasks (
  id uuid primary key default gen_random_uuid(),
  teacher text not null default auth.uid()::text references public.ielts_teachers(uid),
  student text not null,
  body text not null check (length(trim(body)) between 1 and 500),
  created_at timestamptz not null default now()
);
create index ielts_task_student on public.ielts_tasks(student);
revoke all on public.ielts_teachers, public.ielts_records, public.ielts_enrollment, public.ielts_tasks from public, anon, authenticated;
grant select on public.ielts_teachers to authenticated;
grant select, insert, update on public.ielts_records to authenticated;
grant select, insert, delete on public.ielts_enrollment to authenticated;
grant select, insert, delete on public.ielts_tasks to authenticated;
alter table public.ielts_teachers enable row level security;
alter table public.ielts_enrollment enable row level security;
alter table public.ielts_records enable row level security;
alter table public.ielts_tasks enable row level security;
create policy teacher_self on public.ielts_teachers for select to authenticated using (uid = (select auth.uid()::text));
create policy student_membership on public.ielts_enrollment for all to authenticated
  using (student = (select auth.uid()::text)) with check (student = (select auth.uid()::text));
create policy teacher_roster on public.ielts_enrollment for select to authenticated
  using (teacher = (select auth.uid()::text));
create policy own_records on public.ielts_records for all to authenticated
  using (owner_id = (select auth.uid()::text)) with check (owner_id = (select auth.uid()::text));
create policy shared_scores on public.ielts_records for select to authenticated
  using (item like 'score:%' and owner_id in
    (select student from public.ielts_enrollment where teacher = (select auth.uid()::text)));
create policy assign_tasks on public.ielts_tasks for all to authenticated
  using (teacher = (select auth.uid()::text))
  with check (teacher = (select auth.uid()::text) and student in
    (select student from public.ielts_enrollment where teacher = (select auth.uid()::text)));
create policy read_tasks on public.ielts_tasks for select to authenticated
  using (student = (select auth.uid()::text) and teacher in
    (select teacher from public.ielts_enrollment where student = (select auth.uid()::text)));
