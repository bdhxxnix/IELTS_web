-- This database contains only the fixtures created by tests/classroom.sql.
set role authenticated;
set test.uid = 'student';
do $$ begin
  assert (select count(*) from ielts_records) = 4;
  assert exists(select from ielts_records where item='draft' and payload='updated');
  assert not has_any_column_privilege('ielts_records','UPDATE,INSERT');
  assert not has_function_privilege('authenticated','ielts_reserve_essay(text)','EXECUTE');
end $$;
set test.uid = 'teacher';
do $$ begin
  assert not exists(select from ielts_records);
  assert exists(select from ielts_teachers where class_name='Class A');
end $$;
