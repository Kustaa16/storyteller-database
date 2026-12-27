-- Run only against a fresh, disposable PostgreSQL instance as its superuser.
create role anon;
create role authenticated;
create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
grant usage on schema auth to authenticated;
insert into auth.users values ('11111111-1111-4111-8111-111111111111'), ('22222222-2222-4222-8222-222222222222');
\ir ../supabase/migrations/20261222000000_initial_campaign_schema.sql
\ir ../supabase/migrations/20261223000000_campaign_archive_and_account_settings.sql
insert into public.campaigns (id, owner_id, name, is_archived) values
 ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','11111111-1111-4111-8111-111111111111','Archived', true),
 ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','22222222-2222-4222-8222-222222222222','Other', false);
insert into public.campaign_assets (id, campaign_id, act_position, name, asset_type, encounter, description) values
 ('cccccccc-cccc-4ccc-8ccc-cccccccccccc','aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',1,'Map','Map','Battle','Details');
\ir ../supabase/migrations/20261223010000_shared_assets.sql
\ir ../supabase/migrations/20261227000000_asset_assignment_order.sql
do $$
begin
 if not exists (select from public.shared_assets where id='cccccccc-cccc-4ccc-8ccc-cccccccccccc' and description='Details' and owner_id='11111111-1111-4111-8111-111111111111') then raise exception 'asset not preserved'; end if;
 if not exists (select from public.asset_assignments where asset_id='cccccccc-cccc-4ccc-8ccc-cccccccccccc' and campaign_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' and act_position=1 and encounter='Battle') then raise exception 'assignment not preserved'; end if;
end $$;
set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
do $$
begin
 if (select count(*) from public.shared_assets) <> 1 then raise exception 'owner cannot read asset'; end if;
 if not exists (select from public.asset_assignments where asset_id='cccccccc-cccc-4ccc-8ccc-cccccccccccc' and sort_order is null) then raise exception 'migration changed existing assignment order'; end if;
 update public.asset_assignments set sort_order = 4 where asset_id='cccccccc-cccc-4ccc-8ccc-cccccccccccc';
 if not exists (select from public.asset_assignments where asset_id='cccccccc-cccc-4ccc-8ccc-cccccccccccc' and sort_order = 4) then raise exception 'owner cannot save assignment order'; end if;
 begin
   insert into public.asset_assignments (asset_id,campaign_id) values ('cccccccc-cccc-4ccc-8ccc-cccccccccccc','bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb');
   raise exception 'cross-owner assignment succeeded';
 exception when insufficient_privilege then null;
 end;
 begin
   update public.campaign_assets set name='lost';
   raise exception 'legacy write succeeded';
 exception when insufficient_privilege then null;
 end;
end $$;
insert into public.campaigns (id, owner_id, name) values
 ('dddddddd-dddd-4ddd-8ddd-dddddddddddd','11111111-1111-4111-8111-111111111111','Kept');
insert into public.campaign_acts (campaign_id, position, title) values
 ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',1,'Deleted act');
insert into public.asset_assignments (asset_id, campaign_id) values
 ('cccccccc-cccc-4ccc-8ccc-cccccccccccc','dddddddd-dddd-4ddd-8ddd-dddddddddddd');
delete from public.campaigns where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' and is_archived;
do $$
begin
 if exists (select from public.campaigns where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')
   or exists (select from public.campaign_acts where campaign_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')
   or exists (select from public.asset_assignments where campaign_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')
 then raise exception 'campaign or dependent rows remain'; end if;
 if not exists (select from public.shared_assets where id='cccccccc-cccc-4ccc-8ccc-cccccccccccc')
   or not exists (select from public.asset_assignments where asset_id='cccccccc-cccc-4ccc-8ccc-cccccccccccc' and campaign_id='dddddddd-dddd-4ddd-8ddd-dddddddddddd')
 then raise exception 'asset or remaining association was deleted'; end if;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.shared_assets) <> 0 or (select count(*) from public.asset_assignments) <> 0 then raise exception 'cross-owner data visible'; end if;
end $$;
