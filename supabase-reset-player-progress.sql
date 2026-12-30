-- DAILY MIND — remise à zéro du parcours d'un compte joueur
-- Préserve le compte Auth et le profil (pseudo, avatar, photo).
-- Efface les données de jeu locales distantes, les résultats de classement
-- et l'historique de portefeuille appartenant uniquement à l'utilisateur connecté.
-- À exécuter une seule fois dans Supabase > SQL Editor.

create or replace function public.dm_reset_player_progress(
  p_profile jsonb default null,
  p_timezone text default 'UTC'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_timezone text := trim(coalesce(p_timezone, 'UTC'));
  v_today date;
  v_profile jsonb;
  v_payload jsonb;
  v_deleted integer := 0;
  v_total_deleted integer := 0;
  v_table text;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1 from pg_catalog.pg_timezone_names z where z.name = v_timezone
  ) then
    raise exception 'Invalid IANA timezone';
  end if;

  if p_profile is not null and jsonb_typeof(p_profile) <> 'object' then
    raise exception 'Profile must be a JSON object';
  end if;

  v_today := (clock_timestamp() at time zone v_timezone)::date;

  select a.payload -> 'profile'
    into v_profile
    from public.account_sync a
   where a.user_id = v_user_id;

  -- Le profil local actuel est prioritaire ; à défaut, on conserve le profil en ligne.
  if p_profile is not null then
    v_profile := p_profile;
  end if;

  if v_profile is null or jsonb_typeof(v_profile) <> 'object' then
    v_profile := '{"name":"","avatar":"man1","photo":""}'::jsonb;
  end if;

  v_payload := jsonb_build_object(
    'data', jsonb_build_object(
      'days', '{}'::jsonb,
      'practice', 0,
      'activityDays', '{}'::jsonb,
      'campaign', jsonb_build_object(
        'level', 1,
        'points', 0,
        'todayPoints', 0,
        'todayKey', to_char(v_today, 'YYYY-MM-DD'),
        'completedLevels', 0,
        'history', '[]'::jsonb,
        'run', null
      )
    ),
    'profile', v_profile
  );

  -- La sauvegarde en ligne est remplacée atomiquement et sa révision augmente.
  insert into public.account_sync (user_id, schema_version, payload, revision, updated_at)
  values (v_user_id, 1, v_payload, 1, clock_timestamp())
  on conflict (user_id) do update
    set payload = excluded.payload,
        revision = public.account_sync.revision + 1,
        updated_at = excluded.updated_at;

  -- Retire toutes les participations hebdomadaires de ce compte.
  if to_regclass('public.dm_weekly_members') is not null then
    execute 'delete from public.dm_weekly_members where user_id = $1'
      using v_user_id;
    get diagnostics v_deleted = row_count;
    v_total_deleted := v_total_deleted + v_deleted;
  end if;

  -- Nettoie uniquement les groupes devenus vides ; les groupes d'autres joueurs restent intacts.
  if to_regclass('public.dm_weekly_groups') is not null
     and to_regclass('public.dm_weekly_members') is not null then
    execute 'delete from public.dm_weekly_groups g
             where not exists (
               select 1 from public.dm_weekly_members m where m.group_id = g.id
             )';
  end if;

  -- Efface le portefeuille et son grand livre : aucune ancienne récompense ne subsiste.
  if to_regclass('public.dm_wallet_transactions') is not null then
    execute 'delete from public.dm_wallet_transactions where user_id = $1'
      using v_user_id;
  end if;
  if to_regclass('public.dm_wallets') is not null then
    execute 'delete from public.dm_wallets where user_id = $1'
      using v_user_id;
  end if;

  -- Nettoyage défensif des anciennes tables de jeu si elles sont encore présentes.
  -- La table profiles et les tables d'authentification ne sont jamais touchées.
  foreach v_table in array array[
    'weekly_scores',
    'weekly_group_members',
    'game_progress',
    'wallet_transactions',
    'virtual_wallets'
  ] loop
    if to_regclass('public.' || v_table) is not null
       and exists (
         select 1
           from information_schema.columns c
          where c.table_schema = 'public'
            and c.table_name = v_table
            and c.column_name = 'user_id'
       ) then
      execute format('delete from public.%I where user_id = $1', v_table)
        using v_user_id;
    end if;
  end loop;

  return jsonb_build_object(
    'reset', true,
    'level', 1,
    'points', 0,
    'wallet_balance', 0,
    'profile_preserved', true,
    'account_preserved', true,
    'today_key', to_char(v_today, 'YYYY-MM-DD'),
    'ranking_memberships_removed', v_total_deleted
  );
end;
$function$;

revoke all on function public.dm_reset_player_progress(jsonb, text) from public, anon;
grant execute on function public.dm_reset_player_progress(jsonb, text) to authenticated;
