-- Apply only after the RPC client has been published.
revoke insert, update, delete on public.ielts_records, public.ielts_tasks,
  public.ielts_enrollment, public.ielts_reviews, public.ielts_teachers from authenticated, anon, public;
revoke update(class_name) on public.ielts_teachers from authenticated;
revoke update(share_all) on public.ielts_enrollment from authenticated;
revoke update(payload, revision) on public.ielts_records from authenticated;
revoke insert(teacher, student, body), update(done) on public.ielts_tasks from authenticated;
revoke insert(teacher, student, essay), update(feedback) on public.ielts_reviews from authenticated;
