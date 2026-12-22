-- Wrong PINs and table codes, so they cannot be guessed by trying again and again.
-- Only the game server reads and writes this table (no policies). Old rows are cleaned up on every insert.
create table if not exists public.login_fails (
  id bigint generated always as identity primary key,
  who text not null,
  at timestamptz not null default now()
);
create index if not exists login_fails_who_at on public.login_fails (who, at);
alter table public.login_fails enable row level security;

create or replace function public.login_fails_cleanup() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from login_fails where at < now() - interval '1 day';
  return null;
end $$;
drop trigger if exists login_fails_cleanup on public.login_fails;
create trigger login_fails_cleanup after insert on public.login_fails for each statement execute function public.login_fails_cleanup();
