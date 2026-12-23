begin;

-- Prevent older app versions from writing to the legacy table after the copy.
lock table public.campaign_assets in access exclusive mode;
revoke insert, update, delete on public.campaign_assets from authenticated;

create table public.shared_assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 120),
  asset_type text not null check (asset_type in (
    'Encounter', 'Note', 'Map', 'NPC', 'Treasure', 'Monster',
    'Equipment', 'Spell', 'Miniature', 'Audio', 'Video', 'Other'
  )),
  asset_group text not null default 'Main' check (length(btrim(asset_group)) between 1 and 80),
  description text not null default '',
  status text not null default 'Needs outline' check (status in (
    'Needs outline', 'Draft', 'Needs revision', 'Ready'
  )),
  audio_url text not null default '',
  video_url text not null default '',
  image_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.asset_assignments (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.shared_assets (id) on delete cascade,
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  act_position smallint check (act_position between 1 and 20),
  encounter text not null default '',
  created_at timestamptz not null default now()
);

create index asset_assignments_asset_idx on public.asset_assignments (asset_id);
create index asset_assignments_campaign_act_idx on public.asset_assignments (campaign_id, act_position);

insert into public.shared_assets (id, owner_id, name, asset_type, asset_group, description, status, audio_url, video_url, image_url, created_at, updated_at)
select a.id, c.owner_id, a.name, a.asset_type, a.asset_group, a.description, a.status, a.audio_url, a.video_url, a.image_url, a.created_at, a.updated_at
from public.campaign_assets a join public.campaigns c on c.id = a.campaign_id;

insert into public.asset_assignments (asset_id, campaign_id, act_position, encounter, created_at)
select id, campaign_id, act_position, encounter, created_at from public.campaign_assets;

alter table public.shared_assets enable row level security;
alter table public.asset_assignments enable row level security;
revoke all on public.shared_assets, public.asset_assignments from public, anon;
grant select, insert, update, delete on public.shared_assets, public.asset_assignments to authenticated;

create policy "Owners manage shared assets" on public.shared_assets for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

create policy "Owners manage asset assignments" on public.asset_assignments for all to authenticated
  using (
    exists (select 1 from public.shared_assets where id = asset_assignments.asset_id and owner_id = (select auth.uid()))
    and exists (select 1 from public.campaigns where id = asset_assignments.campaign_id and owner_id = (select auth.uid()))
  )
  with check (
    exists (select 1 from public.shared_assets where id = asset_assignments.asset_id and owner_id = (select auth.uid()))
    and exists (select 1 from public.campaigns where id = asset_assignments.campaign_id and owner_id = (select auth.uid()))
  );

create trigger shared_assets_set_updated_at before update on public.shared_assets
  for each row execute function public.set_updated_at();

commit;
