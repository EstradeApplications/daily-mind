-- DAILY MIND — classement hebdomadaire par groupes de 30
-- Migration additive : ne modifie aucune table existante.
-- Fuseau de référence : Indian/Reunion (UTC+04:00).
-- Les tables sont accessibles uniquement via les fonctions RPC contrôlées ci-dessous.

create table if not exists public.dm_weekly_groups (
  id bigint generated always as identity primary key,
  week_start date not null,
  group_number integer not null check (group_number > 0),
  created_at timestamptz not null default now(),
  unique (week_start, group_number)
);

create table if not exists public.dm_weekly_members (
  group_id bigint not null references public.dm_weekly_groups(id) on delete cascade,
  week_start date not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name varchar(20) not null check (char_length(display_name) between 1 and 20),
  avatar text not null default 'man1'
    check (avatar in ('man1','man2','woman1','woman2','dog','cat')),
  starting_level integer not null check (starting_level between 1 and 5001),
  last_level integer not null,
  weekly_points integer not null default 0 check (weekly_points >= 0),
  levels_completed integer not null default 0 check (levels_completed >= 0),
  joined_at timestamptz not null default now(),
  last_score_at timestamptz,
  primary key (group_id, user_id),
  unique (week_start, user_id)
);

create index if not exists dm_weekly_members_group_score_idx
  on public.dm_weekly_members (group_id, weekly_points desc, levels_completed desc, joined_at);

alter table public.dm_weekly_groups enable row level security;
alter table public.dm_weekly_members enable row level security;
revoke all on public.dm_weekly_groups from anon, authenticated;
revoke all on public.dm_weekly_members from anon, authenticated;

-- Inscription atomique : chaque groupe accueille au maximum 30 personnes.
-- Le verrou hebdomadaire évite que deux inscriptions simultanées dépassent la capacité.
create or replace function public.dm_join_weekly_leaderboard(
  p_display_name text,
  p_avatar text default 'man1',
  p_starting_level integer default 1
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'Indian/Reunion')::date;
  v_group_id bigint;
  v_group_number integer;
  v_count integer;
  v_name text := left(regexp_replace(trim(coalesce(p_display_name, '')), '[[:cntrl:]]', '', 'g'), 20);
  v_avatar text := coalesce(p_avatar, 'man1');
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

  perform pg_advisory_xact_lock(hashtextextended('daily_mind_weekly_' || v_week_start::text, 0));

  select m.group_id into v_group_id
    from public.dm_weekly_members m
   where m.week_start = v_week_start and m.user_id = v_user_id;

  if v_group_id is not null then
    update public.dm_weekly_members
       set display_name = v_name, avatar = v_avatar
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
      (group_id, week_start, user_id, display_name, avatar, starting_level, last_level)
    values
      (v_group_id, v_week_start, v_user_id, v_name, v_avatar, v_level, v_level - 1);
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
  v_week_start date := date_trunc('week', now() at time zone 'Indian/Reunion')::date;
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

-- Retourne uniquement le groupe de l'utilisateur connecté et ses participants.
create or replace function public.dm_get_weekly_leaderboard()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'Indian/Reunion')::date;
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
      'weekly_points', ranked.weekly_points,
      'levels_completed', ranked.levels_completed,
      'is_me', ranked.user_id = v_user_id
    ) order by ranked.position
  ), '[]'::jsonb)
  into v_entries
  from (
    select
      m.user_id, m.display_name, m.avatar, m.weekly_points, m.levels_completed,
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

revoke all on function public.dm_join_weekly_leaderboard(text, text, integer) from public, anon;
revoke all on function public.dm_submit_weekly_score(integer, integer) from public, anon;
revoke all on function public.dm_get_weekly_leaderboard() from public, anon;
grant execute on function public.dm_join_weekly_leaderboard(text, text, integer) to authenticated;
grant execute on function public.dm_submit_weekly_score(integer, integer) to authenticated;
grant execute on function public.dm_get_weekly_leaderboard() to authenticated;
