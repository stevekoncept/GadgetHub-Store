-- Run this in Supabase -> SQL Editor.
-- The admin policy below uses the gadgethub@gmail.com account.
-- Create that account in Authentication -> Users before using admin features.

create table if not exists products (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  brand text,
  price numeric not null,
  stock int not null default 0,
  rating numeric default 0,
  reviews int default 0,
  image text,
  description text,
  featured boolean default false,
  created_at timestamptz default now()
);

alter table public.products enable row level security;

-- Required API role grants. RLS alone does not grant table access.
grant usage on schema public to anon, authenticated;
grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;
grant usage, select on sequence public.products_id_seq to authenticated;

-- Recreate policies cleanly so rerunning this script is safe.
drop policy if exists "Public can read products" on public.products;
drop policy if exists "Admin can write products" on public.products;

create policy "Public can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

create policy "Admin can write products"
  on public.products
  for all
  to authenticated
  using ((auth.jwt() ->> 'email') = 'your-admin@email.com')
  with check ((auth.jwt() ->> 'email') = 'your-admin@email.com');
