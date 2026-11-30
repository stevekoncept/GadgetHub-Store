-- Run this in Supabase -> SQL Editor.
-- Replace your-admin@email.com with the admin user you created in Authentication -> Users.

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

alter table products enable row level security;

-- Anyone can view the store.
create policy "Public can read products"
  on products for select
  using (true);

-- Only the admin account can add, edit or delete.
create policy "Admin can write products"
  on products for all
  using ((auth.jwt() ->> 'email') = 'your-admin@email.com')
  with check ((auth.jwt() ->> 'email') = 'your-admin@email.com');
