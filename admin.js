const AdminModule = (() => {
  function review(depId, approve) {
    const admin = DB.users[DB.currentUser];
    if (!admin || admin.role !== "admin") return;
    const dep = DB.deposits.find(d => d.id === depId);
    if (!dep || dep.status !== "pending") return;

    dep.status = approve ? "approved" : "rejected";
    if (approve && DB.users[dep.userId]) {
      DB.users[dep.userId].coins += dep.amount;
      logAudit(`اعتماد شحن ${dep.amount}$ لـ ${dep.userId} (${dep.ref})`);
      setStatus(`تم اعتماد شحن ${dep.amount}$ للحساب ${dep.userId}.`);
    } else {
      logAudit(`رفض شحن ${dep.amount}$ لـ ${dep.userId} (${dep.ref})`);
      setStatus(`تم رفض شحن ${dep.amount}$ للحساب ${dep.userId}.`);
    }
    saveDB();
    renderShell();
  }

  function render() {
    const pendingEl = document.getElementById("pendingDeposits");
    const wdEl = document.getElementById("adminWithdraws");
    if (!pendingEl || !wdEl) return;

    const pending = DB.deposits.filter(d => d.status === "pending");
    pendingEl.innerHTML = pending.length
      ? pending.map(d => `<div class="log-item"><div><strong>${d.userId}</strong> — ${d.amount}$ (${d.method}) — <code>${d.ref}</code></div><div class="row" style="margin-top:6px"><button class="ok" onclick="AdminModule.review('${d.id}',true)">موافق</button><button class="bad" onclick="AdminModule.review('${d.id}',false)">رفض</button></div></div>`).join("")
      : "لا توجد طلبات معلقة.";

    const total = DB.withdrawals.reduce((s, w) => s + w.amount, 0);
    wdEl.innerHTML = `<div style="margin-bottom:6px">إجمالي الألماس المسحوب: <strong>${total} 💎</strong></div>` +
      (DB.withdrawals.length ? DB.withdrawals.map(w => `<div class="log-item">${w.time} — <strong>${w.userId}</strong>: ${w.amount} 💎 (${w.details}) [${w.proofName}]</div>`).join("") : "لا توجد سحوبات.");
  }

  return { review, render };
})();
