create extension if not exists pgcrypto;

create type public.compatibility_status as enum ('passed', 'failed', 'unknown', 'previous');
create type public.plugin_status as enum ('pending', 'published', 'rejected');
create type public.submission_status as enum ('pending', 'approved', 'rejected');

create table public.repositories (
  id uuid primary key default gen_random_uuid(),
  github_id bigint not null unique,
  owner text not null,
  name text not null,
  full_name text not null unique,
  description text,
  url text not null,
  stars integer not null default 0 check (stars >= 0),
  forks integer not null default 0 check (forks >= 0),
  open_issues integer not null default 0 check (open_issues >= 0),
  language text,
  license text,
  topics text[] not null default '{}',
  default_branch text not null default 'main',
  readme_sha text,
  created_at timestamptz not null,
  updated_at timestamptz not null,
  pushed_at timestamptz not null,
  last_synced_at timestamptz not null default now()
);

create table public.plugins (
  id uuid primary key default gen_random_uuid(),
  repository_id uuid not null unique references public.repositories(id) on delete cascade,
  name text not null,
  slug text not null unique,
  description text,
  category text not null default 'Other',
  plugin_created_at timestamptz,
  plugin_detected_at timestamptz not null default now(),
  install_command text,
  compatibility_status public.compatibility_status not null default 'unknown',
  harness_version text,
  last_verified_at timestamptz,
  harness_score smallint not null default 0 check (harness_score between 0 and 100),
  momentum_score smallint not null default 0 check (momentum_score between 0 and 100),
  growth_7d numeric(10,2) not null default 0,
  growth_30d numeric(10,2) not null default 0,
  documentation_score smallint not null default 0 check (documentation_score between 0 and 100),
  community_score smallint not null default 0 check (community_score between 0 and 100),
  completeness_score smallint not null default 0 check (completeness_score between 0 and 100),
  security_score smallint not null default 0 check (security_score between 0 and 100),
  score_inputs jsonb not null default '{}',
  status public.plugin_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.snapshots (
  id bigint generated always as identity primary key,
  plugin_id uuid not null references public.plugins(id) on delete cascade,
  date date not null default current_date,
  stars integer not null,
  forks integer not null,
  issues integer not null,
  harness_score smallint not null,
  momentum_score smallint not null,
  created_at timestamptz not null default now(),
  unique (plugin_id, date)
);

create table public.compatibility_checks (
  id bigint generated always as identity primary key,
  plugin_id uuid not null references public.plugins(id) on delete cascade,
  harness_version text not null,
  status public.compatibility_status not null,
  tested_at timestamptz not null default now(),
  error_message text
);

create table public.ai_summaries (
  id bigint generated always as identity primary key,
  plugin_id uuid not null references public.plugins(id) on delete cascade,
  summary text not null,
  features jsonb not null default '[]',
  pros jsonb not null default '[]',
  cons jsonb not null default '[]',
  target_users text not null,
  model text not null,
  readme_sha text,
  generated_at timestamptz not null default now(),
  unique (plugin_id)
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  repository_url text not null,
  github_id bigint,
  full_name text,
  status public.submission_status not null default 'pending',
  notes text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index plugins_status_score_idx on public.plugins (status, harness_score desc);
create index plugins_category_idx on public.plugins (category);
create index snapshots_plugin_date_idx on public.snapshots (plugin_id, date desc);
create index compatibility_plugin_date_idx on public.compatibility_checks (plugin_id, tested_at desc);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger plugins_set_updated_at before update on public.plugins for each row execute function public.set_updated_at();

alter table public.repositories enable row level security;
alter table public.plugins enable row level security;
alter table public.snapshots enable row level security;
alter table public.compatibility_checks enable row level security;
alter table public.ai_summaries enable row level security;
alter table public.submissions enable row level security;

create policy "public repositories are readable" on public.repositories for select using (exists (select 1 from public.plugins where plugins.repository_id = repositories.id and plugins.status = 'published'));
create policy "published plugins are readable" on public.plugins for select using (status = 'published');
create policy "published snapshots are readable" on public.snapshots for select using (exists (select 1 from public.plugins where plugins.id = snapshots.plugin_id and plugins.status = 'published'));
create policy "published checks are readable" on public.compatibility_checks for select using (exists (select 1 from public.plugins where plugins.id = compatibility_checks.plugin_id and plugins.status = 'published'));
create policy "published summaries are readable" on public.ai_summaries for select using (exists (select 1 from public.plugins where plugins.id = ai_summaries.plugin_id and plugins.status = 'published'));
