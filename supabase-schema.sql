create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business text,
  email text not null,
  phone text,
  service text not null,
  budget text,
  details text not null,
  status text not null default 'New',
  internal_notes text,
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

alter table public.projects enable row level security;
