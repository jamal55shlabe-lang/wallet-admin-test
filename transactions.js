const TxModule = (() => {
  function submitDeposit() {
    const u = DB.users[DB.currentUser];
    if (!u) return;
    const amount = Number(document.getElementById("packSelect").value);
    const method = document.getElementById("depositMethod").value;
    const ref = (document.getElementById("txRefInput").value || "").trim();
    if (!ref) return setStatus("أدخل رقم الإشعار.");

    const key = `${method}::${ref}`.toLowerCase();
    if (DB.usedRefs.includes(key)) return setStatus("مرفوض: رقم الإشعار مستخدم مسبقاً.");

    DB.usedRefs.push(key);
    DB.deposits.unshift({ id: "DEP-" + Date.now(), userId: u.id, amount, method, ref, status: "pending", time: new Date().toLocaleString("ar-SY") });
    logAudit(`إيداع معلق ${amount}$ (${method}) من ${u.id} [${ref}]`);
    document.getElementById("txRefInput").value = "";
    saveDB();
    renderShell();
    setStatus("تم إرسال طلب الشحن بانتظار اعتماد الأدمن.");
  }

  function toggleWithdraw() {
    const t = document.getElementById("withdrawType").value;
    document.getElementById("privateWithdrawFields").classList.toggle("hidden", t !== "private");
    document.getElementById("agentWithdrawFields").classList.toggle("hidden", t !== "agent");
  }

  function submitWithdraw() {
    const u = DB.users[DB.currentUser];
    if (!u || u.role === "admin") return setStatus("السحب غير متاح للأدمن.");
    const type = document.getElementById("withdrawType").value;
    const amount = Number(document.getElementById("withdrawAmount").value);
    if (!amount || amount <= 0) return setStatus("أدخل كمية ألماس صحيحة.");
    if (u.gems < amount) return setStatus("رصيد الألماس غير كافٍ.");

    const fileInput = document.getElementById("withdrawProof");
    const file = fileInput.files && fileInput.files[0];

    const finish = (proofName) => {
      u.gems -= amount;
      let details = "";
      if (type === "private") {
        const method = document.getElementById("withdrawMethod").value;
        const wallet = (document.getElementById("withdrawWallet").value || "").trim();
        const link = (document.getElementById("withdrawLink").value || "").trim();
        if (!wallet) return setStatus("أدخل المحفظة أو حساب شام كاش.");
        details = `خاص (${method}) -> ${wallet}${link ? " | " + link : ""}`;
      } else {
        const agentId = (document.getElementById("withdrawAgentId").value || "222").trim();
        if (DB.users[agentId]) DB.users[agentId].gems += amount;
        details = `وكيل -> ${agentId}`;
      }
      DB.withdrawals.unshift({ userId: u.id, amount, details, proofName: proofName || "بدون صورة", time: new Date().toLocaleString("ar-SY") });
      logAudit(`سحب ${amount} 💎 من ${u.id} (${details})`);
      document.getElementById("withdrawAmount").value = "";
      fileInput.value = "";
      saveDB();
      renderShell();
      setStatus("تم تسجيل السحب وخصم الألماس.");
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => finish(file.name);
      reader.readAsDataURL(file);
    } else finish("");
  }

  return { submitDeposit, toggleWithdraw, submitWithdraw };
})();
