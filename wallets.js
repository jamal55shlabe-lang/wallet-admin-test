export async function fetchWalletProfile(supabase, userId) {
  return supabase
    .from('profiles')
    .select('id, display_id, full_name, role, badge_label, badge_color, coins_balance, diamonds_balance, is_banned')
    .eq('id', userId)
    .single();
}

export async function createDepositRequest(supabase, payload) {
  const { userId, amountSyp, method, referenceNo, proofImageUrl } = payload;
  const cleanMethod = String(method || 'SHAM_CASH').trim();
  const cleanRef = String(referenceNo || '').trim();

  return supabase.from('deposit_requests').insert({
    user_id: userId,
    amount_syp: Number(amountSyp),
    method: cleanMethod,
    reference_no: cleanRef,
    proof_image_url: (proofImageUrl || '').trim() || 'https://example.com/proof.jpg',
    receipt_fingerprint: `${cleanMethod}_${cleanRef}`
  });
}

export async function fetchUserNotifications(supabase, userId, limit = 15) {
  return supabase
    .from('user_notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
}
