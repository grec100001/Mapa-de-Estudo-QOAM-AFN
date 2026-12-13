-- Execute uma vez no SQL Editor de um projeto Supabase.
begin;
create table public.estudos_afn (
  owner uuid not null references auth.users(id) on delete cascade,
  app text not null check (app in ('mapa','cards')),
  revision integer not null default 1 check (revision > 0),
  payload jsonb not null,
  primary key (owner,app)
);
alter table public.estudos_afn enable row level security;
revoke all on public.estudos_afn from public, anon, authenticated;
grant select,insert,update on public.estudos_afn to authenticated;
create policy "somente o titular" on public.estudos_afn for all to authenticated
  using ((select auth.uid()) = owner) with check ((select auth.uid()) = owner);
commit;
