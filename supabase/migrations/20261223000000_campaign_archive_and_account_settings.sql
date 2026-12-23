begin;

alter table public.campaigns
  add column is_archived boolean not null default false;

create table public.account_settings (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  about_text text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.account_settings enable row level security;
revoke all on public.account_settings from public, anon;
grant select, insert, update, delete on public.account_settings to authenticated;

create policy "Users can read their settings"
  on public.account_settings for select to authenticated
  using ((select auth.uid()) = id);
create policy "Users can create their settings"
  on public.account_settings for insert to authenticated
  with check ((select auth.uid()) = id);
create policy "Users can update their settings"
  on public.account_settings for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
create policy "Users can delete their settings"
  on public.account_settings for delete to authenticated
  using ((select auth.uid()) = id);

create trigger account_settings_set_updated_at
  before update on public.account_settings
  for each row execute function public.set_updated_at();

commit;
