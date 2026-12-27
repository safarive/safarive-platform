-- Additive: no tables or rows are dropped. Requires 202612280001.
create table public.platform_roles (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null check (role = 'admin')
);
alter table public.platform_roles enable row level security;
revoke all on public.platform_roles from anon, authenticated;
grant select on public.platform_roles to authenticated;
-- No write policies: roles can only be assigned from the SQL editor or a server.
create policy own_role on public.platform_roles for select to authenticated using (user_id = auth.uid());

create function public.platform_is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.platform_roles where user_id = auth.uid() and role = 'admin')
$$;

create function public.platform_admin_users()
returns table (id uuid, email text, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select u.id, u.email::text, u.created_at from auth.users u
  where public.platform_is_admin() order by u.created_at desc
$$;

revoke execute on function public.platform_is_admin(), public.platform_admin_users() from public, anon;
grant execute on function public.platform_is_admin(), public.platform_admin_users() to authenticated;

create policy admin_delete_trips on public.platform_group_trips for delete to authenticated using (public.platform_is_admin());

-- The platform is now private: group trips need a signed-in user.
drop policy read_trips on public.platform_group_trips;
create policy read_trips on public.platform_group_trips for select to authenticated using (true);
revoke select on public.platform_group_trips from anon;
