-- DAILY MIND — socle sécurisé de l'économie virtuelle et des connexions quotidiennes
-- Migration additive : tables dédiées dm_*, sans modification des tables historiques.
-- Le fuseau IANA du joueur est transmis par l'application et enregistré dans son portefeuille.
-- Le serveur calcule la date locale ; le navigateur ne transmet jamais une date à créditer.

create table if not exists public.dm_wallets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  balance integer not null default 0 check (balance >= 0),
  timezone_name text not null,
  last_login_date date,
  last_claimed_at timestamptz,
  login_streak smallint not null default 0 check (login_streak between 0 and 7),
  updated_at timestamptz not null default now()
);

-- Compatibilité si une version antérieure de cette migration a déjà créé la table.
alter table public.dm_wallets add column if not exists last_claimed_at timestamptz;

create table if not exists public.dm_wallet_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  transaction_type text not null,
  reference_key text not null,
  amount integer not null,
  balance_after integer not null check (balance_after >= 0),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, transaction_type, reference_key)
);

create index if not exists dm_wallet_transactions_user_created_idx
  on public.dm_wallet_transactions (user_id, created_at desc);

alter table public.dm_wallets enable row level security;
alter table public.dm_wallet_transactions enable row level security;
revoke all on public.dm_wallets from public, anon, authenticated;
revoke all on public.dm_wallet_transactions from public, anon, authenticated;

-- Récompenses quotidiennes : 1, 2, 3, 4, 5, 7 puis 10 jetons.
-- Après le jour 7, le cycle recommence au jour 1 le lendemain.
-- Un jour civil manqué remet la série au jour 1.
create or replace function public.dm_claim_daily_login(p_timezone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_now timestamptz := clock_timestamp();
  v_timezone text := trim(coalesce(p_timezone, ''));
  v_local_date date;
  v_previous_local_date date;
  v_wallet public.dm_wallets%rowtype;
  v_streak smallint;
  v_reward integer;
  v_new_balance integer;
  v_inserted_id bigint;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if char_length(v_timezone) < 1 or not exists (
    select 1 from pg_catalog.pg_timezone_names z where z.name = v_timezone
  ) then
    raise exception 'Invalid IANA timezone';
  end if;

  v_local_date := (v_now at time zone v_timezone)::date;

  insert into public.dm_wallets (user_id, balance, timezone_name)
  values (v_user_id, 0, v_timezone)
  on conflict (user_id) do nothing;

  select * into v_wallet
    from public.dm_wallets
   where user_id = v_user_id
   for update;

  -- Recalcule la date du dernier crédit dans le fuseau actuel : un voyage vers
  -- l'ouest ne doit pas comparer deux dates provenant de fuseaux différents.
  v_previous_local_date := case
    when v_wallet.last_claimed_at is not null
      then (v_wallet.last_claimed_at at time zone v_timezone)::date
    else v_wallet.last_login_date
  end;

  -- Si le fuseau change (voyage ou réglage manuel), impose un délai serveur de 20 h
  -- depuis le dernier crédit. Dans le même fuseau, la date locale suffit.
  if v_wallet.last_claimed_at is not null
     and v_timezone <> v_wallet.timezone_name
     and v_now < v_wallet.last_claimed_at + interval '20 hours' then
    return jsonb_build_object(
      'claimed', false,
      'reason', 'timezone_change_cooldown',
      'balance', v_wallet.balance,
      'streak', v_wallet.login_streak,
      'local_date', v_wallet.last_login_date,
      'timezone', v_wallet.timezone_name,
      'retry_after', v_wallet.last_claimed_at + interval '20 hours'
    );
  end if;

  -- Un seul crédit par date locale et par compte, même depuis plusieurs appareils.
  -- Une date identique ou antérieure ne peut pas créer un second crédit.
  if v_previous_local_date is not null
     and v_local_date <= v_previous_local_date then
    return jsonb_build_object(
      'claimed', false,
      'reason', 'already_claimed_or_timezone_not_advanced',
      'balance', v_wallet.balance,
      'streak', v_wallet.login_streak,
      'local_date', v_wallet.last_login_date,
      'timezone', v_wallet.timezone_name
    );
  end if;

  if v_previous_local_date = v_local_date - 1 then
    if v_wallet.login_streak >= 7 then
      v_streak := 1;
    else
      v_streak := v_wallet.login_streak + 1;
    end if;
  else
    v_streak := 1;
  end if;

  v_reward := case v_streak
    when 1 then 1
    when 2 then 2
    when 3 then 3
    when 4 then 4
    when 5 then 5
    when 6 then 7
    when 7 then 10
  end;

  v_new_balance := v_wallet.balance + v_reward;

  insert into public.dm_wallet_transactions
    (user_id, transaction_type, reference_key, amount, balance_after, metadata)
  values
    (v_user_id, 'daily_login', v_local_date::text, v_reward, v_new_balance,
     jsonb_build_object('streak_day', v_streak, 'timezone', v_timezone))
  on conflict (user_id, transaction_type, reference_key) do nothing
  returning id into v_inserted_id;

  if v_inserted_id is null then
    return jsonb_build_object(
      'claimed', false,
      'reason', 'duplicate_transaction',
      'balance', v_wallet.balance,
      'streak', v_wallet.login_streak,
      'local_date', v_wallet.last_login_date,
      'timezone', v_wallet.timezone_name
    );
  end if;

  update public.dm_wallets
     set balance = v_new_balance,
         timezone_name = v_timezone,
         last_login_date = v_local_date,
         last_claimed_at = v_now,
         login_streak = v_streak,
         updated_at = v_now
   where user_id = v_user_id;

  return jsonb_build_object(
    'claimed', true,
    'reward', v_reward,
    'balance', v_new_balance,
    'streak', v_streak,
    'local_date', v_local_date,
    'timezone', v_timezone
  );
end;
$function$;

create or replace function public.dm_get_wallet_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_wallet public.dm_wallets%rowtype;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  select * into v_wallet
    from public.dm_wallets
   where user_id = v_user_id;

  if not found then
    return jsonb_build_object(
      'balance', 0,
      'streak', 0,
      'last_login_date', null,
      'timezone', null
    );
  end if;

  return jsonb_build_object(
    'balance', v_wallet.balance,
    'streak', v_wallet.login_streak,
    'last_login_date', v_wallet.last_login_date,
    'last_claimed_at', v_wallet.last_claimed_at,
    'timezone', v_wallet.timezone_name
  );
end;
$function$;

revoke all on function public.dm_claim_daily_login(text) from public, anon;
revoke all on function public.dm_get_wallet_status() from public, anon;
grant execute on function public.dm_claim_daily_login(text) to authenticated;
grant execute on function public.dm_get_wallet_status() to authenticated;
