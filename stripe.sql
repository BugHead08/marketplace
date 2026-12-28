alter table public.listings add column sold boolean not null default false;

create table public.sellers (
  email text primary key,
  stripe_account_id text not null unique,
  created_at timestamptz not null default now()
);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null unique references public.listings(id),
  stripe_session_id text not null unique,
  stripe_account_id text not null,
  buyer_email text,
  amount integer not null,
  fee integer not null,
  created_at timestamptz not null default now()
);
-- no policies: only the server (secret key) can read or write these
alter table public.sellers enable row level security;
alter table public.orders enable row level security;
grant all on public.sellers, public.orders to service_role;
