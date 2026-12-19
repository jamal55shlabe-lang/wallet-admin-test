const GameModule = (() => {
  const SYMBOLS = ["🍒", "🍋", "🔔", "💎", "7️⃣"];

  function spin() {
    const u = DB.users[DB.currentUser];
    if (!u) return;
    const bet = Number(document.getElementById("betSelect").value);
    if (u.role !== "admin" && u.coins < bet) return setStatus("رصيد الكوينز غير كافٍ.");
    if (u.role !== "admin") u.coins -= bet;

    const r = [0, 1, 2].map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    document.getElementById("r1").textContent = r[0];
    document.getElementById("r2").textContent = r[1];
    document.getElementById("r3").textContent = r[2];

    const win = (r[0] === r[1] && r[1] === r[2]) || r.filter(x => x === "💎").length >= 2;
    if (win) {
      const gross = bet * 3;
      const playerGems = Math.floor(gross * 0.30);
      const pileShare = gross - playerGems;
      DB.pileUp += pileShare;
      if (u.role !== "admin") u.gems += playerGems;
      logAudit(`ربح ${u.id}: +${playerGems} 💎 (30%) | صندوق +${pileShare} (70%)`);
      setStatus(`مبروك! ربحت ${playerGems} ألماس (30%) و${pileShare} (70%) للصندوق.`);
    } else {
      const pileShare = Math.floor(bet * 0.70);
      DB.pileUp += pileShare;
      logAudit(`لعب ${u.id} رهان ${bet} | صندوق +${pileShare}`);
      setStatus(`حظاً أوفر. تم دعم الصندوق بـ ${pileShare}.`);
    }
    saveDB();
    renderShell();
  }

  return { spin };
})();
