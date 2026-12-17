-- Momoring admins (shared jalakorea project). Add an admin with:
--   insert into public.momoring_admins (user_id)
--   select id from auth.users where email = '<admin email>';
-- (Run that in the SQL Editor after the admin has signed in once.)

create table if not exists public.momoring_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.momoring_admins enable row level security;

-- A user can only see whether they themselves are an admin. Nobody can write through the API.
drop policy if exists "momoring_admins read own" on public.momoring_admins;
create policy "momoring_admins read own" on public.momoring_admins
  for select to authenticated
  using ((select auth.uid()) = user_id);

grant select on public.momoring_admins to authenticated;

create or replace function public.momoring_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.momoring_admins where user_id = (select auth.uid()));
$$;

-- Admins can read every learner's progress.
drop policy if exists "momoring_progress admin read" on public.momoring_progress;
create policy "momoring_progress admin read" on public.momoring_progress
  for select to authenticated
  using ((select public.momoring_is_admin()));

-- Small dashboard numbers for the admin.
create or replace function public.momoring_admin_stats()
returns json
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.momoring_is_admin() then
    raise exception 'not an admin';
  end if;
  return json_build_object('learners', (select count(*) from public.momoring_progress));
end;
$$;

revoke all on function public.momoring_admin_stats() from public, anon;
grant execute on function public.momoring_admin_stats() to authenticated;
