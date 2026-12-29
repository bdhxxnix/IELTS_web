-- Keep current membership choices. New enrollments start with scores only.
alter table public.ielts_enrollment alter column share_all set default false;
revoke update on public.ielts_enrollment from authenticated;
revoke update(share_details, share_answers) on public.ielts_enrollment from authenticated;
grant update(share_all) on public.ielts_enrollment to authenticated;

-- One consent switch for all non-score records, including older attempt formats.
drop policy if exists shared_attempt_details on public.ielts_records;
drop policy if exists shared_attempt_history on public.ielts_records;
alter policy shared_scores on public.ielts_records using (
  item ~ '^score:ielts:c[0-9]+:(reading|listening):[0-9]+$'
  and owner_id in (
    select student from public.ielts_enrollment where teacher = (select auth.uid()::text)
  )
);
alter policy shared_all_learning_records on public.ielts_records using (
  owner_id in (
    select student from public.ielts_enrollment
    where teacher = (select auth.uid()::text) and share_all
  )
);
revoke update on public.ielts_records from authenticated;
grant update(payload, revision) on public.ielts_records to authenticated;
