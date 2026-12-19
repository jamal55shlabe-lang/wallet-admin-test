const WalletModule = (() => {
  const ADDRESSES = {
    "USDT-TRC20": "TMcCwQT1efKyemptLtrcp8xTrbhGuT1dzh",
    "شام كاش": "019d74f6f7fa7a74f863041647495fc8"
  };

  function getAddress(method) {
    return ADDRESSES[method] || "";
  }

  function render() {
    const sel = document.getElementById("depositMethod");
    const out = document.getElementById("adminWalletAddr");
    if (sel && out) out.textContent = getAddress(sel.value);
  }

  function copy() {
    const addr = document.getElementById("adminWalletAddr").textContent;
    navigator.clipboard?.writeText(addr).catch(() => {});
    setStatus("تم نسخ عنوان محفظة الإدارة.");
  }

  return { ADDRESSES, getAddress, render, copy };
})();
