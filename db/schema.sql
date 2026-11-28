-- 100-Yard Apparel — schema + security (ITMGT 45.03, IA-B)
-- Paste into a BLANK Supabase project's SQL Editor and run once.

-- ---------- Tables ----------

create table products (
  id          bigint generated always as identity primary key,
  sku         text unique not null,
  name        text not null,
  category    text not null,
  price       numeric(10,2) not null check (price >= 0),
  stock       integer not null check (stock >= 0),
  image_url   text,
  created_at  timestamptz not null default now()
);

-- orders and order_items stay EMPTY in this stage (Finals writes into them).
create table orders (
  id              bigint generated always as identity primary key,
  customer_name   text not null,
  customer_email  text not null,
  total           numeric(10,2) not null check (total >= 0),
  created_at      timestamptz not null default now()
);

create table order_items (
  id          bigint generated always as identity primary key,
  order_id    bigint not null references orders(id) on delete cascade,
  product_id  bigint not null references products(id),
  quantity    integer not null check (quantity > 0),
  unit_price  numeric(10,2) not null check (unit_price >= 0)
);

-- ---------- Security ----------

-- RLS on ALL three tables.
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- Only products is readable by the public (anon) role.
-- Both the policy AND the grant are required.
create policy "anyone may read products"
  on products for select
  to anon
  using (true);

grant select on products to anon;

-- orders / order_items: no policy, no grant -> anon reads fail with 42501 permission denied.