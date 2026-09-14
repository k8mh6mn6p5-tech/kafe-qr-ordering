-- Kala Coffee QR Dine-In — skema Supabase (Postgres)
-- Jalankan di SQL Editor Supabase. RLS diaktifkan dengan policy baca publik + tulis anonim untuk demo kafe.
-- Untuk produksi, ganti policy insert dengan auth / signed token meja.

create table if not exists menus (
  id text primary key,
  name text not null,
  description text default '',
  price integer not null check (price >= 0),
  category text not null,
  tag text,
  available boolean default true,
  created_at timestamptz default now()
);

create table if not exists tables (
  no integer primary key,
  zone text not null,
  seats integer default 4,
  status text default 'available'
);

create table if not exists orders (
  id text primary key,
  table_no integer references tables(no),
  items jsonb not null,
  subtotal integer not null,
  service integer not null,
  tax integer not null,
  total integer not null,
  payment text default 'qris',
  status text default 'brewing' check (status in ('brewing','ready','served','paid')),
  created_at timestamptz default now()
);

-- Contoh data (sesuai prototype ZIP)
insert into menus (id, name, description, price, category, tag, available) values
  ('flat-white','Artisanal Flat White','Double shot espresso Flores Bajawa, micro-foam beludru.',38000,'Specialty Coffee','Best Seller',true),
  ('almond-croissant','Almond Croissant','Butter croissant frangipane & almond panggang.',35000,'Artisanal Pastry','Fresh Baked',true),
  ('cold-drip','Cold Drip Java Honey','Ekstraksi 12 jam, aroma madu alami.',42000,'Specialty Coffee','Habis',false),
  ('avo-sourdough','Avocado Sourdough','Smashed avocado, dukkah, feta di sourdough panggang.',48000,'Brunch','Vegetarian',true)
on conflict (id) do nothing;

insert into tables (no, zone, seats)
select g, (array['North Courtyard','Indoor Bar','Patio Selatan'])[(g-1)/6+1], 4
from generate_series(1,18) g
on conflict (no) do nothing;

alter table menus enable row level security;
alter table tables enable row level security;
alter table orders enable row level security;

drop policy if exists "public read menus" on menus;
create policy "public read menus" on menus for select using (true);
drop policy if exists "public read tables" on tables;
create policy "public read tables" on tables for select using (true);
drop policy if exists "public read orders" on orders;
create policy "public read orders" on orders for select using (true);
drop policy if exists "anon insert orders" on orders;
create policy "anon insert orders" on orders for insert with check (true);
drop policy if exists "anon update orders" on orders;
create policy "anon update orders" on orders for update using (true);
