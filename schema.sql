-- Enable RLS
alter table public.profiles enable row level security;
alter table public.vault_items enable row level security;
alter table public.sentinel_config enable row level security;
alter table public.beneficiaries enable row level security;
alter table public.audit_logs enable row level security;

-- Profiles
create table public.profiles (
  id uuid references auth.users not null primary key,
  username text unique,
  full_name text,
  avatar_url text,
  updated_at timestamptz
);

create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Vault Items
create table public.vault_items (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) not null,
  title text,
  encrypted_payload text not null,
  iv text not null,
  created_at timestamptz default now()
);

create policy "Users can view own vault items." on public.vault_items
  for select using (auth.uid() = user_id);

create policy "Users can insert own vault items." on public.vault_items
  for insert with check (auth.uid() = user_id);

create policy "Users can update own vault items." on public.vault_items
  for update using (auth.uid() = user_id);

create policy "Users can delete own vault items." on public.vault_items
  for delete using (auth.uid() = user_id);

-- Sentinel Config
create type sentinel_status as enum ('active', 'warning', 'released', 'deceased');

create table public.sentinel_config (
  user_id uuid references public.profiles(id) primary key,
  check_frequency_days int default 30,
  warning_threshold_days int default 5,
  last_active_at timestamptz default now(),
  status sentinel_status default 'active',
  next_check_at timestamptz generated always as (last_active_at + (check_frequency_days || ' days')::interval) stored
);

create policy "Users can view own config." on public.sentinel_config
  for select using (auth.uid() = user_id);

create policy "Users can update own config." on public.sentinel_config
  for update using (auth.uid() = user_id);

-- Beneficiaries
create table public.beneficiaries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) not null,
  email text not null,
  name text,
  access_token_hash text,
  unlocked_at timestamptz
);

create policy "Users can manage beneficiaries." on public.beneficiaries
  for all using (auth.uid() = user_id);

-- Audit Logs
create table public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id),
  action text not null,
  ip_hash text,
  created_at timestamptz default now()
);

create policy "Users can view own logs." on public.audit_logs
  for select using (auth.uid() = user_id);

create policy "System can insert logs." on public.audit_logs
  for insert with check (true); -- Needs stricter control via function or service role
