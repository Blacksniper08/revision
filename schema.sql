-- SYSTEM 3.0 — HUNTER PROTOCOL
-- Database schema and private user data protection

create table if not exists public.hunter_data (
    user_id uuid primary key references auth.users(id) on delete cascade,
    data jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.hunter_data enable row level security;

-- Each user can only read their own data
create policy "Users can read their own data"
on public.hunter_data
for select
to authenticated
using (auth.uid() = user_id);

-- Each user can only insert their own data
create policy "Users can insert their own data"
on public.hunter_data
for insert
to authenticated
with check (auth.uid() = user_id);

-- Each user can only update their own data
create policy "Users can update their own data"
on public.hunter_data
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Automatically update the timestamp
create or replace function public.update_hunter_data_timestamp()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger hunter_data_updated_at
before update on public.hunter_data
for each row
execute function public.update_hunter_data_timestamp();

