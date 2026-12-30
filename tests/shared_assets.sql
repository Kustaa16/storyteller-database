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
\ir ../supabase/migrations/20261227010000_map_pins.sql
\ir ../supabase/migrations/20261230000000_npc_stat_block.sql
insert into public.shared_assets (id, owner_id, name, asset_type) values
 ('99999999-9999-4999-8999-999999999991','22222222-2222-4222-8222-222222222222','Other map','Map'),
 ('99999999-9999-4999-8999-999999999992','22222222-2222-4222-8222-222222222222','Other asset','Note');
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
insert into public.shared_assets (id, owner_id, name, asset_type) values
 ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee','11111111-1111-4111-8111-111111111111','Scene','Encounter');
insert into public.map_pins (id, campaign_id, map_asset_id, target_asset_id, x, y) values
 ('ffffffff-ffff-4fff-8fff-fffffffffff1','aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','cccccccc-cccc-4ccc-8ccc-cccccccccccc','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',0.25,0.75),
 ('ffffffff-ffff-4fff-8fff-fffffffffff2','dddddddd-dddd-4ddd-8ddd-dddddddddddd','cccccccc-cccc-4ccc-8ccc-cccccccccccc','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',0.5,0.5);
do $$
begin
 begin
   insert into public.map_pins (campaign_id, map_asset_id, target_asset_id, x, y)
   values ('dddddddd-dddd-4ddd-8ddd-dddddddddddd','99999999-9999-4999-8999-999999999991','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',0.5,0.5);
   raise exception 'cross-owner map pin succeeded';
 exception when insufficient_privilege then null;
 end;
 begin
   insert into public.map_pins (campaign_id, map_asset_id, target_asset_id, x, y)
   values ('dddddddd-dddd-4ddd-8ddd-dddddddddddd','cccccccc-cccc-4ccc-8ccc-cccccccccccc','99999999-9999-4999-8999-999999999992',0.5,0.5);
   raise exception 'cross-owner target pin succeeded';
 exception when insufficient_privilege then null;
 end;
 begin
   insert into public.map_pins (campaign_id, map_asset_id, target_asset_id, x, y)
   values ('dddddddd-dddd-4ddd-8ddd-dddddddddddd','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee','cccccccc-cccc-4ccc-8ccc-cccccccccccc',0.5,0.5);
   raise exception 'non-map pin succeeded';
 exception when insufficient_privilege then null;
 end;
 begin
   insert into public.map_pins (campaign_id, map_asset_id, target_asset_id, x, y)
   values ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','cccccccc-cccc-4ccc-8ccc-cccccccccccc','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',0.5,0.5);
   raise exception 'cross-owner campaign pin succeeded';
 exception when insufficient_privilege then null;
 end;
 begin
   insert into public.map_pins (campaign_id, map_asset_id, target_asset_id, x, y)
   values ('dddddddd-dddd-4ddd-8ddd-dddddddddddd','cccccccc-cccc-4ccc-8ccc-cccccccccccc','eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',1.1,0.5);
   raise exception 'invalid pin coordinates accepted';
 exception when check_violation then null;
 end;
end $$;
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
 if exists (select from public.map_pins where id='ffffffff-ffff-4fff-8fff-fffffffffff1')
   or not exists (select from public.map_pins where id='ffffffff-ffff-4fff-8fff-fffffffffff2')
 then raise exception 'campaign pin cascade incorrect'; end if;
end $$;
delete from public.shared_assets where id='eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee';
do $$
begin
 if exists (select from public.map_pins where id='ffffffff-ffff-4fff-8fff-fffffffffff2')
   or not exists (select from public.shared_assets where id='cccccccc-cccc-4ccc-8ccc-cccccccccccc')
 then raise exception 'target deletion did not remove only its pins'; end if;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.shared_assets) <> 2 or (select count(*) from public.asset_assignments) <> 0 or (select count(*) from public.map_pins) <> 0 then raise exception 'cross-owner data visible'; end if;
end $$;
