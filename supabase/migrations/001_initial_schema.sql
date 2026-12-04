-- ÉLEVÉ Salon & Academy — Initial PostgreSQL / Supabase Schema
-- Run via Supabase CLI (`supabase db push`) or SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Singleton Business Settings
create table if not exists public.business_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'ÉLEVÉ',
  tagline text not null default 'A Little Luxury. A Lot of Beauty.',
  location_short text not null default 'Bhuj, Gujarat',
  location_full text not null default 'Bhuj, Gujarat, India',
  phone_display text not null default '+91 84908 18143',
  phone_e164 text not null default '+918490818143',
  phone_verified boolean not null default false,
  whatsapp_e164 text,
  street_address text,
  opening_hours text,
  google_maps_url text,
  google_review_url text,
  instagram_url text,
  founder_name text,
  founder_bio text,
  brand_philosophy text,
  updated_at timestamptz not null default now()
);

-- 2. Services (Hair, Skin, Makeup, Nails, Bridal)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('hair', 'skin', 'makeup', 'nails', 'bridal')),
  subcategory text not null,
  name text not null,
  description text,
  price_display text,
  duration_display text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Portfolio Items (Genuine Salon Work Only)
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('hair', 'skin', 'makeup', 'bridal', 'nails', 'academy')),
  title text not null,
  caption text,
  image_url text not null,
  original_master_path text,
  before_image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Academy Courses
create table if not exists public.academy_courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  duration text,
  fee_display text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Offers & Seasonal Privileges
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text,
  valid_from date,
  valid_until date,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Genuine Client Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  service_category text,
  quote text not null,
  rating integer check (rating between 1 and 5),
  source text not null default 'Salon Client',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 7. Privacy-Conscious Analytics Events (No PII)
create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in (
    'tel_click',
    'whatsapp_click',
    'directions_click',
    'service_view',
    'bridal_enquiry',
    'academy_enquiry',
    'portfolio_view'
  )),
  page_path text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.business_settings enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.academy_courses enable row level security;
alter table public.offers enable row level security;
alter table public.testimonials enable row level security;
alter table public.analytics_events enable row level security;

-- Public Read Policies (Published content only)
create policy "Public read business_settings" on public.business_settings
  for select using (true);

create policy "Public read published services" on public.services
  for select using (is_published = true);

create policy "Public read published portfolio_items" on public.portfolio_items
  for select using (is_published = true);

create policy "Public read published academy_courses" on public.academy_courses
  for select using (is_published = true);

create policy "Public read published offers" on public.offers
  for select using (is_published = true);

create policy "Public read published testimonials" on public.testimonials
  for select using (is_published = true);

-- Public insert for privacy-safe analytics events
create policy "Public insert analytics_events" on public.analytics_events
  for insert with check (true);

-- Authenticated Admin Full Access Policies
create policy "Admin manage business_settings" on public.business_settings
  for all to authenticated using (true) with check (true);

create policy "Admin manage services" on public.services
  for all to authenticated using (true) with check (true);

create policy "Admin manage portfolio_items" on public.portfolio_items
  for all to authenticated using (true) with check (true);

create policy "Admin manage academy_courses" on public.academy_courses
  for all to authenticated using (true) with check (true);

create policy "Admin manage offers" on public.offers
  for all to authenticated using (true) with check (true);

create policy "Admin manage testimonials" on public.testimonials
  for all to authenticated using (true) with check (true);

create policy "Admin read analytics_events" on public.analytics_events
  for select to authenticated using (true);

-- Storage Bucket for Owner Uploads
insert into storage.buckets (id, name, public)
values ('eleve-media', 'eleve-media', true)
on conflict (id) do nothing;

create policy "Public read eleve-media" on storage.objects
  for select using (bucket_id = 'eleve-media');

create policy "Authenticated upload eleve-media" on storage.objects
  for insert to authenticated with check (bucket_id = 'eleve-media');

create policy "Authenticated update eleve-media" on storage.objects
  for update to authenticated using (bucket_id = 'eleve-media');

create policy "Authenticated delete eleve-media" on storage.objects
  for delete to authenticated using (bucket_id = 'eleve-media');

-- Seed initial singleton row
insert into public.business_settings (id) values (1) on conflict (id) do nothing;
