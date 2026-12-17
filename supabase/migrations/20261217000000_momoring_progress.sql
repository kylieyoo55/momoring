-- Momoring tables in the shared "jalakorea" Supabase project.
-- Every table is prefixed with momoring_ so it does not clash with jalakorea's own tables.

create table if not exists public.momoring_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.momoring_progress enable row level security;

drop policy if exists "momoring_progress own rows" on public.momoring_progress;
create policy "momoring_progress own rows" on public.momoring_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.momoring_progress to authenticated;
