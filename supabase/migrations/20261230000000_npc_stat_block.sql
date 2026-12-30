alter table public.shared_assets
  add column stats jsonb not null default '{}'::jsonb check (jsonb_typeof(stats) = 'object');
