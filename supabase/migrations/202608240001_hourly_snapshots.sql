alter table public.snapshots
  add column if not exists captured_at timestamptz;

update public.snapshots
set captured_at = coalesce(captured_at, created_at, date::timestamptz)
where captured_at is null;

alter table public.snapshots
  alter column captured_at set default date_trunc('hour', now()),
  alter column captured_at set not null;

alter table public.snapshots
  drop constraint if exists snapshots_plugin_id_date_key;

create unique index if not exists snapshots_plugin_captured_at_idx
  on public.snapshots (plugin_id, captured_at);

create index if not exists snapshots_captured_at_idx
  on public.snapshots (captured_at desc);

select pg_catalog.set_config('search_path', 'public', false);
