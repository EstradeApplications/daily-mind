-- DAILY MIND — consultation sécurisée de l'historique des jetons
-- À exécuter dans Supabase > SQL Editor après les migrations de l'économie virtuelle.
-- Lecture limitée au compte authentifié ; aucun accès direct aux tables n'est ouvert au client.
create or replace function public.dm_get_wallet_history(
  p_limit integer default 30,
  p_offset integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_limit integer := greatest(1, least(coalesce(p_limit, 30), 50));
  v_offset integer := greatest(0, least(coalesce(p_offset, 0), 10000));
  v_rows jsonb;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', q.id,
        'transaction_type', q.transaction_type,
        'amount', q.amount,
        'balance_after', q.balance_after,
        'metadata', q.metadata,
        'created_at', q.created_at,
        'reference_key', q.reference_key
      ) order by q.created_at desc, q.id desc
    ),
    '[]'::jsonb
  )
  into v_rows
  from (
    select t.id, t.transaction_type, t.amount, t.balance_after,
           t.metadata, t.created_at, t.reference_key
      from public.dm_wallet_transactions t
     where t.user_id = v_user_id
     order by t.created_at desc, t.id desc
     limit v_limit offset v_offset
  ) q;

  return v_rows;
end;
$function$;

revoke all on function public.dm_get_wallet_history(integer, integer) from public, anon;
grant execute on function public.dm_get_wallet_history(integer, integer) to authenticated;
