begin;

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 120),
  summary text not null default '',
  act_count smallint not null default 1 check (act_count between 1 and 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.campaign_acts (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  position smallint not null check (position between 1 and 20),
  title text not null check (length(btrim(title)) between 1 and 120),
  summary text not null default '',
  thread text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (campaign_id, position)
);

create table public.campaign_assets (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  act_position smallint check (act_position between 1 and 20),
  name text not null check (length(btrim(name)) between 1 and 120),
  asset_type text not null check (asset_type in (
    'Encounter', 'Note', 'Map', 'NPC', 'Treasure', 'Monster',
    'Equipment', 'Spell', 'Miniature', 'Audio', 'Video', 'Other'
  )),
  asset_group text not null default 'Main' check (length(btrim(asset_group)) between 1 and 80),
  encounter text not null default '',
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

create index campaign_acts_campaign_position_idx
  on public.campaign_acts (campaign_id, position);

create index campaign_assets_campaign_act_idx
  on public.campaign_assets (campaign_id, act_position);

create index campaign_assets_campaign_type_idx
  on public.campaign_assets (campaign_id, asset_type);

alter table public.campaigns enable row level security;
alter table public.campaign_acts enable row level security;
alter table public.campaign_assets enable row level security;

revoke all on public.campaigns, public.campaign_acts, public.campaign_assets from public, anon;
grant select, insert, update, delete
  on public.campaigns, public.campaign_acts, public.campaign_assets
  to authenticated;

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

create trigger campaigns_set_updated_at
  before update on public.campaigns
  for each row execute function public.set_updated_at();

create trigger campaign_acts_set_updated_at
  before update on public.campaign_acts
  for each row execute function public.set_updated_at();

create trigger campaign_assets_set_updated_at
  before update on public.campaign_assets
  for each row execute function public.set_updated_at();

create policy "Owners can read their campaigns"
  on public.campaigns for select to authenticated
  using ((select auth.uid()) = owner_id);

create policy "Owners can create their campaigns"
  on public.campaigns for insert to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "Owners can update their campaigns"
  on public.campaigns for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "Owners can delete their campaigns"
  on public.campaigns for delete to authenticated
  using ((select auth.uid()) = owner_id);

create policy "Owners can read their campaign acts"
  on public.campaign_acts for select to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_acts.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can create their campaign acts"
  on public.campaign_acts for insert to authenticated
  with check (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_acts.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can update their campaign acts"
  on public.campaign_acts for update to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_acts.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_acts.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can delete their campaign acts"
  on public.campaign_acts for delete to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_acts.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can read their campaign assets"
  on public.campaign_assets for select to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_assets.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can create their campaign assets"
  on public.campaign_assets for insert to authenticated
  with check (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_assets.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can update their campaign assets"
  on public.campaign_assets for update to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_assets.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_assets.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

create policy "Owners can delete their campaign assets"
  on public.campaign_assets for delete to authenticated
  using (
    exists (
      select 1
      from public.campaigns
      where campaigns.id = campaign_assets.campaign_id
        and campaigns.owner_id = (select auth.uid())
    )
  );

commit;
