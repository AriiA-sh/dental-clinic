-- Bright Smile Dental Clinic — Supabase schema
-- Run this in the Supabase SQL editor of a fresh project.
-- The public website works without any of this thanks to the built-in demo
-- content in src/data; connecting Supabase enables live content and the admin panel.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_description text not null,
  full_description text not null,
  benefits text[] not null default '{}'::text[],
  steps jsonb not null default '[]'::jsonb,
  duration text not null default '',
  faqs jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.dentists (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  specialty text not null,
  bio text not null,
  credentials text[] not null default '{}'::text[],
  experience_years integer not null default 0,
  photo_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text[] not null default '{}'::text[],
  category text not null,
  read_time integer not null default 4,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  service_slug text not null,
  before_image_url text,
  after_image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  treatment_type text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service_slug text not null,
  preferred_time text,
  status text not null default 'pending'
    check (status in ('pending', 'contacted', 'confirmed')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.services enable row level security;
alter table public.dentists enable row level security;
alter table public.blog_posts enable row level security;
alter table public.gallery_items enable row level security;
alter table public.reviews enable row level security;
alter table public.faqs enable row level security;
alter table public.bookings enable row level security;

-- Public read access for published content
create policy "Public can read services"
  on public.services for select using (true);

create policy "Public can read dentists"
  on public.dentists for select using (true);

create policy "Public can read blog posts"
  on public.blog_posts for select using (true);

create policy "Public can read gallery items"
  on public.gallery_items for select using (true);

create policy "Public can read faqs"
  on public.faqs for select using (true);

-- Visitors only see approved reviews and can submit new unapproved reviews
create policy "Public can read approved reviews"
  on public.reviews for select using (is_approved = true);

create policy "Public can submit reviews"
  on public.reviews for insert to anon, authenticated
  with check (is_approved = false);

-- Visitors can request an appointment but cannot read other requests
create policy "Public can create bookings"
  on public.bookings for insert to anon, authenticated
  with check (status = 'pending');

-- Signed-in staff (restricted by ADMIN_EMAILS in the app) manage everything
create policy "Admins manage services"
  on public.services for all to authenticated using (true) with check (true);
create policy "Admins manage dentists"
  on public.dentists for all to authenticated using (true) with check (true);
create policy "Admins manage blog posts"
  on public.blog_posts for all to authenticated using (true) with check (true);
create policy "Admins manage gallery items"
  on public.gallery_items for all to authenticated using (true) with check (true);
create policy "Admins manage faqs"
  on public.faqs for all to authenticated using (true) with check (true);
create policy "Admins manage reviews"
  on public.reviews for all to authenticated using (true) with check (true);
create policy "Admins manage bookings"
  on public.bookings for all to authenticated using (true) with check (true);

-- ---------------------------------------------------------------------------
-- Realtime (live booking notifications in the admin header)
-- ---------------------------------------------------------------------------

alter publication supabase_realtime add table public.bookings;

-- ---------------------------------------------------------------------------
-- Storage buckets used by the admin image uploader
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values
  ('gallery-photos', 'gallery-photos', true),
  ('dentist-photos', 'dentist-photos', true)
on conflict (id) do nothing;

create policy "Public can view clinic images"
  on storage.objects for select
  using (bucket_id in ('gallery-photos', 'dentist-photos'));

create policy "Admins can upload clinic images"
  on storage.objects for insert to authenticated
  with check (bucket_id in ('gallery-photos', 'dentist-photos'));

create policy "Admins can update clinic images"
  on storage.objects for update to authenticated
  using (bucket_id in ('gallery-photos', 'dentist-photos'));

create policy "Admins can delete clinic images"
  on storage.objects for delete to authenticated
  using (bucket_id in ('gallery-photos', 'dentist-photos'));
