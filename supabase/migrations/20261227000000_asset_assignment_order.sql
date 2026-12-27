begin;

alter table public.asset_assignments
  add column sort_order integer;

commit;
