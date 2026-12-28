create table public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 100),
  description text,
  price numeric not null check (price >= 0),
  category text not null,
  location text,
  seller_email text not null,
  image_url text,
  created_at timestamptz not null default now()
);
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  buyer_email text not null,
  seller_email text not null,
  message text not null check (char_length(message) <= 1000),
  created_at timestamptz not null default now()
);
alter table public.listings enable row level security;
alter table public.messages enable row level security;
grant select, insert on public.listings to anon;
grant insert on public.messages to anon;
create policy "read listings" on public.listings for select to anon using (true);
create policy "add listings" on public.listings for insert to anon with check (true);
create policy "add messages" on public.messages for insert to anon with check (true);
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-photos','listing-photos',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy "upload listing photos" on storage.objects for insert to anon with check (bucket_id = 'listing-photos');
