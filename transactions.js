export async function loadOutgoingTransactions(supabase, actorId, limit = 25) {
  return supabase
    .from('ledger_entries')
    .select('*')
    .eq('actor_id', actorId)
    .order('created_at', { ascending: false })
    .limit(limit);
}

export async function loadIncomingTransactions(supabase, targetUserId, limit = 25) {
  return supabase
    .from('ledger_entries')
    .select('*')
    .eq('target_user_id', targetUserId)
    .order('created_at', { ascending: false })
    .limit(limit);
}

export function formatTransactionRow(entry) {
  const typeLabel = entry.entry_type === 'deposit_approved'
    ? 'شحن معتمد'
    : entry.entry_type === 'transfer'
      ? 'تحويل إداري/وكيل'
      : entry.entry_type || 'عملية';

  const amount = entry.amount_syp ?? entry.amount ?? 0;
  const dateText = entry.created_at
    ? new Date(entry.created_at).toLocaleString('ar-SY')
    : '';

  return {
    typeLabel,
    amount,
    dateText,
    note: entry.note || ''
  };
}
