const AgentModule = (() => {
  function transfer() {
    const agent = DB.users[DB.currentUser];
    if (!agent || agent.role !== "agent") return setStatus("غير مصرح.");
    const targetId = (document.getElementById("targetPlayerId").value || "").trim();
    const amount = Number(document.getElementById("transferAmount").value);
    if (!targetId || !amount || amount <= 0) return setStatus("أدخل ID اللاعب والمبلغ الصافي.");
    if (agent.coins < amount) return setStatus("رصيد الوكيل غير كافٍ.");

    if (!DB.users[targetId]) DB.users[targetId] = { id: targetId, role: "player", coins: 0, gems: 0 };
    agent.coins -= amount;
    DB.users[targetId].coins += amount; // تحويل صافي بلا بونص
    logAudit(`تحويل وكيل صافي ${amount} من ${agent.id} إلى ${targetId}`);
    saveDB();
    renderShell();
    setStatus(`تم تحويل ${amount} كوينز صافية إلى ${targetId} بدون بونص.`);
  }

  return { transfer };
})();
