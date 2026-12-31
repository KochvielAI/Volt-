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

-- Parte 6: generaciones del plan con IA por persona y día. Solo se escribe desde take_plan()
create table if not exists public.usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  n       int  not null default 0,
  primary key (user_id, day)
);
create table if not exists public.usage_total (day date primary key, n int not null default 0);
-- Límites: se cambian aquí o con un update en el SQL Editor (volver a correr este archivo no los pisa)
create table if not exists public.usage_limits (
  id       boolean primary key default true check (id),
  per_user int not null default 3,   -- generaciones por persona al día
  per_app  int not null default 50   -- tope diario de toda la app
);
insert into public.usage_limits default values on conflict do nothing;
-- Parte 7: permisos que da o retira cada persona. Solo se agregan filas (desde set_consent); vale la última de cada tipo
create table if not exists public.consents (
  id      bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind    text not null check (kind in ('terminos', 'salud', 'ia')),
  version text not null check (length(version) between 1 and 40),
  granted boolean not null,
  at      timestamptz not null default now()
);
create index if not exists consents_user on public.consents (user_id, kind, id desc);
create or replace function public.has_consent(k text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select granted from public.consents where user_id = auth.uid() and kind = k order by id desc limit 1), false)
$$;
create or replace function public.set_consent(p_kind text, p_version text, p_ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  insert into public.consents (user_id, kind, version, granted) values (auth.uid(), p_kind, p_version, p_ok);
end $$;

-- Descuenta una generación de quien llama. Devuelve las que le quedan, -1 si llegó a su límite, -2 si la app llegó al suyo o -3 si falta permiso
create or replace function public.take_plan() returns int
language plpgsql security definer set search_path = '' as $$
declare
  d date := (now() at time zone 'America/Santiago')::date;
  l public.usage_limits; mine int; total int;
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  if not (public.has_consent('terminos') and public.has_consent('salud') and public.has_consent('ia')) then return -3; end if;
  select * into l from public.usage_limits;
  insert into public.usage_total (day) values (d) on conflict do nothing;
  select n into total from public.usage_total where day = d for update;  -- en fila: dos pedidos a la vez no se saltan el límite
  select n into mine from public.usage where user_id = auth.uid() and day = d;
  mine := coalesce(mine, 0);
  if mine >= l.per_user then return -1; end if;
  if total >= l.per_app then return -2; end if;
  insert into public.usage as u (user_id, day, n) values (auth.uid(), d, 1)
    on conflict (user_id, day) do update set n = u.n + 1;
  update public.usage_total set n = n + 1 where day = d;
  return l.per_user - mine - 1;
end $$;

-- RLS: cada usuario solo ve y escribe lo suyo
alter table public.kv enable row level security;
alter table public.profiles enable row level security;
alter table public.usage enable row level security;
alter table public.consents enable row level security;
alter table public.usage_total enable row level security;
alter table public.usage_limits enable row level security;
drop policy if exists "uso propio" on public.usage;
create policy "uso propio" on public.usage for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "permisos propios" on public.consents;
create policy "permisos propios" on public.consents for select to authenticated using ((select auth.uid()) = user_id);
-- kv: leer y borrar lo propio siempre; guardar solo con los permisos dados
drop policy if exists "kv propio" on public.kv;
drop policy if exists "kv leer" on public.kv;
create policy "kv leer" on public.kv for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "kv borrar" on public.kv;
create policy "kv borrar" on public.kv for delete to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "kv crear" on public.kv;
create policy "kv crear" on public.kv for insert to authenticated
  with check ((select auth.uid()) = user_id and (select public.has_consent('terminos')) and (select public.has_consent('salud')));
drop policy if exists "kv cambiar" on public.kv;
create policy "kv cambiar" on public.kv for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and (select public.has_consent('terminos')) and (select public.has_consent('salud')));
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
revoke all on public.kv, public.profiles, public.usage, public.usage_total, public.usage_limits, public.consents from anon, authenticated;
revoke all on sequence public.kv_seq from anon, authenticated;
grant select, insert, update, delete on public.kv to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.usage, public.consents to authenticated;
revoke all on function public.kv_before_write(), public.new_user_profile(), public.delete_my_account(), public.take_plan(), public.has_consent(text), public.set_consent(text, text, boolean) from public, anon, authenticated;
grant execute on function public.delete_my_account() to authenticated;
grant execute on function public.take_plan() to authenticated;
grant execute on function public.has_consent(text), public.set_consent(text, text, boolean) to authenticated;
