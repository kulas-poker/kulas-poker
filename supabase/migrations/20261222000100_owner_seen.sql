-- When the owner's app was last open (one row per table). Only the game server reads and writes it.
create table if not exists public.owner_seen (
  table_id text primary key,
  at timestamptz not null default now()
);
alter table public.owner_seen enable row level security;
