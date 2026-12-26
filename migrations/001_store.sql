create table products (
  id text primary key,
  title text not null,
  price_cents integer not null,
  active boolean not null default true,
  blank_supplier text not null,
  gsm_spec text not null,
  fabric text not null,
  fit text not null,
  care text not null,
  branding text not null
);

create table variants (
  id text primary key,
  product_id text not null references products(id),
  sku text not null unique,
  color_id text not null,
  color_name text not null,
  size text not null,
  price_cents integer not null,
  stock_qty integer not null default 0,
  active boolean not null default true,
  fulfillment_variant_id text,
  image text not null
);

create table orders (
  id text primary key,
  order_number text not null unique,
  stripe_session_id text unique,
  stripe_payment_intent text,
  customer_email text,
  customer_name text,
  customer_phone text,
  shipping_json jsonb,
  items_json jsonb not null,
  subtotal_cents integer not null,
  discount_cents integer not null default 0,
  shipping_cents integer not null default 0,
  total_cents integer not null,
  payment_status text not null,
  fulfillment_status text not null default 'pending',
  fulfillment_provider text,
  fulfillment_order_id text,
  fulfillment_error text,
  tracking_number text,
  tracking_url text,
  carrier text,
  stock_applied boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table store_settings (
  key text primary key,
  value text not null
);

create table order_counter (
  id integer primary key,
  next_number integer not null
);

create index orders_created_at_idx on orders (created_at desc);
create index orders_email_idx on orders (customer_email);
create index variants_product_idx on variants (product_id);

insert into order_counter (id, next_number) values (1, 1001);
insert into store_settings (key, value) values ('auto_confirm_fulfillment', 'false');

insert into products (id, title, price_cents, active, blank_supplier, gsm_spec, fabric, fit, care, branding) values ('hoodie', 'Boxy Heavyweight Hoodie', 7400, true, 'Printful', '14 oz · ~475 GSM', 'Garment-dyed heavyweight fleece', 'Drop-shoulder boxy cut, double-lined hood', 'Wash cold, inside out. Hang dry. Do not iron the mark.', 'Tonal minimalist chest wordmark');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-IVY-S', 'hoodie', 'EB-C01-HDY-IVY-S', 'ivy', 'Ivy Green', 'S', 7400, 24, true, null, '/products/hoodie-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-IVY-M', 'hoodie', 'EB-C01-HDY-IVY-M', 'ivy', 'Ivy Green', 'M', 7400, 24, true, null, '/products/hoodie-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-IVY-L', 'hoodie', 'EB-C01-HDY-IVY-L', 'ivy', 'Ivy Green', 'L', 7400, 24, true, null, '/products/hoodie-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-IVY-XL', 'hoodie', 'EB-C01-HDY-IVY-XL', 'ivy', 'Ivy Green', 'XL', 7400, 24, true, null, '/products/hoodie-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-IVY-XXL', 'hoodie', 'EB-C01-HDY-IVY-XXL', 'ivy', 'Ivy Green', 'XXL', 7400, 24, true, null, '/products/hoodie-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-BLK-S', 'hoodie', 'EB-C01-HDY-BLK-S', 'black', 'Vintage Black', 'S', 7400, 24, true, null, '/products/hoodie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-BLK-M', 'hoodie', 'EB-C01-HDY-BLK-M', 'black', 'Vintage Black', 'M', 7400, 24, true, null, '/products/hoodie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-BLK-L', 'hoodie', 'EB-C01-HDY-BLK-L', 'black', 'Vintage Black', 'L', 7400, 24, true, null, '/products/hoodie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-BLK-XL', 'hoodie', 'EB-C01-HDY-BLK-XL', 'black', 'Vintage Black', 'XL', 7400, 24, true, null, '/products/hoodie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-BLK-XXL', 'hoodie', 'EB-C01-HDY-BLK-XXL', 'black', 'Vintage Black', 'XXL', 7400, 24, true, null, '/products/hoodie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-CRM-S', 'hoodie', 'EB-C01-HDY-CRM-S', 'cream', 'Warm Cream', 'S', 7400, 24, true, null, '/products/hoodie-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-CRM-M', 'hoodie', 'EB-C01-HDY-CRM-M', 'cream', 'Warm Cream', 'M', 7400, 24, true, null, '/products/hoodie-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-CRM-L', 'hoodie', 'EB-C01-HDY-CRM-L', 'cream', 'Warm Cream', 'L', 7400, 24, true, null, '/products/hoodie-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-CRM-XL', 'hoodie', 'EB-C01-HDY-CRM-XL', 'cream', 'Warm Cream', 'XL', 7400, 24, true, null, '/products/hoodie-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-HDY-CRM-XXL', 'hoodie', 'EB-C01-HDY-CRM-XXL', 'cream', 'Warm Cream', 'XXL', 7400, 24, true, null, '/products/hoodie-cream.jpg');
insert into products (id, title, price_cents, active, blank_supplier, gsm_spec, fabric, fit, care, branding) values ('pants', 'Wide Relaxed Sweatpants', 6400, true, 'Printful', '14 oz · ~475 GSM', 'Heavyweight fleece with a clean open hem', 'Wide open-hem drape, sits long over the shoe', 'Wash cold, inside out. Hang dry.', 'Minimalist thigh mark');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-BLK-S', 'pants', 'EB-C01-SWP-BLK-S', 'black', 'Vintage Black', 'S', 6400, 24, true, null, '/products/pants-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-BLK-M', 'pants', 'EB-C01-SWP-BLK-M', 'black', 'Vintage Black', 'M', 6400, 24, true, null, '/products/pants-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-BLK-L', 'pants', 'EB-C01-SWP-BLK-L', 'black', 'Vintage Black', 'L', 6400, 24, true, null, '/products/pants-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-BLK-XL', 'pants', 'EB-C01-SWP-BLK-XL', 'black', 'Vintage Black', 'XL', 6400, 24, true, null, '/products/pants-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-BLK-XXL', 'pants', 'EB-C01-SWP-BLK-XXL', 'black', 'Vintage Black', 'XXL', 6400, 24, true, null, '/products/pants-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-CHR-S', 'pants', 'EB-C01-SWP-CHR-S', 'charcoal', 'Slate Charcoal', 'S', 6400, 24, true, null, '/products/pants-charcoal.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-CHR-M', 'pants', 'EB-C01-SWP-CHR-M', 'charcoal', 'Slate Charcoal', 'M', 6400, 24, true, null, '/products/pants-charcoal.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-CHR-L', 'pants', 'EB-C01-SWP-CHR-L', 'charcoal', 'Slate Charcoal', 'L', 6400, 24, true, null, '/products/pants-charcoal.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-CHR-XL', 'pants', 'EB-C01-SWP-CHR-XL', 'charcoal', 'Slate Charcoal', 'XL', 6400, 24, true, null, '/products/pants-charcoal.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-CHR-XXL', 'pants', 'EB-C01-SWP-CHR-XXL', 'charcoal', 'Slate Charcoal', 'XXL', 6400, 24, true, null, '/products/pants-charcoal.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-IVY-S', 'pants', 'EB-C01-SWP-IVY-S', 'ivy', 'Ivy Green', 'S', 6400, 24, true, null, '/products/pants-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-IVY-M', 'pants', 'EB-C01-SWP-IVY-M', 'ivy', 'Ivy Green', 'M', 6400, 24, true, null, '/products/pants-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-IVY-L', 'pants', 'EB-C01-SWP-IVY-L', 'ivy', 'Ivy Green', 'L', 6400, 24, true, null, '/products/pants-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-IVY-XL', 'pants', 'EB-C01-SWP-IVY-XL', 'ivy', 'Ivy Green', 'XL', 6400, 24, true, null, '/products/pants-ivy.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-SWP-IVY-XXL', 'pants', 'EB-C01-SWP-IVY-XXL', 'ivy', 'Ivy Green', 'XXL', 6400, 24, true, null, '/products/pants-ivy.jpg');
insert into products (id, title, price_cents, active, blank_supplier, gsm_spec, fabric, fit, care, branding) values ('sweater', 'Forest Green Knit Sweater', 7200, true, 'Printful', 'Textured cotton-blend knit', 'Cotton-blend knit with a dry hand', 'Relaxed crewneck, easy through the body', 'Hand wash cold or dry clean. Dry flat.', 'Subtle cream Exact Bite chest knit');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-FGR-S', 'sweater', 'EB-C01-KNT-FGR-S', 'forest', 'Forest Green', 'S', 7200, 24, true, null, '/products/sweater-forest.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-FGR-M', 'sweater', 'EB-C01-KNT-FGR-M', 'forest', 'Forest Green', 'M', 7200, 24, true, null, '/products/sweater-forest.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-FGR-L', 'sweater', 'EB-C01-KNT-FGR-L', 'forest', 'Forest Green', 'L', 7200, 24, true, null, '/products/sweater-forest.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-FGR-XL', 'sweater', 'EB-C01-KNT-FGR-XL', 'forest', 'Forest Green', 'XL', 7200, 24, true, null, '/products/sweater-forest.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-FGR-XXL', 'sweater', 'EB-C01-KNT-FGR-XXL', 'forest', 'Forest Green', 'XXL', 7200, 24, true, null, '/products/sweater-forest.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-CRM-S', 'sweater', 'EB-C01-KNT-CRM-S', 'cream', 'Warm Cream', 'S', 7200, 24, true, null, '/products/sweater-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-CRM-M', 'sweater', 'EB-C01-KNT-CRM-M', 'cream', 'Warm Cream', 'M', 7200, 24, true, null, '/products/sweater-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-CRM-L', 'sweater', 'EB-C01-KNT-CRM-L', 'cream', 'Warm Cream', 'L', 7200, 24, true, null, '/products/sweater-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-CRM-XL', 'sweater', 'EB-C01-KNT-CRM-XL', 'cream', 'Warm Cream', 'XL', 7200, 24, true, null, '/products/sweater-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-KNT-CRM-XXL', 'sweater', 'EB-C01-KNT-CRM-XXL', 'cream', 'Warm Cream', 'XXL', 7200, 24, true, null, '/products/sweater-cream.jpg');
insert into products (id, title, price_cents, active, blank_supplier, gsm_spec, fabric, fit, care, branding) values ('beanie', 'Heavyweight Waffle Beanie', 2600, true, 'Printful', 'Chunky waffle knit', 'Heavy waffle knit with a folded cuff', 'Relaxed fisherman body, never a tight skull cap', 'Hand wash cold. Reshape and dry flat.', 'Tonal woven cuff mark');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-BNE-BLK-OS', 'beanie', 'EB-C01-BNE-BLK-OS', 'black', 'Vintage Black', 'OS', 2600, 24, true, null, '/products/beanie-black.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-BNE-CRM-OS', 'beanie', 'EB-C01-BNE-CRM-OS', 'cream', 'Warm Cream', 'OS', 2600, 24, true, null, '/products/beanie-cream.jpg');
insert into variants (id, product_id, sku, color_id, color_name, size, price_cents, stock_qty, active, fulfillment_variant_id, image) values ('EB-C01-BNE-FGR-OS', 'beanie', 'EB-C01-BNE-FGR-OS', 'forest', 'Forest Green', 'OS', 2600, 24, true, null, '/products/beanie-forest.jpg');
