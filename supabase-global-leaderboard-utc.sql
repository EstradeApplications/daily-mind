-- DAILY MIND — bascule du classement hebdomadaire mondial en UTC
-- À exécuter dans Supabase SQL Editor après les migrations du classement et des photos.
-- Semaine de compétition : lundi 00:00:00 UTC inclus jusqu'au lundi suivant exclu.
-- Les signatures RPC et les règles de groupe (30 joueurs) restent inchangées.

-- DAILY MIND — transmission des photos personnelles dans le classement
-- Migration additive : conserve les avatars prédéfinis et les inscriptions existantes.
-- À exécuter dans Supabase > SQL Editor.

alter table public.dm_weekly_members
  add column if not exists avatar_photo text;

do $constraint$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.dm_weekly_members'::regclass
      and conname = 'dm_weekly_members_avatar_photo_check'
  ) then
    alter table public.dm_weekly_members
      add constraint dm_weekly_members_avatar_photo_check
      check (
        avatar_photo is null or (
          char_length(avatar_photo) <= 180000
          and avatar_photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'
        )
      );
  end if;
end
$constraint$;

-- Nouvelle signature avec photo. La fonction existante à 3 paramètres est conservée.
create or replace function public.dm_join_weekly_leaderboard(
  p_display_name text,
  p_avatar text default 'man1',
  p_starting_level integer default 1,
  p_avatar_photo text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'UTC')::date;
  v_group_id bigint;
  v_group_number integer;
  v_count integer;
  v_name text := left(regexp_replace(trim(coalesce(p_display_name, '')), '[[:cntrl:]]', '', 'g'), 20);
  v_avatar text := coalesce(p_avatar, 'man1');
  v_photo text := p_avatar_photo;
  v_level integer := greatest(1, least(5001, coalesce(p_starting_level, 1)));
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if char_length(v_name) < 1 then
    raise exception 'A username is required';
  end if;
  if v_avatar not in ('man1','man2','woman1','woman2','dog','cat') then
    v_avatar := 'man1';
  end if;
  if v_photo is not null and not (
    char_length(v_photo) <= 180000
    and v_photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'
  ) then
    raise exception 'Invalid profile photo';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('daily_mind_weekly_' || v_week_start::text, 0));

  select m.group_id into v_group_id
    from public.dm_weekly_members m
   where m.week_start = v_week_start and m.user_id = v_user_id;

  if v_group_id is not null then
    update public.dm_weekly_members
       set display_name = v_name, avatar = v_avatar, avatar_photo = v_photo
     where group_id = v_group_id and user_id = v_user_id;
  else
    select g.id, g.group_number
      into v_group_id, v_group_number
      from public.dm_weekly_groups g
     where g.week_start = v_week_start
       and (select count(*) from public.dm_weekly_members m where m.group_id = g.id) < 30
     order by g.group_number
     limit 1
     for update;

    if v_group_id is null then
      select coalesce(max(g.group_number), 0) + 1
        into v_group_number
        from public.dm_weekly_groups g
       where g.week_start = v_week_start;
      insert into public.dm_weekly_groups (week_start, group_number)
      values (v_week_start, v_group_number)
      returning id into v_group_id;
    end if;

    insert into public.dm_weekly_members
      (group_id, week_start, user_id, display_name, avatar, avatar_photo, starting_level, last_level)
    values
      (v_group_id, v_week_start, v_user_id, v_name, v_avatar, v_photo, v_level, v_level - 1);
  end if;

  select g.group_number into v_group_number
    from public.dm_weekly_groups g where g.id = v_group_id;
  select count(*) into v_count
    from public.dm_weekly_members m where m.group_id = v_group_id;

  return jsonb_build_object(
    'joined', true,
    'week_start', v_week_start,
    'group_number', v_group_number,
    'participant_count', v_count,
    'capacity', 30
  );
end;
$function$;

-- La photo est renvoyée avec les données publiques du groupe uniquement.
create or replace function public.dm_get_weekly_leaderboard()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'UTC')::date;
  v_group_id bigint;
  v_group_number integer;
  v_count integer;
  v_entries jsonb;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  select m.group_id into v_group_id
    from public.dm_weekly_members m
   where m.week_start = v_week_start and m.user_id = v_user_id;

  if v_group_id is null then
    return jsonb_build_object('joined', false, 'week_start', v_week_start, 'capacity', 30);
  end if;

  select g.group_number into v_group_number
    from public.dm_weekly_groups g where g.id = v_group_id;
  select count(*) into v_count
    from public.dm_weekly_members m where m.group_id = v_group_id;

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'position', ranked.position,
      'display_name', ranked.display_name,
      'avatar', ranked.avatar,
      'avatar_photo', ranked.avatar_photo,
      'weekly_points', ranked.weekly_points,
      'levels_completed', ranked.levels_completed,
      'is_me', ranked.user_id = v_user_id
    ) order by ranked.position
  ), '[]'::jsonb)
  into v_entries
  from (
    select
      m.user_id, m.display_name, m.avatar, m.avatar_photo, m.weekly_points, m.levels_completed,
      row_number() over (
        order by m.weekly_points desc, m.levels_completed desc, m.joined_at asc
      ) as position
    from public.dm_weekly_members m
    where m.group_id = v_group_id
  ) ranked;

  return jsonb_build_object(
    'joined', true,
    'week_start', v_week_start,
    'group_number', v_group_number,
    'participant_count', v_count,
    'capacity', 30,
    'entries', v_entries
  );
end;
$function$;

revoke all on function public.dm_join_weekly_leaderboard(text, text, integer, text) from public, anon;
grant execute on function public.dm_join_weekly_leaderboard(text, text, integer, text) to authenticated;


-- Enregistre au plus une validation par niveau, dans l'ordre de progression.
-- Le score transmis est plafonné à 500 points par niveau.
-- Cette barrière limite les doublons et les valeurs aberrantes ; elle ne constitue
-- pas une preuve cryptographique de la résolution des questions côté serveur.
create or replace function public.dm_submit_weekly_score(
  p_level_number integer,
  p_points integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'UTC')::date;
  v_member public.dm_weekly_members%rowtype;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;
  if p_level_number is null or p_points is null
     or p_points < 0 or p_points > 500 then
    raise exception 'Invalid weekly score';
  end if;

  select * into v_member
    from public.dm_weekly_members
   where week_start = v_week_start and user_id = v_user_id
   for update;

  if not found then
    raise exception 'Join the weekly ranking first';
  end if;
  if p_level_number <> v_member.last_level + 1 then
    raise exception 'Level is not the next expected level';
  end if;
  if v_member.last_score_at is not null
     and clock_timestamp() < v_member.last_score_at + interval '3 seconds' then
    raise exception 'Please wait before submitting another level';
  end if;

  update public.dm_weekly_members
     set last_level = p_level_number,
         weekly_points = weekly_points + p_points,
         levels_completed = levels_completed + 1,
         last_score_at = clock_timestamp()
   where group_id = v_member.group_id and user_id = v_user_id;

  return jsonb_build_object('saved', true, 'weekly_points', v_member.weekly_points + p_points);
end;
$function$;

revoke all on function public.dm_submit_weekly_score(integer, integer) from public, anon;
grant execute on function public.dm_submit_weekly_score(integer, integer) to authenticated;
