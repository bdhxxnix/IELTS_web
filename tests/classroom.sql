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
\ir ../cloudbase/migrations/20261229160000_classroom_commands.sql
\ir ../cloudbase/migrations/20261229180000_classroom_read_only.sql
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
do $$
declare
  rev uuid;
  tbl text;
begin
  foreach tbl in array array['ielts_tasks','ielts_reviews','ielts_enrollment','ielts_teachers','ielts_records'] loop
    assert not has_any_column_privilege(tbl,'INSERT, UPDATE');
    assert not has_table_privilege(tbl,'DELETE');
    assert has_table_privilege(tbl,'SELECT');
  end loop;
  assert not has_table_privilege('ielts_teacher_grants','SELECT');
  assert not has_function_privilege('anon','ielts_classroom_change(text,text,text,uuid,text,boolean)','EXECUTE');
  assert not has_function_privilege('anon','ielts_save_record(text,text,text,uuid)','EXECUTE');
  perform ielts_save_record('student','score:ielts:c18:reading:0','[]',null);
  perform ielts_save_record('student','detail:ielts:c18:reading:0','[]',null);
  perform ielts_save_record('student','ielts:c18:reading:0:history','[]',null);
  rev := ielts_save_record('student','draft','private',null);
  assert rev is not null;
  assert ielts_save_record('student','draft','updated',rev) is not null;
  assert ielts_save_record('student','draft','stale',rev) is null;
end $$;
do $$ begin
  assert exists(select from ielts_records where item='draft' and payload='updated');
  assert not exists(select from ielts_enrollment where share_all);
end $$;
select ielts_classroom_change('student','submit','teacher',content=>'essay');
set test.uid = 'teacher';
do $$ begin assert (select count(*) from ielts_records) = 1; end $$;
select ielts_classroom_change('teacher','rename',content=>'Class A');
select ielts_classroom_change('teacher','assign','student',content=>'test');
do $$ begin assert not exists(select from ielts_tasks where done); end $$;
select ielts_classroom_change('teacher','feedback','student',id,'comment') from ielts_reviews;
set test.uid = 'other';
do $$ begin
  assert not exists(select from ielts_records);
  assert not exists(select from ielts_reviews);
  assert not exists(select from ielts_tasks);
end $$;
set test.uid = 'student';
select ielts_classroom_change('student','mark','teacher',id,enabled=>true) from ielts_tasks;
select ielts_classroom_change('student','share','teacher',enabled=>true);
do $$ begin assert exists(select from ielts_reviews where feedback='comment'); end $$;
set test.uid = 'teacher';
do $$ begin
  assert (select count(*) from ielts_records) = 4;
  assert exists(select from ielts_tasks where done);
end $$;
set test.uid = 'student';
select ielts_classroom_change('student','share','teacher',enabled=>false);
set test.uid = 'teacher';
do $$ begin
  assert (select array_agg(item) from ielts_records) = array['score:ielts:c18:reading:0'];
end $$;
set test.uid = 'student';
select ielts_classroom_change('student','share','teacher',enabled=>true);
set test.uid = 'teacher';
do $$ begin assert (select count(*) from ielts_records) = 4; end $$;
select ielts_rotate_invite();
set test.uid = 'student';
select ielts_classroom_change('student','withdraw','teacher',id) from ielts_reviews;
do $$ begin assert not exists(select from ielts_reviews); end $$;
select ielts_classroom_change('student','submit','teacher',content=>'second essay');
set test.uid = 'teacher';
select ielts_classroom_change('teacher','cancel_task','student',id) from ielts_tasks;
do $$ begin assert not exists(select from ielts_tasks); end $$;
set test.uid = 'student';
select ielts_classroom_change('student','leave','teacher');
set test.uid = 'teacher';
do $$ begin
  assert not exists(select from ielts_records);
  assert not exists(select from ielts_reviews);
  assert not exists(select from ielts_tasks);
end $$;
