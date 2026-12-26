-- Momoring subscriptions & PPP pricing profiles (shared "jalakorea" Supabase project).
-- Uses the momoring_ prefix so it never clashes with jalakorea's own tables.

create table if not exists public.momoring_profiles (
  user_id                  uuid primary key references auth.users (id) on delete cascade,
  plan_type                text not null default 'free' check (plan_type in ('free', 'pro', 'plus')),
  pricing_tier             text not null default 'tier1' check (pricing_tier in ('tier1', 'kr', 'tier2')),
  active_language          text,
  active_track             text check (active_track in ('general', 'exam')),
  last_language_changed_at timestamptz,
  stripe_customer_id       text,
  subscription_status      text not null default 'inactive',
  updated_at               timestamptz not null default now()
);

alter table public.momoring_profiles enable row level security;

-- Learners can read their own subscription profile.
drop policy if exists "momoring_profiles read own" on public.momoring_profiles;
create policy "momoring_profiles read own" on public.momoring_profiles
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Learners can insert their own initial free profile row.
drop policy if exists "momoring_profiles insert own free" on public.momoring_profiles;
create policy "momoring_profiles insert own free" on public.momoring_profiles
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and plan_type = 'free'
    and stripe_customer_id is null
    and subscription_status = 'inactive'
  );

-- Learners can update learning preferences (active_language, active_track, last_language_changed_at),
-- but cannot escalate plan_type, stripe_customer_id, or subscription_status directly from the client.
drop policy if exists "momoring_profiles update own prefs" on public.momoring_profiles;
create policy "momoring_profiles update own prefs" on public.momoring_profiles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.momoring_protect_billing_columns()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Service role (Stripe webhooks) and admins may modify billing fields freely.
  if current_setting('role', true) = 'service_role' or public.momoring_is_admin() then
    new.updated_at := now();
    return new;
  end if;

  if new.plan_type is distinct from old.plan_type
     or new.stripe_customer_id is distinct from old.stripe_customer_id
     or new.subscription_status is distinct from old.subscription_status
     or new.pricing_tier is distinct from old.pricing_tier then
    raise exception 'billing fields can only be updated by the server or an admin';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_momoring_protect_billing on public.momoring_profiles;
create trigger trg_momoring_protect_billing
  before update on public.momoring_profiles
  for each row execute function public.momoring_protect_billing_columns();

-- Admins can read and update all subscription profiles.
drop policy if exists "momoring_profiles admin read" on public.momoring_profiles;
create policy "momoring_profiles admin read" on public.momoring_profiles
  for select to authenticated
  using ((select public.momoring_is_admin()));

drop policy if exists "momoring_profiles admin update" on public.momoring_profiles;
create policy "momoring_profiles admin update" on public.momoring_profiles
  for update to authenticated
  using ((select public.momoring_is_admin()))
  with check ((select public.momoring_is_admin()));

grant select, insert, update on public.momoring_profiles to authenticated;
