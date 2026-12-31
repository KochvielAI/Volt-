-- VOLT: cuentas y sincronización. Pegar completo en Supabase → SQL Editor → Run. Se puede correr más de una vez.

-- Datos de la app: una fila por clave y usuario. value nulo = borrado (para que el borrado llegue a los otros teléfonos).
create sequence if not exists public.kv_seq;
create table if not exists public.kv (
  user_id    uuid        not null references auth.users (id) on delete cascade,
  key        text        not null check (length(key) between 1 and 200),
  value      jsonb       check (value is null or octet_length(value::text) < 1000000),
  updated_at timestamptz not null,
  seq        bigint      not null default 0,  -- orden de llegada al servidor: permite bajar solo lo nuevo
  primary key (user_id, key)
);
create index if not exists kv_user_seq on public.kv (user_id, seq);

-- Gana el updated_at más reciente: un cambio más antiguo se ignora.
create or replace function public.kv_before_write() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- un teléfono con el reloj adelantado no puede ganar para siempre
  new.updated_at := least(new.updated_at, now() + interval '5 minutes');
  if tg_op = 'UPDATE' and new.updated_at <= old.updated_at then return null; end if;
  -- en fila por usuario, para que seq respete el orden de confirmación
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  new.seq := nextval('public.kv_seq');
  return new;
end $$;
drop trigger if exists kv_before_write on public.kv;
create trigger kv_before_write before insert or update on public.kv
  for each row execute function public.kv_before_write();

-- Perfil (los campos se amplían en la Parte 5)
create table if not exists public.profiles (
  user_id    uuid        primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create or replace function public.new_user_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists new_user_profile on auth.users;
create trigger new_user_profile after insert on auth.users
  for each row execute function public.new_user_profile();

-- RLS: cada usuario solo ve y escribe lo suyo
alter table public.kv enable row level security;
alter table public.profiles enable row level security;
drop policy if exists "kv propio" on public.kv;
create policy "kv propio" on public.kv for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "perfil propio" on public.profiles;
create policy "perfil propio" on public.profiles for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Borrar mi cuenta: elimina al usuario que llama; kv y profiles caen en cascada
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- Permisos: nada para visitantes sin sesión
revoke all on public.kv, public.profiles from anon, authenticated;
revoke all on sequence public.kv_seq from anon, authenticated;
grant select, insert, update, delete on public.kv to authenticated;
grant select, insert, update on public.profiles to authenticated;
revoke all on function public.kv_before_write(), public.new_user_profile(), public.delete_my_account() from public, anon, authenticated;
grant execute on function public.delete_my_account() to authenticated;
