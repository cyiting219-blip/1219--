<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>日幣即時匯率與消費稅計算機</title>
  <style>
    :root {
      --bg: #f4f6f9;
      --card: #ffffff;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --text: #1e293b;
      --muted: #64748b;
      --border: #e2e8f0;
      --accent-bg: #eff6ff;
      --success: #16a34a;
      --warning: #d97706;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
    }

    body {
      background-color: var(--bg);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 24px 16px;
    }

    .container {
      width: 100%;
      max-width: 460px;
      background: var(--card);
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
      padding: 24px;
    }

    h1 {
      font-size: 1.35rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 16px;
    }

    /* 匯率狀態列 */
    .rate-box {
      background: var(--accent-bg);
      border: 1px solid #bfdbfe;
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 20px;
    }

    .rate-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }

    .rate-value {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--primary);
    }

    .refresh-btn {
      background: #ffffff;
      color: var(--primary);
      border: 1px solid #bfdbfe;
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .refresh-btn:hover {
      background: var(--primary);
      color: #ffffff;
    }

    .refresh-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .rate-meta {
      font-size: 0.78rem;
      color: var(--muted);
      line-height: 1.5;
    }

    .status-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--success);
      margin-right: 5px;
      vertical-align: middle;
    }

    .status-dot.offline {
      background: var(--warning);
    }

    /* 模式與稅率切換 */
    .section-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 8px;
      display: block;
    }

    .segmented {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 16px;
    }

    .segmented.three {
      grid-template-columns: 1fr 1fr 1fr;
    }

    .seg-btn {
      padding: 10px 8px;
      border: 1.5px solid var(--border);
      background: #ffffff;
      border-radius: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text);
      cursor: pointer;
      transition: all 0.15s;
      text-align: center;
    }

    .seg-btn span {
      display: block;
      font-size: 0.72rem;
      font-weight: 400;
      color: var(--muted);
      margin-top: 2px;
    }

    .seg-btn.active {
      border-color: var(--primary);
      background: var(--accent-bg);
      color: var(--primary);
    }

    .seg-btn.active span {
      color: var(--primary);
    }

    /* 金額輸入區 */
    .input-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 20px;
    }

    .input-group label {
      display: block;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 6px;
    }

    .input-wrap {
      position: relative;
    }

    .input-wrap .symbol {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-weight: 700;
      color: var(--muted);
    }

    .input-wrap input {
      width: 100%;
      padding: 12px 12px 12px 30px;
      font-size: 1.1rem;
      font-weight: 600;
      border: 1.5px solid var(--border);
      border-radius: 12px;
      outline: none;
      transition: border-color 0.2s;
    }

    .input-wrap input:focus {
      border-color: var(--primary);
    }

    /* 計算結果卡片 */
    .result-card {
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
    }

    .result-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding: 8px 0;
      border-bottom: 1px dashed var(--border);
    }

    .result-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .result-row.highlight {
      padding-top: 12px;
    }

    .result-label {
      font-size: 0.9rem;
      color: var(--muted);
    }

    .result-row.highlight .result-label {
      font-weight: 700;
      color: var(--text);
      font-size: 1rem;
    }

    .result-values {
      text-align: right;
    }

    .val-jpy {
      font-size: 1rem;
      font-weight: 700;
      color: var(--text);
    }

    .val-twd {
      font-size: 0.85rem;
      color: var(--muted);
      margin-top: 2px;
    }

    .result-row.highlight .val-jpy {
      font-size: 1.25rem;
      color: var(--primary);
    }

    .result-row.highlight .val-twd {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text);
    }

    .schedule-note {
      margin-top: 16px;
      text-align: center;
      font-size: 0.75rem;
      color: var(--muted);
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🇯🇵 日幣即時匯率 & 消費稅計算機</h1>

    <!-- 匯率資訊區 -->
    <div class="rate-box">
      <div class="rate-top">
        <div class="rate-value" id="rateDisplay">1 JPY ≈ -- TWD</div>
        <button class="refresh-btn" id="manualRefreshBtn">立即更新</button>
      </div>
      <div class="rate-meta">
        <div>
          <span class="status-dot" id="statusDot"></span>
          <span id="statusText">正在檢查匯率排程...</span>
        </div>
        <div id="nextSlotText">下次排程更新：計算中...</div>
      </div>
    </div>

    <!-- 計算模式 -->
    <span class="section-label">1. 選擇標價模式</span>
    <div class="segmented" id="modeGroup">
      <button class="seg-btn active" data-mode="add">
        未稅 → 含稅
        <span>標價為「税抜」</span>
      </button>
      <button class="seg-btn" data-mode="extract">
        含稅 → 未稅
        <span>標價為「税込」/ 退稅</span>
      </button>
    </div>

    <!-- 日本消費稅率 -->
    <span class="section-label">2. 選擇日本消費稅率</span>
    <div class="segmented three" id="taxGroup">
      <button class="seg-btn active" data-tax="10">
        10%
        <span>一般消費</span>
      </button>
      <button class="seg-btn" data-tax="8">
        8%
        <span>食品外帶</span>
      </button>
      <button class="seg-btn" data-tax="0">
        0%
        <span>免稅</span>
      </button>
    </div>

    <!-- 金額輸入 -->
    <div class="input-grid">
      <div class="input-group">
        <label for="inputJpy" id="jpyLabel">輸入日幣（未稅）</label>
        <div class="input-wrap">
          <span class="symbol">¥</span>
          <input type="number" id="inputJpy" placeholder="1000" min="0" step="any" inputmode="decimal" />
        </div>
      </div>
      <div class="input-group">
        <label for="inputTwd" id="twdLabel">或輸入台幣（未稅）</label>
        <div class="input-wrap">
          <span class="symbol">$</span>
          <input type="number" id="inputTwd" placeholder="0" min="0" step="any" inputmode="decimal" />
        </div>
      </div>
    </div>

    <!-- 計算結果 -->
    <div class="result-card">
      <div class="result-row">
        <div class="result-label">未稅金額</div>
        <div class="result-values">
          <div class="val-jpy" id="resBaseJpy">¥ 0</div>
          <div class="val-twd" id="resBaseTwd">NT$ 0</div>
        </div>
      </div>
      <div class="result-row">
        <div class="result-label" id="taxResultLabel">消費稅額 (10%)</div>
        <div class="result-values">
          <div class="val-jpy" id="resTaxJpy">¥ 0</div>
          <div class="val-twd" id="resTaxTwd">NT$ 0</div>
        </div>
      </div>
      <div class="result-row highlight">
        <div class="result-label">含稅總額</div>
        <div class="result-values">
          <div class="val-jpy" id="resTotalJpy">¥ 0</div>
          <div class="val-twd" id="resTotalTwd">NT$ 0</div>
        </div>
      </div>
    </div>

    <div class="schedule-note">
      排程設定：每日白天 12 小時內固定更新 5 次（08:00、11:00、14:00、17:00、20:00）
    </div>
  </div>

  <script>
    // ================= 設定區 =================
    const API_KEY = "e16d841cf6241dcf5475f70d";
    const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/JPY`;
    const CACHE_KEY = "jpy_twd_rate_cache_v1";
    const FALLBACK_RATE = 0.215; // 離線備用匯率

    // 白天 12 小時內固定 5 個抓取整點（08:00 ~ 20:00，每 3 小時一次）
    const DAYTIME_SLOTS = [8, 11, 14, 17, 20];

    // ================= 狀態區 =================
    let currentRate = FALLBACK_RATE;
    let calcMode = "add"; // "add" (未稅->含稅) | "extract" (含稅->未稅)
    let taxRate = 10;     // 10 | 8 | 0
    let lastEdited = "jpy";

    // DOM 元素
    const rateDisplay = document.getElementById("rateDisplay");
    const statusDot = document.getElementById("statusDot");
    const statusText = document.getElementById("statusText");
    const nextSlotText = document.getElementById("nextSlotText");
    const manualRefreshBtn = document.getElementById("manualRefreshBtn");
    const inputJpy = document.getElementById("inputJpy");
    const inputTwd = document.getElementById("inputTwd");
    const jpyLabel = document.getElementById("jpyLabel");
    const twdLabel = document.getElementById("twdLabel");
    const taxResultLabel = document.getElementById("taxResultLabel");

    const resBaseJpy = document.getElementById("resBaseJpy");
    const resBaseTwd = document.getElementById("resBaseTwd");
    const resTaxJpy = document.getElementById("resTaxJpy");
    const resTaxTwd = document.getElementById("resTaxTwd");
    const resTotalJpy = document.getElementById("resTotalJpy");
    const resTotalTwd = document.getElementById("resTotalTwd");

    // ================= 時段排程工具 =================
    function formatLocalDate(date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function formatTime(date) {
      const h = String(date.getHours()).padStart(2, "0");
      const m = String(date.getMinutes()).padStart(2, "0");
      return `${h}:${m}`;
    }

    // 計算目前所屬的排程時段 ID 與下一個抓取時段
    function getSlotInfo(now = new Date()) {
      const hour = now.getHours();
      const todayStr = formatLocalDate(now);

      // 凌晨 00:00 ~ 07:59：沿用前一天 20:00 的時段，不主動抓取
      if (hour < DAYTIME_SLOTS[0]) {
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        return {
          activeSlotId: `${formatLocalDate(yesterday)}_20`,
          nextSlotLabel: `今日 ${String(DAYTIME_SLOTS[0]).padStart(2, "0")}:00`
        };
      }

      // 找出目前時間已過或正處於的最新白天時段
      let activeHour = DAYTIME_SLOTS[0];
      let nextHour = null;

      for (let i = 0; i < DAYTIME_SLOTS.length; i++) {
        if (hour >= DAYTIME_SLOTS[i]) {
          activeHour = DAYTIME_SLOTS[i];
          nextHour = DAYTIME_SLOTS[i + 1] ?? null;
        }
      }

      const nextSlotLabel = nextHour !== null
        ? `今日 ${String(nextHour).padStart(2, "0")}:00`
        : `明日 ${String(DAYTIME_SLOTS[0]).padStart(2, "0")}:00`;

      return {
        activeSlotId: `${todayStr}_${String(activeHour).padStart(2, "0")}`,
        nextSlotLabel
      };
    }

    function loadCache() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    }

    function saveCache(data) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        console.warn("無法寫入 localStorage：", e);
      }
    }

    // ================= 抓取匯率 =================
    async function fetchRate(slotId, isManual = false) {
      manualRefreshBtn.disabled = true;
      statusText.textContent = "正在更新最新匯率...";

      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        if (json.result !== "success" || !json.conversion_rates?.TWD) {
          throw new Error(json["error-type"] || "API 回傳格式錯誤");
        }

        const rate = json.conversion_rates.TWD;
        const now = new Date();
        const cacheData = {
          rate,
          slotId,
          fetchedAt: now.toISOString()
        };

        currentRate = rate;
        saveCache(cacheData);
        updateRateUI(cacheData, true, isManual ? "手動更新完成" : "已依排程更新");
        calculate();
      } catch (err) {
        console.error("匯率抓取失敗：", err);
        const cache = loadCache();
        if (cache?.rate) {
          currentRate = cache.rate;
          updateRateUI(cache, false, "連線失敗，使用快取匯率");
        } else {
          currentRate = FALLBACK_RATE;
          rateDisplay.textContent = `1 JPY ≈ ${currentRate.toFixed(4)} TWD`;
          statusDot.classList.add("offline");
          statusText.textContent = "連線失敗，目前使用備用匯率";
        }
        calculate();
      } finally {
        manualRefreshBtn.disabled = false;
      }
    }

    function updateRateUI(cacheData, isOnline, prefixText) {
      const fetchedDate = new Date(cacheData.fetchedAt);
      const slotInfo = getSlotInfo();
      rateDisplay.textContent = `1 JPY ≈ ${cacheData.rate.toFixed(4)} TWD`;
      statusDot.classList.toggle("offline", !isOnline);
      statusText.textContent = `${prefixText}（${formatLocalDate(fetchedDate)} ${formatTime(fetchedDate)}）`;
      nextSlotText.textContent = `下次排程更新：${slotInfo.nextSlotLabel}`;
    }

    // 檢查是否需要依排程更新
    function checkScheduleAndSync() {
      const slotInfo = getSlotInfo();
      nextSlotText.textContent = `下次排程更新：${slotInfo.nextSlotLabel}`;
      const cache = loadCache();

      if (cache?.rate) {
        currentRate = cache.rate;
        updateRateUI(cache, true, "使用本時段快取");
        calculate();
      }

      // 沒有快取，或已進入新的白天時段 -> 觸發 API 抓取
      if (!cache || cache.slotId !== slotInfo.activeSlotId) {
        fetchRate(slotInfo.activeSlotId, false);
      }
    }

    // ================= 計算邏輯 =================
    function formatNum(num, decimals = 0) {
      return Number(num).toLocaleString("zh-TW", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }

    function calculate() {
      let inputAmountJpy = 0;

      if (lastEdited === "jpy") {
        const val = parseFloat(inputJpy.value);
        if (!isNaN(val) && val >= 0) {
          inputAmountJpy = val;
          inputTwd.value = val === 0 ? "" : (val * currentRate).toFixed(1);
        } else {
          inputTwd.value = "";
        }
      } else {
        const val = parseFloat(inputTwd.value);
        if (!isNaN(val) && val >= 0) {
          inputAmountJpy = val / currentRate;
          inputJpy.value = val === 0 ? "" : Math.round(inputAmountJpy);
        } else {
          inputJpy.value = "";
        }
      }

      let baseJpy = 0;
      let taxJpy = 0;
      let totalJpy = 0;

      if (calcMode === "add") {
        baseJpy = inputAmountJpy;
        taxJpy = baseJpy * (taxRate / 100);
        totalJpy = baseJpy + taxJpy;
      } else {
        totalJpy = inputAmountJpy;
        baseJpy = totalJpy / (1 + taxRate / 100);
        taxJpy = totalJpy - baseJpy;
      }

      resBaseJpy.textContent = `¥ ${formatNum(Math.round(baseJpy))}`;
      resBaseTwd.textContent = `NT$ ${formatNum(Math.round(baseJpy * currentRate))}`;

      resTaxJpy.textContent = `¥ ${formatNum(Math.round(taxJpy))}`;
      resTaxTwd.textContent = `NT$ ${formatNum(Math.round(taxJpy * currentRate))}`;

      resTotalJpy.textContent = `¥ ${formatNum(Math.round(totalJpy))}`;
      resTotalTwd.textContent = `NT$ ${formatNum(Math.round(totalJpy * currentRate))}`;
    }

    function updateLabels() {
      const modeText = calcMode === "add" ? "未稅" : "含稅";
      jpyLabel.textContent = `輸入日幣（${modeText}）`;
      twdLabel.textContent = `或輸入台幣（${modeText}）`;
      taxResultLabel.textContent = calcMode === "add"
        ? `消費稅額 (${taxRate}%)`
        : `內含稅額 / 退稅參考 (${taxRate}%)`;
    }

    // ================= 事件監聽 =================
    document.getElementById("modeGroup").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      document.querySelectorAll("#modeGroup .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      calcMode = btn.dataset.mode;
      updateLabels();
      calculate();
    });

    document.getElementById("taxGroup").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      document.querySelectorAll("#taxGroup .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      taxRate = Number(btn.dataset.tax);
      updateLabels();
      calculate();
    });

    inputJpy.addEventListener("input", () => {
      lastEdited = "jpy";
      calculate();
    });

    inputTwd.addEventListener("input", () => {
      lastEdited = "twd";
      calculate();
    });

    manualRefreshBtn.addEventListener("click", () => {
      const slotInfo = getSlotInfo();
      fetchRate(slotInfo.activeSlotId, true);
    });

    // ================= 初始化 =================
    updateLabels();
    checkScheduleAndSync();

    // 若網頁一直開著，每分鐘檢查一次是否跨入新的白天排程時段
    setInterval(checkScheduleAndSync, 60 * 1000);
  </script>
</body>
</html>

