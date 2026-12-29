-- Students who join or are already enrolled share their synced learning records
-- with their current teacher. Enrollment policies keep this access pair-scoped.
alter table public.ielts_enrollment
  add column share_all boolean not null default true;

update public.ielts_enrollment set share_all = true;

create policy shared_all_learning_records on public.ielts_records for select to authenticated
  using (owner_id in (
    select student from public.ielts_enrollment
    where teacher = auth.uid()::text and share_all
  ));
