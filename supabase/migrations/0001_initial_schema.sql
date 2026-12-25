create extension if not exists pgcrypto;

create table public.body_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  height_cm numeric(5,2),
  chest_cm numeric(5,2),
  waist_cm numeric(5,2),
  hips_cm numeric(5,2),
  shoulder_cm numeric(5,2),
  inseam_cm numeric(5,2),
  fit_preference text not null default 'regular'
    check (fit_preference in ('slim','regular','relaxed','oversized')),
  updated_at timestamptz not null default now(),
  constraint positive_measurements check (
    (height_cm is null or height_cm between 50 and 250) and
    (chest_cm is null or chest_cm between 30 and 200) and
    (waist_cm is null or waist_cm between 30 and 200) and
    (hips_cm is null or hips_cm between 30 and 220) and
    (shoulder_cm is null or shoulder_cm between 20 and 90) and
    (inseam_cm is null or inseam_cm between 20 and 130)
  )
);

create table public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  website text,
  country_code char(2) not null default 'IN',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references public.brands(id),
  name text not null,
  category text not null,
  fit_type text,
  source_url text,
  data_status text not null default 'unverified'
    check (data_status in ('unverified','partially_verified','verified','stale')),
  created_at timestamptz not null default now()
);

create table public.product_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size_label text not null,
  measurement_type text not null
    check (measurement_type in ('body_range','garment')),
  chest_min_cm numeric(5,2), chest_max_cm numeric(5,2),
  waist_min_cm numeric(5,2), waist_max_cm numeric(5,2),
  hips_min_cm numeric(5,2), hips_max_cm numeric(5,2),
  shoulder_min_cm numeric(5,2), shoulder_max_cm numeric(5,2),
  garment_chest_cm numeric(5,2), garment_waist_cm numeric(5,2),
  garment_hips_cm numeric(5,2), garment_shoulder_cm numeric(5,2),
  source_url text,
  source_notes text,
  verified_at timestamptz,
  unique(product_id, size_label)
);

create table public.fit_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  selected_size text not null,
  fit_result text not null check (fit_result in ('too_small','perfect','too_large')),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.body_profiles enable row level security;
alter table public.fit_feedback enable row level security;
alter table public.brands enable row level security;
alter table public.products enable row level security;
alter table public.product_sizes enable row level security;

create policy "Users manage their own body profile"
on public.body_profiles for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage their own fit feedback"
on public.fit_feedback for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Published brands are readable"
on public.brands for select using (true);
create policy "Published products are readable"
on public.products for select using (true);
create policy "Product sizes are readable"
on public.product_sizes for select using (true);
