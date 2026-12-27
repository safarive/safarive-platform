-- Tables are prefixed platform_ to avoid clashing with anything safarive-web created.
create table public.platform_profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default ''
);
create table public.platform_plans (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, start_date date,
  budget numeric not null default 0 check (budget >= 0),
  days jsonb not null default '[[]]', expenses jsonb not null default '[]',
  created_at timestamptz not null default now()
);
create table public.platform_saved (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  item text not null, primary key (user_id, item)
);
create table public.platform_group_trips (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  operator_name text not null, title text not null, destination text not null,
  start_date date not null, days int not null check (days > 0),
  price int not null check (price > 0), details text not null
);
alter table public.platform_profiles enable row level security;
alter table public.platform_plans enable row level security;
alter table public.platform_saved enable row level security;
alter table public.platform_group_trips enable row level security;

create policy own_profile on public.platform_profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy own_plans on public.platform_plans for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_saved on public.platform_saved for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy read_trips on public.platform_group_trips for select using (true);
create policy own_trips on public.platform_group_trips for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

grant select, insert, update, delete on public.platform_profiles, public.platform_plans, public.platform_saved, public.platform_group_trips to authenticated;
grant select on public.platform_group_trips to anon;
