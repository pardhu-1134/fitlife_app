create table if not exists public.fitlife_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  profile jsonb not null default '{}'::jsonb,
  logs jsonb not null default '{}'::jsonb,
  schedule jsonb,
  updated_at timestamptz not null default now()
);

alter table public.fitlife_profiles enable row level security;

drop policy if exists "Users can read their own FitLife profile" on public.fitlife_profiles;
create policy "Users can read their own FitLife profile"
on public.fitlife_profiles
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own FitLife profile" on public.fitlife_profiles;
create policy "Users can insert their own FitLife profile"
on public.fitlife_profiles
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own FitLife profile" on public.fitlife_profiles;
create policy "Users can update their own FitLife profile"
on public.fitlife_profiles
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
