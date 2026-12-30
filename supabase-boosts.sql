-- DAILY MIND — débit sécurisé des aides en jeu
-- À exécuter dans Supabase > SQL Editor après supabase-virtual-economy.sql.
-- Le coût est défini côté serveur ; le navigateur ne transmet jamais le montant.
-- Une référence stable par aide et par épreuve empêche les doubles débits.
create or replace function public.dm_use_boost(p_boost text,p_reference_key text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
 v_user_id uuid := auth.uid(); v_cost integer; v_balance integer; v_new_balance integer; v_transaction_id bigint;
 v_existing_boost text;
begin
 if v_user_id is null then raise exception 'Authentication required'; end if;
 v_cost := case p_boost when 'reveal_answer' then 12 when 'remove_two_wrong' then 8 else null end;
 if v_cost is null then raise exception 'Invalid boost type'; end if;
 if p_reference_key is null or char_length(p_reference_key)<1 or char_length(p_reference_key)>160
    or p_reference_key !~ '^[A-Za-z0-9:_-]+$' then raise exception 'Invalid boost reference'; end if;
 select w.balance into v_balance from public.dm_wallets w where w.user_id=v_user_id for update;
 if not found then return jsonb_build_object('used',false,'reason','wallet_not_initialized','balance',0,'cost',v_cost); end if;
 select t.metadata->>'boost' into v_existing_boost
   from public.dm_wallet_transactions t
  where t.user_id=v_user_id and t.transaction_type='boost_use' and t.reference_key=p_reference_key;
 if found then
  if v_existing_boost is distinct from p_boost then raise exception 'Boost reference already used for another boost'; end if;
  return jsonb_build_object('used',false,'already_used',true,'boost',p_boost,'balance',v_balance,'cost',v_cost);
 end if;
 if v_balance<v_cost then return jsonb_build_object('used',false,'reason','insufficient_balance','balance',v_balance,'cost',v_cost); end if;
 v_new_balance:=v_balance-v_cost;
 insert into public.dm_wallet_transactions(user_id,transaction_type,reference_key,amount,balance_after,metadata)
 values(v_user_id,'boost_use',p_reference_key,-v_cost,v_new_balance,jsonb_build_object('boost',p_boost,'cost',v_cost))
 on conflict(user_id,transaction_type,reference_key) do nothing returning id into v_transaction_id;
 if v_transaction_id is null then
  select w.balance into v_balance from public.dm_wallets w where w.user_id=v_user_id;
  select t.metadata->>'boost' into v_existing_boost
    from public.dm_wallet_transactions t
   where t.user_id=v_user_id and t.transaction_type='boost_use' and t.reference_key=p_reference_key;
  if v_existing_boost is distinct from p_boost then raise exception 'Boost reference already used for another boost'; end if;
  return jsonb_build_object('used',false,'already_used',true,'boost',p_boost,'balance',v_balance,'cost',v_cost);
 end if;
 update public.dm_wallets set balance=v_new_balance,updated_at=clock_timestamp() where user_id=v_user_id;
 return jsonb_build_object('used',true,'boost',p_boost,'cost',v_cost,'balance',v_new_balance);
end;
$function$;
revoke all on function public.dm_use_boost(text,text) from public,anon;
grant execute on function public.dm_use_boost(text,text) to authenticated;
