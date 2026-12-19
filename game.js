export const GAMES_LIST = [
  { id: 'slots', name: 'سلوت', icon: '🎰' },
  { id: 'cleopatra', name: 'كليوباترا', icon: '👑' },
  { id: 'fishing', name: 'صيد السمك', icon: '🐟' },
  { id: 'cars', name: 'السيارات', icon: '🏎️' }
];

export async function loadLiveWinners(supabase, tickerEl, limit = 5) {
  const { data, error } = await supabase
    .from('live_winners')
    .select('*')
    .order('id', { ascending: false })
    .limit(limit);

  if (error || !data || !data.length) return;

  tickerEl.textContent =
    '🏆 ' +
    data
      .map((w) => `${w.player_name} ربح ${w.win_amount} في ${w.game_name}`)
      .join(' • ');
}

export function previewGameSpin(gameName, betAmount) {
  const bet = Number(betAmount) || 0;
  if (bet <= 0) {
    return { ok: false, message: 'أدخل قيمة رهان صحيحة.' };
  }

  return {
    ok: true,
    message: `تم تحضير جولة ${gameName} برهان ${bet} — بانتظار ربط دالة الدوران 40/60 على السيرفر.`
  };
}
