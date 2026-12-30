-- DAILY MIND — synchronisation sécurisée du profil et de la progression
-- Migration additive : ne supprime ni ne modifie les huit tables existantes.
-- À exécuter une seule fois dans Supabase > SQL Editor.

create table if not exists public.account_sync (
  user_id uuid primary key references auth.users(id) on delete cascade,
  schema_version smallint not null default 1 check (schema_version > 0),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);

alter table public.account_sync enable row level security;

revoke all on table public.account_sync from anon;
revoke all on table public.account_sync from authenticated;
grant select, insert, update on table public.account_sync to authenticated;

do $policies$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'account_sync'
      and policyname = 'account_sync_select_own'
  ) then
    create policy account_sync_select_own
      on public.account_sync for select to authenticated
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'account_sync'
      and policyname = 'account_sync_insert_own'
  ) then
    create policy account_sync_insert_own
      on public.account_sync for insert to authenticated
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'account_sync'
      and policyname = 'account_sync_update_own'
  ) then
    create policy account_sync_update_own
      on public.account_sync for update to authenticated
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end
$policies$;

-- Écriture conditionnelle : une révision distante inattendue n'est jamais écrasée.
create or replace function public.save_account_sync(
  p_payload jsonb,
  p_expected_revision bigint default null
)
returns table (
  saved boolean,
  current_revision bigint,
  current_updated_at timestamptz
)
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_revision bigint;
  v_updated_at timestamptz;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'Payload must be a JSON object';
  end if;

  if p_expected_revision is null then
    insert into public.account_sync as sync_row
      (user_id, schema_version, payload, revision, updated_at)
    values
      (v_user_id, 1, p_payload, 1, clock_timestamp())
    on conflict (user_id) do nothing
    returning sync_row.revision, sync_row.updated_at
      into v_revision, v_updated_at;
  else
    update public.account_sync as sync_row
       set payload = p_payload,
           schema_version = 1,
           revision = sync_row.revision + 1,
           updated_at = clock_timestamp()
     where sync_row.user_id = v_user_id
       and sync_row.revision = p_expected_revision
    returning sync_row.revision, sync_row.updated_at
      into v_revision, v_updated_at;
  end if;

  if v_revision is not null then
    return query select true, v_revision, v_updated_at;
    return;
  end if;

  select sync_row.revision, sync_row.updated_at
    into v_revision, v_updated_at
    from public.account_sync as sync_row
   where sync_row.user_id = v_user_id;

  return query select false, v_revision, v_updated_at;
end;
$function$;

revoke all on function public.save_account_sync(jsonb, bigint) from public;
revoke all on function public.save_account_sync(jsonb, bigint) from anon;
grant execute on function public.save_account_sync(jsonb, bigint) to authenticated;
