# ---------------------------------------------------------------------------
# TRUSTTRIP — optional Supabase live-mode schema
#
# The demo runs without these tables. Apply this file only when you want to
# prototype the live repository in src/lib/supabase/repository.ts.
#
#   supabase db push        (with the Supabase CLI linked to a project)
#   or paste into the SQL editor.
#
# All seed data is illustrative. Do not treat these tables as a production
# moderation or identity system without adding review, audit, and appeal flows.
# ---------------------------------------------------------------------------

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------
create table if not exists public.destinations (
  id text primary key,
  name text not null,
  local_name text,
  area text not null,
  zone text not null,
  latitude double precision,
  longitude double precision,
  summary text,
  description text[],
  hero_image_url text,
  price_from integer,
  price_unit text default 'night' check (price_unit in ('night', 'person')),
  evidence_updated_at date,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  destination_id text not null references public.destinations(id) on delete cascade,
  facility_key text not null,
  label text not null,
  advertised_claim text,
  status text not null default 'unknown'
    check (status in ('confirmed', 'contradicted', 'outdated', 'unknown', 'conflicted')),
  visitor_note text,
  last_checked_at date,
  unique (destination_id, facility_key)
);

create table if not exists public.evidence_items (
  id uuid primary key default gen_random_uuid(),
  destination_id text not null references public.destinations(id) on delete cascade,
  facility_key text not null,
  status text not null
    check (status in ('confirmed', 'contradicted', 'outdated', 'unknown', 'conflicted')),
  source_kind text not null
    check (source_kind in ('visitor', 'venue', 'inspection', 'official', 'partner')),
  source_label text not null,
  source_detail text,
  observed_on date not null,
  note text not null,
  photo_url text,
  confidence text not null default 'medium'
    check (confidence in ('high', 'medium', 'low')),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Visitor reports
-- ---------------------------------------------------------------------------
create table if not exists public.visit_reports (
  id uuid primary key default gen_random_uuid(),
  destination_id text not null references public.destinations(id) on delete restrict,
  author_name text not null check (char_length(author_name) between 2 and 60),
  visited_at date not null,
  trip_type text not null,
  rating smallint not null check (rating between 1 and 5),
  notes text not null check (char_length(notes) between 20 and 1200),
  photo_paths text[] not null default '{}',
  status text not null default 'pending_review'
    check (status in ('pending_review', 'published', 'rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.report_facility_updates (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.visit_reports(id) on delete cascade,
  facility_id text not null,
  observed_status text not null
    check (observed_status in ('confirmed', 'contradicted', 'unknown')),
  note text check (char_length(note) <= 240),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Venue desk
-- ---------------------------------------------------------------------------
create table if not exists public.venue_profiles (
  destination_id text primary key references public.destinations(id) on delete cascade,
  operator_name text,
  description text,
  price_from integer,
  check_in time,
  check_out time,
  contact_phone text,
  contact_email text,
  contact_telegram text,
  contact_website text,
  claims_updated_at date,
  updated_at timestamptz not null default now()
);

create table if not exists public.venue_claim_notes (
  id uuid primary key default gen_random_uuid(),
  destination_id text not null references public.destinations(id) on delete cascade,
  facility_key text not null,
  venue_status text not null
    check (venue_status in ('provided', 'seasonal', 'removed')),
  note text check (char_length(note) <= 240),
  updated_at timestamptz not null default now(),
  unique (destination_id, facility_key)
);

create table if not exists public.venue_responses (
  id uuid primary key default gen_random_uuid(),
  destination_id text not null references public.destinations(id) on delete cascade,
  evidence_id uuid not null references public.evidence_items(id) on delete cascade,
  reply text not null check (reply in ('acknowledged', 'disputed')),
  note text check (char_length(note) <= 240),
  status text not null default 'pending_review'
    check (status in ('pending_review', 'published', 'rejected')),
  created_at timestamptz not null default now(),
  unique (evidence_id)
);

-- ---------------------------------------------------------------------------
-- Row-level security
--
-- Demo-friendly policies: the public can read published catalogue data and
-- submit a report. There is no public write access to evidence or venue
-- responses; those need a server-side service role and a review workflow.
-- ---------------------------------------------------------------------------
alter table public.destinations enable row level security;
alter table public.facilities enable row level security;
alter table public.evidence_items enable row level security;
alter table public.visit_reports enable row level security;
alter table public.report_facility_updates enable row level security;
alter table public.venue_profiles enable row level security;
alter table public.venue_claim_notes enable row level security;
alter table public.venue_responses enable row level security;

drop policy if exists "public reads published destinations" on public.destinations;
create policy "public reads published destinations"
  on public.destinations for select
  using (is_published = true);

drop policy if exists "public reads facilities" on public.facilities;
create policy "public reads facilities"
  on public.facilities for select
  using (
    exists (
      select 1 from public.destinations d
      where d.id = facilities.destination_id and d.is_published = true
    )
  );

drop policy if exists "public reads published evidence" on public.evidence_items;
create policy "public reads published evidence"
  on public.evidence_items for select
  using (
    published = true
    and exists (
      select 1 from public.destinations d
      where d.id = evidence_items.destination_id and d.is_published = true
    )
  );

drop policy if exists "public reads venue profiles" on public.venue_profiles;
create policy "public reads venue profiles"
  on public.venue_profiles for select
  using (true);

drop policy if exists "public reads claim notes" on public.venue_claim_notes;
create policy "public reads claim notes"
  on public.venue_claim_notes for select
  using (true);

drop policy if exists "public reads published venue responses" on public.venue_responses;
create policy "public reads published venue responses"
  on public.venue_responses for select
  using (status = 'published');

drop policy if exists "anyone can submit a report" on public.visit_reports;
create policy "anyone can submit a report"
  on public.visit_reports for insert
  with check (status = 'pending_review');

drop policy if exists "anyone can submit report facility updates" on public.report_facility_updates;
create policy "anyone can submit report facility updates"
  on public.report_facility_updates for insert
  with check (
    exists (
      select 1 from public.visit_reports r
      where r.id = report_facility_updates.report_id
        and r.status = 'pending_review'
    )
  );

-- No insert/update/delete policy is created for venue profiles, claim notes,
-- or venue responses. Use the service role from a trusted server action after
-- authentication and review. Never ship a service-role key to the browser.

-- ---------------------------------------------------------------------------
-- Optional storage bucket for visitor photos.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('visit-photos', 'visit-photos', false)
on conflict (id) do nothing;
