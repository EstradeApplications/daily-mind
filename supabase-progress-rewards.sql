-- DAILY MIND — récompenses de progression par paliers
-- Migration additive : crédite chaque palier une seule fois dans le portefeuille du compte.
-- Barème : 100/5, 250/5, 500/8, 1 000/10, 2 000/12, 3 500/15,
-- 5 000/20, puis 10 jetons tous les 2 500 points jusqu'à 200 000.
-- Le total distribué sur tout le parcours est de 855 jetons.

create or replace function public.dm_claim_progress_rewards(
  p_total_points integer,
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
  v_wallet public.dm_wallets%rowtype;
  v_milestone record;
  v_inserted_id bigint;
  v_awarded integer := 0;
  v_new_balance integer;
  v_awarded_milestones jsonb := '[]'::jsonb;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_total_points is null or p_total_points < 0 or p_total_points > 200000 then
    raise exception 'Invalid total points';
  end if;

  if not exists (
    select 1 from pg_catalog.pg_timezone_names z where z.name = v_timezone
  ) then
    raise exception 'Invalid IANA timezone';
  end if;

  insert into public.dm_wallets (user_id, balance, timezone_name)
  values (v_user_id, 0, v_timezone)
  on conflict (user_id) do nothing;

  select * into v_wallet
    from public.dm_wallets
   where user_id = v_user_id
   for update;

  v_new_balance := v_wallet.balance;

  for v_milestone in
    select m.threshold, m.reward
      from (
        values
          (100, 5),
          (250, 5),
          (500, 8),
          (1000, 10),
          (2000, 12),
          (3500, 15),
          (5000, 20)
      ) as m(threshold, reward)
    union all
    select threshold, 10
      from generate_series(7500, 200000, 2500) as threshold
    order by threshold
  loop
    exit when v_milestone.threshold > p_total_points;

    insert into public.dm_wallet_transactions
      (user_id, transaction_type, reference_key, amount, balance_after, metadata)
    values
      (v_user_id, 'progress_milestone', v_milestone.threshold::text,
       v_milestone.reward, v_new_balance + v_milestone.reward,
       jsonb_build_object('milestone_points', v_milestone.threshold))
    on conflict (user_id, transaction_type, reference_key) do nothing
    returning id into v_inserted_id;

    if v_inserted_id is not null then
      v_new_balance := v_new_balance + v_milestone.reward;
      v_awarded := v_awarded + v_milestone.reward;
      v_awarded_milestones := v_awarded_milestones || jsonb_build_array(
        jsonb_build_object('points', v_milestone.threshold, 'tokens', v_milestone.reward)
      );
      v_inserted_id := null;
    end if;
  end loop;

  if v_awarded > 0 then
    update public.dm_wallets
       set balance = v_new_balance,
           updated_at = clock_timestamp()
     where user_id = v_user_id;

    update public.dm_wallet_transactions t
       set balance_after = v_new_balance
     where t.user_id = v_user_id
       and t.transaction_type = 'progress_milestone'
       and t.id = (
         select max(t2.id)
           from public.dm_wallet_transactions t2
          where t2.user_id = v_user_id
            and t2.transaction_type = 'progress_milestone'
       );
  end if;

  return jsonb_build_object(
    'ok', true,
    'awarded', v_awarded,
    'balance', v_new_balance,
    'milestones', v_awarded_milestones
  );
end;
$function$;

revoke all on function public.dm_claim_progress_rewards(integer, text) from public, anon;
grant execute on function public.dm_claim_progress_rewards(integer, text) to authenticated;
