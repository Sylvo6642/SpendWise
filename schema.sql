-- =============================================================================
-- Spendwise — Supabase schema
-- Run this in the Supabase SQL editor (or `supabase db push`).
-- =============================================================================

-- Extensions ------------------------------------------------------------------
create extension if not exists "uuid-ossp";

-- =============================================================================
-- Tables
-- =============================================================================

-- profiles --------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  currency    text not null default 'INR',
  full_name   text,
  onboarded   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- categories ------------------------------------------------------------------
create table if not exists public.categories (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  name          text not null,
  icon          text not null default '📦',
  color         text not null default '#c2851b',
  budget_limit  numeric(12, 2),
  created_at    timestamptz not null default now()
);

create index if not exists categories_user_id_idx on public.categories(user_id);

-- expenses --------------------------------------------------------------------
create table if not exists public.expenses (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  category_id  uuid references public.categories(id) on delete set null,
  amount       numeric(12, 2) not null check (amount >= 0),
  note         text,
  date         date not null default current_date,
  created_at   timestamptz not null default now()
);

create index if not exists expenses_user_id_idx     on public.expenses(user_id);
create index if not exists expenses_date_idx        on public.expenses(date desc);
create index if not exists expenses_category_idx    on public.expenses(category_id);

-- =============================================================================
-- Row Level Security
-- =============================================================================

alter table public.profiles   enable row level security;
alter table public.categories enable row level security;
alter table public.expenses   enable row level security;

-- profiles: a user reads/updates only their own row
drop policy if exists "profiles: self select" on public.profiles;
drop policy if exists "profiles: self update" on public.profiles;
drop policy if exists "profiles: self insert" on public.profiles;

create policy "profiles: self select"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: self update"
  on public.profiles for update
  using (auth.uid() = id);

create policy "profiles: self insert"
  on public.profiles for insert
  with check (auth.uid() = id);

-- categories: full CRUD on own rows
drop policy if exists "categories: self all" on public.categories;
create policy "categories: self all"
  on public.categories for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- expenses: full CRUD on own rows
drop policy if exists "expenses: self all" on public.expenses;
create policy "expenses: self all"
  on public.expenses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- =============================================================================
-- Auth trigger: seed profile + 7 default categories on signup
-- =============================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', null))
  on conflict (id) do nothing;

  insert into public.categories (user_id, name, icon, color) values
    (new.id, 'Food',          '🍔', '#dfa12c'),
    (new.id, 'Transport',     '🚗', '#7a8c5d'),
    (new.id, 'Shopping',      '🛍️', '#c46844'),
    (new.id, 'Health',        '💊', '#8e4426'),
    (new.id, 'Entertainment', '🎬', '#9a6612'),
    (new.id, 'Bills',         '⚡', '#523c2a'),
    (new.id, 'Other',         '📦', '#a18a72');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
