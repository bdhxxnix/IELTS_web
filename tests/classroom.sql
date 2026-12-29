-- Run only in a disposable PostgreSQL cluster: pg_virtualenv psql -X -v ON_ERROR_STOP=1 -f tests/classroom.sql
create role anon;
create role authenticated;
create schema auth;
create function auth.uid() returns text language sql stable as $$ select current_setting('test.uid') $$;
grant usage on schema auth to authenticated;
\ir ../cloudbase/migrations/20261224125814_ielts_learning.sql
\ir ../cloudbase/migrations/20261229090000_classroom.sql
\ir ../cloudbase/migrations/20261229120000_attempt_detail_sharing.sql
\ir ../cloudbase/migrations/20261229130000_full_student_records.sql
\ir ../cloudbase/migrations/20261229140000_classroom_consent.sql
insert into ielts_teacher_grants(name,target_uid) values ('Teacher','teacher') returning token \gset
set role authenticated;
set test.uid = 'teacher';
select ielts_activate_teacher(:'token');
select invite_code from ielts_teachers \gset
set test.uid = 'other';
select set_config('test.token', :'token', false);
do $$ begin
  begin
    perform ielts_activate_teacher(current_setting('test.token'));
    raise exception 'reused grant';
  exception when no_data_found then null; end;
  assert not has_table_privilege('ielts_teachers','INSERT');
  assert not has_table_privilege('ielts_enrollment','INSERT');
end $$;
set test.uid = 'student';
select * from ielts_invite(:'invite_code',null);
do $$ begin assert not exists(select from ielts_enrollment); end $$;
select * from ielts_invite(:'invite_code','Learner');
insert into ielts_records(item,payload) values ('score:ielts:c18:reading:0','[]'),('detail:ielts:c18:reading:0','[]'),('draft','private'),
  ('ielts:c18:reading:0:history','[]');
update ielts_records set payload='updated', revision=gen_random_uuid() where item='draft';
do $$ begin
  assert exists(select from ielts_records where item='draft' and payload='updated');
  assert not exists(select from ielts_enrollment where share_all);
end $$;
insert into ielts_reviews(teacher,student,essay) values ('teacher','student','essay') returning id;
set test.uid = 'teacher';
do $$ begin assert (select count(*) from ielts_records) = 1; end $$;
insert into ielts_tasks(teacher,student,body) values ('teacher','student','test') returning id;
update ielts_tasks set done=true;
do $$ begin assert not exists(select from ielts_tasks where done); end $$;
update ielts_reviews set feedback='comment';
set test.uid = 'other';
do $$ begin
  assert not exists(select from ielts_records);
  assert not exists(select from ielts_reviews);
  assert not exists(select from ielts_tasks);
end $$;
set test.uid = 'student';
update ielts_tasks set done=true returning id;
update ielts_enrollment set share_all=true returning student;
do $$ begin assert exists(select from ielts_reviews where feedback='comment'); end $$;
set test.uid = 'teacher';
do $$ begin
  assert (select count(*) from ielts_records) = 4;
  assert exists(select from ielts_tasks where done);
end $$;
set test.uid = 'student';
update ielts_enrollment set share_all=false;
set test.uid = 'teacher';
do $$ begin
  assert (select array_agg(item) from ielts_records) = array['score:ielts:c18:reading:0'];
end $$;
set test.uid = 'student';
update ielts_enrollment set share_all=true;
set test.uid = 'teacher';
do $$ begin assert (select count(*) from ielts_records) = 4; end $$;
select ielts_rotate_invite();
set test.uid = 'student';
delete from ielts_enrollment returning student;
set test.uid = 'teacher';
do $$ begin
  assert not exists(select from ielts_records);
  assert not exists(select from ielts_reviews);
  assert not exists(select from ielts_tasks);
end $$;
