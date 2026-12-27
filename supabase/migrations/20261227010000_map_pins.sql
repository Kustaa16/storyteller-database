begin;

create table public.map_pins (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  map_asset_id uuid not null references public.shared_assets (id) on delete cascade,
  target_asset_id uuid not null references public.shared_assets (id) on delete cascade,
  x numeric not null check (x between 0 and 1),
  y numeric not null check (y between 0 and 1),
  created_at timestamptz not null default now()
);

create index map_pins_campaign_map_idx on public.map_pins (campaign_id, map_asset_id);
create index map_pins_target_idx on public.map_pins (target_asset_id);
alter table public.map_pins enable row level security;
revoke all on public.map_pins from public, anon;
grant select, insert, update, delete on public.map_pins to authenticated;

create policy "Owners manage map pins" on public.map_pins for all to authenticated
  using (
    exists (select 1 from public.campaigns where id = map_pins.campaign_id and owner_id = (select auth.uid()))
    and exists (select 1 from public.shared_assets where id = map_pins.map_asset_id and owner_id = (select auth.uid()))
    and exists (select 1 from public.shared_assets where id = map_pins.target_asset_id and owner_id = (select auth.uid()))
  )
  with check (
    exists (select 1 from public.campaigns where id = map_pins.campaign_id and owner_id = (select auth.uid()))
    and exists (select 1 from public.shared_assets where id = map_pins.map_asset_id and owner_id = (select auth.uid()) and asset_type = 'Map')
    and exists (select 1 from public.shared_assets where id = map_pins.target_asset_id and owner_id = (select auth.uid()))
  );

commit;
