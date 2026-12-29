alter table public.ielts_enrollment
  add column share_answers boolean not null default false;

create policy shared_attempt_history on public.ielts_records for select to authenticated
  using (item like 'ielts:c%:%:history' and owner_id in (
    select student from public.ielts_enrollment
    where teacher = auth.uid()::text and share_answers
  ));
