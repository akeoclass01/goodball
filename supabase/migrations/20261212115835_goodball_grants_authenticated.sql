grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.exercises to authenticated;
grant select, insert, update, delete on public.safety_checks, public.routine_sessions, public.walk_logs, public.weekly_checks to authenticated;
grant usage, select on all sequences in schema public to authenticated;
