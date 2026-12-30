-- Avance del Taller de Isaac. Pégalo completo en Supabase > SQL Editor y oprime Run.
-- Al final muestra la clave del taller: guárdala, es la que conecta cada navegador.
-- Se puede ejecutar varias veces: no borra el avance ni cambia la clave.

create table if not exists public.taller_avance (
  clave       text primary key,
  datos       jsonb not null default '{}'::jsonb,
  version     bigint not null default 0,
  actualizado timestamptz not null default now()
);

-- Nadie lee ni escribe la tabla directamente: solo se entra por las dos funciones.
alter table public.taller_avance enable row level security;
revoke all on public.taller_avance from anon, authenticated;

create or replace function public.taller_leer(p_clave text)
returns table (datos jsonb, version bigint)
language sql security definer set search_path = ''
as $$
  select t.datos, t.version from public.taller_avance t where t.clave = p_clave;
$$;

-- Guarda solo si nadie guardó antes que tú; devuelve la versión nueva, o null si hay que volver a leer.
create or replace function public.taller_guardar(p_clave text, p_datos jsonb, p_version bigint)
returns bigint
language plpgsql security definer set search_path = ''
as $$
declare v bigint;
begin
  if jsonb_typeof(p_datos) is distinct from 'object' or octet_length(p_datos::text) > 300000 then
    raise exception 'datos no validos';
  end if;
  update public.taller_avance t
     set datos = p_datos, version = t.version + 1, actualizado = now()
   where t.clave = p_clave and t.version = p_version
  returning t.version into v;
  return v;
end;
$$;

revoke execute on function public.taller_leer(text) from public;
revoke execute on function public.taller_guardar(text, jsonb, bigint) from public;
grant execute on function public.taller_leer(text) to anon;
grant execute on function public.taller_guardar(text, jsonb, bigint) to anon;

-- Crea la clave una sola vez
insert into public.taller_avance (clave)
select substr(h, 1, 4) || '-' || substr(h, 5, 4) || '-' || substr(h, 9, 4) || '-' || substr(h, 21, 4)
from (select replace(gen_random_uuid()::text, '-', '') as h) x
where not exists (select 1 from public.taller_avance);

select clave as clave_del_taller from public.taller_avance;
