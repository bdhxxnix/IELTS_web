-- Use an empty temporary test cluster.
reset role;
create role service_role;
\ir ../cloudbase/migrations/20261229150000_essay_quota.sql
\ir ../cloudbase/migrations/20261229170000_essay_budget.sql
do $$ begin
  assert not has_function_privilege('authenticated','ielts_reserve_essay(text)','execute');
  assert not has_function_privilege('anon','ielts_reserve_essay(text)','execute');
  assert not has_table_privilege('authenticated','ielts_essay_budget','select,update');
end $$;
update ielts_essay_budget set daily_limit=4;
set role service_role;
do $$ begin
  assert ielts_reserve_essay('one');
  assert ielts_reserve_essay('one');
  assert ielts_reserve_essay('one');
  assert not ielts_reserve_essay('one');
  assert ielts_reserve_essay('two');
  assert not ielts_reserve_essay('three');
end $$;
reset role;
do $$ begin
  assert (select used from ielts_essay_budget) = 4;
  assert not exists(select from ielts_essay_quota where owner_id='three');
end $$;
update ielts_essay_budget set day=day-1;
update ielts_essay_quota set day=day-1;
do $$ begin
  assert ielts_reserve_essay('one');
  assert (select used from ielts_essay_budget) = 1;
  assert (select attempts from ielts_essay_quota where owner_id='one') = 1;
end $$;
update ielts_essay_budget set daily_limit=0;
do $$ begin assert not ielts_reserve_essay('two'); end $$;
