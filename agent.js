export async function findProfileByDisplayId(supabase, displayId) {
  return supabase
    .from('profiles')
    .select('id, display_id, full_name, role, coins_balance, diamonds_balance, is_banned')
    .eq('display_id', Number(displayId))
    .maybeSingle();
}

export async function transferCoinsExclusive(supabase, actorId, targetUserId, amount) {
  if (actorId === targetUserId) {
    return { data: null, error: { message: 'يُمنع الشحن للنفس بشكل نهائي.' } };
  }

  return supabase.rpc('admin_or_agent_transfer', {
    p_actor_id: actorId,
    p_target_user_id: targetUserId,
    p_amount: Number(amount)
  });
}

export async function loadAgentLedger(supabase, actorId, limit = 20) {
  return supabase
    .from('ledger_entries')
    .select('*')
    .eq('actor_id', actorId)
    .order('created_at', { ascending: false })
    .limit(limit);
}
