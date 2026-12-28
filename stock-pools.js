/*
 * 盘眼股票池与资金偏好模型
 * - 我的股票池：手工维护
 * - 系统模型：只统计二板及以上、次日一晋一断的可验证卡位
 * - 我的模型：按日期录入模型选出的股票、倾向和理由
 */
(function initializePanEyeStockPools() {
  const app = document.getElementById("stockPoolsApp");
  if (!app) return;

  const STORAGE_KEY = "pan-eye-stock-pools-v1";
  const SYNC_API = `${String(window.PAN_EYE_REFRESH_API || "").replace(/\/+$/, "")}/pools`;
  const IS_FILE_PREVIEW = window.location.protocol === "file:";
  const MODEL_DATA = window.POOL_MODEL_DATA || { events: [], generatedFrom: {} };
  const DYNAMIC_DATA = window.STOCK_POOL_DATA || null;
  const DEFAULT_POOL_ID = "my-three";
  let state = loadState();
  let selectedId = "dynamic:broken";
  let selectedBrokenDate = null;
  let syncKey = null;
  let syncTimer = null;

  function defaultState() {
    return {
      version: 1,
      pools: [
        {
          id: DEFAULT_POOL_ID,
          name: "我的三板组",
          description: "由我维护的三板观察池；系统会核对市场当前三板股票并主动提示。",
          stocks: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ],
      models: [],
      orders: {},
      sync: { enabled: false, syncId: "" }
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || !Array.isArray(saved.pools)) return defaultState();
      if (!saved.pools.some((pool) => pool.id === DEFAULT_POOL_ID)) {
        saved.pools.unshift(defaultState().pools[0]);
      }
      saved.models = Array.isArray(saved.models) ? saved.models : [];
      saved.orders = saved.orders && typeof saved.orders === "object" ? saved.orders : {};
      saved.sync = saved.sync && typeof saved.sync === "object"
        ? { enabled: Boolean(saved.sync.enabled), syncId: String(saved.sync.syncId || "") }
        : { enabled: false, syncId: "" };
      return saved;
    } catch {
      return defaultState();
    }
  }

  function persist(options = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    render();
    if (options.sync !== false && state.sync.enabled && syncKey) {
      window.clearTimeout(syncTimer);
      syncTimer = window.setTimeout(() => pushOnline().catch(() => {}), 350);
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeKey(value) {
    return String(value || "").normalize("NFKC").replace(/\s+/g, "").toUpperCase();
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function percent(value) {
    if (value == null || Number.isNaN(Number(value))) return "—";
    const number = Number(value);
    return `${number > 0 ? "+" : ""}${number.toFixed(2)}%`;
  }

  function stockMatches(entry, stock) {
    const leftName = normalizeKey(entry.name);
    const rightNames = [stock.name, stock.displayName, stock.currentName].filter(Boolean).map(normalizeKey);
    const leftCode = normalizeKey(entry.code || "");
    const rightCode = normalizeKey(stock.code || "");
    return (leftCode && rightCode && leftCode === rightCode) || rightNames.includes(leftName);
  }

  function currentMarketStocks() {
    const map = new Map();
    for (const stock of window.SCREEN_DATA?.candidates || []) {
      const atlas = window.PAN_EYE_ATLAS_QUERY?.lookup(stock) || {};
      map.set(stock.name, {
        name: stock.name,
        code: stock.code || "",
        boardHeight: stock.boardHeight,
        price: stock.price,
        changePercent: stock.changePercent,
        floatMarketCapYi: stock.floatMarketCapYi,
        region: atlas.currentRegion || "未分类",
        themes: atlas.currentThemes || []
      });
    }
    for (const level of window.REVIEW_DATA?.ladder || []) {
      for (const stock of level.stocks || []) {
        if (!map.has(stock.name)) {
          const atlas = window.PAN_EYE_ATLAS_QUERY?.lookup(stock.name) || {};
          map.set(stock.name, {
            name: stock.name,
            code: atlas.dailyStock?.code || atlas.records?.[0]?.code || "",
            boardHeight: level.level,
            price: null,
            changePercent: null,
            floatMarketCapYi: null,
            region: atlas.currentRegion || "未分类",
            themes: atlas.currentThemes || []
          });
        }
      }
    }
    return map;
  }

  function modelStats(name, levelFilter = null) {
    const key = normalizeKey(name);
    const wins = [];
    const losses = [];
    for (const event of MODEL_DATA.events || []) {
      if (levelFilter != null && Number(event.level) !== Number(levelFilter)) continue;
      if (normalizeKey(event.winner) === key) wins.push(event);
      if (normalizeKey(event.loser) === key) losses.push(event);
    }
    const total = wins.length + losses.length;
    const rate = total ? wins.length / total : 0;
    const net = wins.length - losses.length;
    const highestCaptureWins = wins.filter((event) => event.capturedMarketHigh);
    const confirmedByHighestCapture = highestCaptureWins.length > 0;
    let level = "样本不足";
    let tone = "muted";
    if (confirmedByHighestCapture) {
      level = "强倾向";
      tone = "strong";
    } else if (total >= 3 && net >= 2 && rate >= 0.65) {
      level = "强倾向";
      tone = "strong";
    } else if (total >= 2 && net >= 1 && rate > 0.5) {
      level = "有倾向";
      tone = "positive";
    } else if (total >= 2 && rate === 0.5) {
      level = "均衡";
      tone = "balanced";
    } else if (total >= 3 && net <= -2 && rate <= 0.35) {
      level = "明显被压制";
      tone = "weak";
    } else if (total >= 2 && rate < 0.5) {
      level = "偏弱";
      tone = "weak";
    }
    const latest = [...wins, ...losses].sort((a, b) => String(b.date).localeCompare(String(a.date)))[0] || null;
    return {
      name,
      wins,
      losses,
      total,
      rate,
      net,
      highestCaptureWins,
      confirmedByHighestCapture,
      level,
      tone,
      latest
    };
  }

  function modelPoolStocks(kind) {
    const levelFilter = kind === "model:two-to-three"
      ? 2
      : kind === "model:three-to-four"
        ? 3
        : null;
    const names = [...new Set((MODEL_DATA.events || [])
      .filter((event) => levelFilter == null || Number(event.level) === levelFilter)
      .flatMap((event) => [event.winner, event.loser]))];
    const stats = names.map((name) => modelStats(name, levelFilter));
    if (kind === "model:strong") {
      return stats.filter((item) => item.level === "强倾向");
    }
    return stats.filter((item) => ["强倾向", "有倾向"].includes(item.level));
  }

  function allKnownStocks() {
    const map = currentMarketStocks();
    return [...map.values()].sort((a, b) =>
      (b.boardHeight || 0) - (a.boardHeight || 0) ||
      a.name.localeCompare(b.name, "zh-CN")
    );
  }

  function findPool(id) {
    return state.pools.find((pool) => pool.id === id) || null;
  }

  function findUserModel(id) {
    return state.models.find((model) => `user:${model.id}` === id) || null;
  }

  function hasStock(pool, stock) {
    return pool.stocks.some((entry) => stockMatches(entry, stock));
  }

  function addStockToPool(poolId, stock, source = "manual") {
    const pool = findPool(poolId);
    if (!pool || !stock?.name || hasStock(pool, stock)) return false;
    pool.stocks.push({
      name: stock.name,
      code: stock.code || window.PAN_EYE_ATLAS_QUERY?.lookup(stock)?.dailyStock?.code || "",
      source,
      addedAt: new Date().toISOString()
    });
    pool.updatedAt = new Date().toISOString();
    persist();
    return true;
  }

  function removeStockFromPool(poolId, stock) {
    const pool = findPool(poolId);
    if (!pool) return false;
    const before = pool.stocks.length;
    pool.stocks = pool.stocks.filter((entry) => !stockMatches(entry, stock));
    if (pool.stocks.length !== before) {
      pool.updatedAt = new Date().toISOString();
      persist();
      return true;
    }
    return false;
  }

  function currentBadge(info) {
    if (!info) return '<span class="pool-status is-muted">当前行情未收录</span>';
    if (Number(info.boardHeight) >= 2) {
      return `<span class="pool-status is-positive">${escapeHtml(info.boardHeight)}板</span>`;
    }
    return '<span class="pool-status is-muted">当前非连板</span>';
  }

  function tendencyBadge(stats) {
    return `<span class="pool-tendency is-${escapeHtml(stats.tone)}">${escapeHtml(stats.level)}</span>`;
  }

  function renderEvidence(stats) {
    const rows = [
      ...stats.wins.map((event) => ({ ...event, result: "胜" })),
      ...stats.losses.map((event) => ({ ...event, result: "负" }))
    ].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 12);
    if (!rows.length) return '<p class="pool-evidence-empty">暂无卡位交锋记录。</p>';
    return `<div class="pool-evidence-list">${rows.map((event) =>
      `<span class="is-${event.result === "胜" ? "win" : "loss"}">${escapeHtml(event.date)} · ${escapeHtml(event.level)}板组 · ${event.result} ${escapeHtml(event.result === "胜" ? event.loser : event.winner)}${event.result === "胜" && event.capturedMarketHigh ? " · 抢占市场最高标" : ""}</span>`
    ).join("")}</div>`;
  }

  function renderStockRows(entries, options = {}) {
    const market = currentMarketStocks();
    if (!entries.length) {
      return `<div class="pool-empty"><strong>${escapeHtml(options.emptyTitle || "股票池还是空的")}</strong><p>${escapeHtml(options.emptyText || "可以从市场核对或统一样情中加入股票。")}</p></div>`;
    }
    const sorted = [...entries].sort((a, b) => {
      const ai = market.get(a.name);
      const bi = market.get(b.name);
      return (bi?.boardHeight || 0) - (ai?.boardHeight || 0) || a.name.localeCompare(b.name, "zh-CN");
    });
    return `
      <div class="pool-table">
        <div class="pool-table-head">
          <span>股票</span><span>当前状态</span><span>行情</span><span>地域 / 当前题材</span><span>卡位记忆</span><span>操作</span>
        </div>
        ${sorted.map((entry) => {
          const stats = modelStats(entry.name);
          const info = market.get(entry.name) || null;
          const themes = (info?.themes || window.PAN_EYE_ATLAS_QUERY?.lookup(entry.name)?.currentThemes || []).join(" / ");
          const evidenceId = `pool-evidence-${uid("e")}`;
          return `
            <article class="pool-row" data-pool-stock="${escapeHtml(entry.name)}">
              <div class="pool-stock-name">
                <button type="button" data-pool-open-stock="${escapeHtml(entry.name)}">
                  <strong>${escapeHtml(entry.name)}</strong><code>${escapeHtml(entry.code || info?.code || "")}</code>
                </button>
                ${entry.source === "ai" ? '<small>AI 提示后加入</small>' : ""}
              </div>
              <div>${currentBadge(info)}</div>
              <div class="pool-quote">
                <strong>${info?.price == null ? "—" : escapeHtml(info.price)}</strong>
                <small>${percent(info?.changePercent)}</small>
              </div>
              <div class="pool-tags">
                <span>${escapeHtml(info?.region || "地域待补充")}</span>
                <small>${escapeHtml(themes || "题材待补充")}</small>
              </div>
              <div class="pool-model-cell">
                ${tendencyBadge(stats)}
                <small>${stats.wins.length}胜 ${stats.losses.length}负${stats.total ? ` · ${Math.round(stats.rate * 100)}%` : ""}</small>
                ${stats.confirmedByHighestCapture ? '<small class="pool-highest-note">最高标卡位 · 一次确认</small>' : ""}
                <button class="pool-evidence-toggle" type="button" data-pool-evidence-toggle="${escapeHtml(evidenceId)}">证据</button>
                <div class="pool-evidence" id="${escapeHtml(evidenceId)}" hidden>${renderEvidence(stats)}</div>
              </div>
              <div class="pool-row-actions">
                ${options.readOnly
                  ? '<span class="pool-auto-label">模型自动</span>'
                  : `<button type="button" data-pool-remove="${escapeHtml(entry.name)}">移出</button>`}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function dynamicBrokenGroups() {
    return Array.isArray(DYNAMIC_DATA?.brokenGroups) ? DYNAMIC_DATA.brokenGroups : [];
  }

  function brokenStockOrder(date) {
    const group = dynamicBrokenGroups().find((item) => item.date === date);
    const stocks = Array.isArray(group?.stocks) ? group.stocks : [];
    const byCode = new Map(stocks.map((stock) => [String(stock.code), stock]));
    const saved = Array.isArray(state.orders?.[date]) ? state.orders[date] : [];
    const ordered = [];
    const seen = new Set();
    for (const code of saved) {
      const key = String(code);
      if (!seen.has(key) && byCode.has(key)) {
        ordered.push(byCode.get(key));
        seen.add(key);
      }
    }
    for (const stock of stocks) {
      const key = String(stock.code);
      if (!seen.has(key)) {
        ordered.push(stock);
        seen.add(key);
      }
    }
    return ordered;
  }

  function moveBrokenStock(date, code, direction) {
    const order = brokenStockOrder(date).map((stock) => String(stock.code));
    const index = order.indexOf(String(code));
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    state.orders = state.orders && typeof state.orders === "object" ? state.orders : {};
    state.orders[date] = order;
    persist();
  }

  function shortDate(date) {
    return date ? date.slice(5).replace("-", ".") : "—";
  }

  function renderBrokenStockRows(date, stocks) {
    if (!stocks.length) {
      const tradingDates = Array.isArray(DYNAMIC_DATA?.tradingDates) ? DYNAMIC_DATA.tradingDates : [];
      const latest = tradingDates[tradingDates.length - 1];
      const message = date === latest
        ? "今天上板的股票还没有断板，后续断板后会进入这一组；上板日满 5 个交易日后自动移出。"
        : "这一组暂时没有断板股票。";
      return `<div class="pool-empty"><strong>${shortDate(date)} 上板暂无断板</strong><p>${message}</p></div>`;
    }
    return `
      <div class="pool-table broken-table">
        <div class="pool-table-head broken-head">
          <span>排序</span><span>股票</span><span>上板高度</span><span>上板价 / 当日涨幅</span><span>最新价 / 涨跌</span><span>板块</span><span>断板日</span><span>操作</span>
        </div>
        ${stocks.map((stock, index) => `
          <article class="pool-row broken-row" data-broken-row="${escapeHtml(stock.code)}">
            <div class="broken-order">
              <button type="button" data-broken-move="up" data-broken-date="${escapeHtml(date)}" data-broken-code="${escapeHtml(stock.code)}" ${index === 0 ? "disabled" : ""} aria-label="上移">↑</button>
              <button type="button" data-broken-move="down" data-broken-date="${escapeHtml(date)}" data-broken-code="${escapeHtml(stock.code)}" ${index === stocks.length - 1 ? "disabled" : ""} aria-label="下移">↓</button>
            </div>
            <div class="pool-stock-name">
              <button type="button" data-pool-open-stock="${escapeHtml(stock.name)}">
                <strong>${escapeHtml(stock.name)}</strong><code>${escapeHtml(stock.code)}</code>
              </button>
            </div>
            <div><span class="pool-status is-broken">${Number(stock.boardHeight) || "—"}板断板</span></div>
            <div class="pool-quote">
              <strong>${stock.price == null ? "—" : escapeHtml(stock.price)}</strong>
              <small>${escapeHtml(percent(stock.changePercent))}</small>
            </div>
            <div class="pool-quote">
              <strong>${stock.currentPrice == null ? "—" : escapeHtml(stock.currentPrice)}</strong>
              <small>${escapeHtml(percent(stock.currentChangePercent))}</small>
            </div>
            <div class="pool-tags"><span>${escapeHtml(stock.sector || "—")}</span></div>
            <div class="pool-quote">
              <strong>${shortDate(stock.breakDate)}</strong>
              <small>上板 ${shortDate(stock.lastLimitUpDate)}</small>
            </div>
            <div class="pool-row-actions">
              <button type="button" data-pool-open-stock="${escapeHtml(stock.name)}">详情</button>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderBrokenPool() {
    const groups = dynamicBrokenGroups();
    if (!groups.length) {
      return `
        <section class="pool-main-head">
          <div><span class="eyebrow">BROKEN BOARD POOL</span><h2>断板股票池</h2><p>按最后上板日分组，只保留最近 5 个交易日；上板日满 5 个交易日后自动移出。</p></div>
        </section>
        <div class="pool-empty"><strong>暂无断板数据</strong><p>等待下一次涨停/炸板池数据更新。</p></div>
      `;
    }
    if (!selectedBrokenDate || !groups.some((group) => group.date === selectedBrokenDate)) {
      const firstWithStocks = groups.find((group) => group.stocks?.length);
      selectedBrokenDate = (firstWithStocks || groups[0]).date;
    }
    const selectedGroup = groups.find((group) => group.date === selectedBrokenDate) || groups[0];
    const stocks = brokenStockOrder(selectedGroup.date);
    const total = groups.reduce((sum, group) => sum + (group.stocks?.length || 0), 0);
    return `
      <section class="pool-main-head">
        <div>
          <span class="eyebrow">BROKEN BOARD POOL</span>
          <h2>断板股票池</h2>
          <p>按最后上板日分组，只保留最近 5 个交易日；上板日满 5 个交易日后自动移出。每组可手动调序。</p>
        </div>
        <div class="pool-head-stats">
          <div><strong>${total}</strong><span>断板股票</span></div>
          <div><strong>${groups.length}</strong><span>交易日分组</span></div>
        </div>
      </section>
      <div class="pool-broken-tabs" role="tablist" aria-label="最近五个交易日的上板分组">
        ${groups.map((group) => `
          <button type="button" class="pool-broken-tab ${group.date === selectedGroup.date ? "is-active" : ""} ${group.stocks?.length ? "" : "is-empty"}" data-broken-date="${escapeHtml(group.date)}">
            <strong>${shortDate(group.date)} 上板</strong>
            <span>${group.stocks?.length || 0} 只断板</span>
          </button>
        `).join("")}
      </div>
      <div class="pool-broken-group-head">
        <div><strong>${shortDate(selectedGroup.date)} 上板</strong><span>${stocks.length} 只已断板</span></div>
        <small>上板日 ${selectedGroup.date} · 满 5 个交易日后从本池移出</small>
      </div>
      ${renderBrokenStockRows(selectedGroup.date, stocks)}
    `;
  }

  function renderTenDayPool() {
    const data = DYNAMIC_DATA?.tenDayGainers;
    const rows = Array.isArray(data?.top) ? data.top.slice(0, 10) : [];
    const start = data?.startDate ? shortDate(data.startDate) : "—";
    const end = data?.asOf ? shortDate(data.asOf) : "—";
    return `
      <section class="pool-main-head">
        <div>
          <span class="eyebrow">10-DAY GAINERS</span>
          <h2>10日涨幅前十</h2>
          <p>在近 10 个交易日（${start}–${end}）曾进入涨停池的个股中涨幅居前，已剔除 ST、北交所及上市不足 10 个交易日的新股。</p>
        </div>
        <div class="pool-head-stats">
          <div><strong>${rows.length}</strong><span>榜单</span></div>
          <div><strong>${Number(data?.eligibleStocks || 0) || "—"}</strong><span>有效样本</span></div>
        </div>
      </section>
      ${rows.length ? `
        <div class="pool-table ten-day-table">
          <div class="pool-table-head ten-day-head">
            <span>排名</span><span>股票</span><span>10日涨幅</span><span>区间</span><span>最新价</span><span>当日涨跌</span><span>操作</span>
          </div>
          ${rows.map((row, index) => `
            <article class="pool-row ten-day-row" data-ten-day-code="${escapeHtml(row.code)}">
              <div class="pool-rank">${index + 1}</div>
              <div class="pool-stock-name">
                <button type="button" data-pool-open-stock="${escapeHtml(row.name)}">
                  <strong>${escapeHtml(row.name)}</strong><code>${escapeHtml(row.code)}</code>
                </button>
              </div>
              <div class="pool-quote"><strong class="is-up">${escapeHtml(percent(row.gain))}</strong></div>
              <div class="pool-quote">
                <strong>${shortDate(row.startDate)}–${shortDate(row.endDate)}</strong>
                <small>${escapeHtml(row.startClose ?? "—")} → ${escapeHtml(row.endClose ?? "—")}</small>
              </div>
              <div class="pool-quote"><strong>${escapeHtml(row.endClose ?? "—")}</strong></div>
              <div class="pool-quote"><strong class="${Number(row.changePercent) > 0 ? "is-up" : Number(row.changePercent) < 0 ? "is-down" : ""}">${escapeHtml(percent(row.changePercent))}</strong></div>
              <div class="pool-row-actions"><button type="button" data-pool-open-stock="${escapeHtml(row.name)}">详情</button></div>
            </article>
          `).join("")}
        </div>
      ` : '<div class="pool-empty"><strong>暂无 10 日涨幅数据</strong><p>等待下一次行情数据更新。</p></div>'}
    `;
  }

  function renderSuggestions(pool) {
    const market = currentMarketStocks();
    const marketThree = [...market.values()].filter((stock) => Number(stock.boardHeight) === 3);
    const notInPool = marketThree.filter((stock) => !hasStock(pool, stock));
    const positive = modelPoolStocks("model:all")
      .filter((stats) => !hasStock(pool, stats))
      .slice(0, 8)
      .map((stats) => {
        const info = market.get(stats.name) || { name: stats.name };
        return { ...info, stats };
      });
    const cards = [];
    for (const stock of notInPool) {
      cards.push(`
        <article class="pool-suggestion is-market">
          <div><strong>${escapeHtml(stock.name)}</strong><code>${escapeHtml(stock.code)}</code></div>
          <p>市场当前是 <b>3板</b>，尚未加入你的三板组。</p>
          <button type="button" data-pool-add-suggestion="${escapeHtml(stock.name)}">确认加入</button>
        </article>
      `);
    }
    for (const stock of positive) {
      if (cards.length >= 10) break;
      cards.push(`
        <article class="pool-suggestion is-ai">
          <div><strong>${escapeHtml(stock.name)}</strong>${tendencyBadge(stock.stats)}</div>
          <p>不在当前池中。模型记录：${stock.stats.wins.length}胜${stock.stats.losses.length}负，${escapeHtml(stock.stats.level)}。是否收录由你确认。</p>
          <button type="button" data-pool-add-suggestion="${escapeHtml(stock.name)}" data-source="ai">确认加入</button>
        </article>
      `);
    }
    if (!cards.length) return "";
    return `
      <section class="pool-suggestions">
        <header><div><span>AI 候选与依据</span><h3>以下股票尚未加入，是否收录由你确认</h3></div><small>AI 只提示，不自动修改你的三板组</small></header>
        <div class="pool-suggestion-grid">${cards.join("")}</div>
      </section>
    `;
  }

  function renderManualPool(pool) {
    const market = currentMarketStocks();
    const stale = pool.id === DEFAULT_POOL_ID
      ? pool.stocks.filter((entry) => Number(market.get(entry.name)?.boardHeight) !== 3)
      : [];
    return `
      <section class="pool-main-head">
        <div>
          <span class="eyebrow">MY STOCK POOL</span>
          <h2>${escapeHtml(pool.name)}</h2>
          <p>${escapeHtml(pool.description || "")}</p>
        </div>
        <div class="pool-head-stats">
          <div><strong>${pool.stocks.length}</strong><span>池内股票</span></div>
          ${pool.id === DEFAULT_POOL_ID ? `<div><strong>${market.size ? [...market.values()].filter((s) => Number(s.boardHeight) === 3).length : 0}</strong><span>市场当前三板</span></div>` : ""}
        </div>
      </section>
      <form class="pool-add-form" data-pool-add-form="${escapeHtml(pool.id)}">
        <input name="stock" list="pool-stock-catalog" autocomplete="off" placeholder="输入股票名称或代码，例如：广东鸿图">
        <datalist id="pool-stock-catalog">${allKnownStocks().map((stock) => `<option value="${escapeHtml(stock.name)}">${escapeHtml(stock.code)} · ${escapeHtml(stock.boardHeight || "—")}板</option>`).join("")}</datalist>
        <button type="submit">加入 ${escapeHtml(pool.name)}</button>
      </form>
      ${stale.length ? `<div class="pool-stale-note"><strong>名单变化：</strong>${stale.map((stock) => escapeHtml(stock.name)).join("、")} 仍保留在你的池中，但当前不再是三板股票。</div>` : ""}
      ${renderStockRows(pool.stocks, { emptyTitle: `${pool.name}暂无股票`, emptyText: "可手动输入加入，或采用下方 AI 核对提示。" })}
      ${renderSuggestions(pool)}
    `;
  }

  function renderModelPool(kind) {
    const labels = {
      "model:all": ["卡位倾向 · 二板以上", "统计所有二板及以上的次日一晋一断；一进二不记录。"],
      "model:two-to-three": ["资金倾向 · 二晋三", "只统计二板组次日晋级三板与断板的关系。"],
      "model:three-to-four": ["资金倾向 · 三晋四", "只统计三板组次日晋级四板与断板的关系。"],
      "model:strong": ["强倾向名单", "至少 3 次有效交锋且净胜 2 次以上，或出现一次抢占最高标卡位；模型结果不会自动进入你的股票池。"]
    };
    const [title, description] = labels[kind] || labels["model:all"];
    const levelFilter = kind === "model:two-to-three" ? 2 : kind === "model:three-to-four" ? 3 : null;
    const stats = modelPoolStocks(kind).sort((a, b) =>
      b.net - a.net || b.rate - a.rate || b.total - a.total
    );
    const entries = stats.map((item) => ({ name: item.name, code: "", source: "model" }));
    return `
      <section class="pool-main-head">
        <div><span class="eyebrow">SYSTEM MODEL POOL</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div>
        <div class="pool-head-stats"><div><strong>${stats.length}</strong><span>模型发现</span></div></div>
      </section>
      <div class="pool-model-explainer">
        <strong>透明度说明</strong>
        <span>有效交锋少于 2 次记为“样本不足”；有倾向：至少 2 次、净胜且胜率超过 50%；强倾向：至少 3 次、净胜 2 次、胜率不低于 65%。<b>抢占晋级并成为市场最高标时，一次即可确认模型强倾向。</b></span>
        <small>模型结果不会自动加入你的三板组或任何自定义股票池；是否收录始终由你确认。</small>
      </div>
      ${renderStockRows(entries, { readOnly: true, emptyTitle: "当前没有满足条件的模型股票", emptyText: "继续积累复盘数据后会自动更新。" })}
    `;
  }

  function renderUserModel(model) {
    const scope = findPool(model.scopePoolId);
    const picks = [...(model.picks || [])].sort((a, b) =>
      String(b.date).localeCompare(String(a.date)) || String(a.name).localeCompare(String(b.name), "zh-CN")
    );
    return `
      <section class="pool-main-head">
        <div><span class="eyebrow">MY MODEL</span><h2>${escapeHtml(model.name)}</h2><p>适用股票池：${escapeHtml(scope?.name || "全市场")} · 由你录入每日模型结果，系统只记录和对照，不改写你的判断。</p></div>
        <div class="pool-head-stats"><div><strong>${picks.length}</strong><span>录入记录</span></div></div>
      </section>
      <form class="pool-model-form" data-user-model-form="${escapeHtml(model.id)}">
        <label><span>日期</span><input name="date" type="date" value="${escapeHtml(window.REVIEW_DATA?.meta?.date || "")}" required></label>
        <label><span>模型选股</span><input name="stock" list="pool-stock-catalog-model" autocomplete="off" placeholder="股票名称" required></label>
        <label><span>模型倾向</span><select name="stance"><option value="有倾向">有倾向</option><option value="中性">中性</option><option value="回避">回避</option></select></label>
        <label class="is-wide"><span>录入理由</span><input name="reason" placeholder="例如：卡位胜出后竞价超预期"></label>
        <button type="submit">录入模型结果</button>
        <datalist id="pool-stock-catalog-model">${allKnownStocks().map((stock) => `<option value="${escapeHtml(stock.name)}"></option>`).join("")}</datalist>
      </form>
      ${picks.length ? `
        <div class="pool-pick-list">
          ${picks.map((pick) => `
            <article class="pool-pick is-${escapeHtml(pick.stance)}">
              <time>${escapeHtml(pick.date)}</time>
              <button type="button" data-pool-open-stock="${escapeHtml(pick.name)}">${escapeHtml(pick.name)}</button>
              <span>${escapeHtml(pick.stance)}</span>
              <p>${escapeHtml(pick.reason || "未填写理由")}</p>
              <button type="button" data-model-pick-remove="${escapeHtml(model.id)}" data-pick-id="${escapeHtml(pick.id)}">删除</button>
            </article>
          `).join("")}
        </div>
      ` : `<div class="pool-empty"><strong>还没有模型录入</strong><p>每天在这里记录你的模型选股、倾向和理由。</p></div>`}
    `;
  }

  function renderSidebar() {
    const systemItems = [
      ["model:all", "卡位倾向 · 二板以上"],
      ["model:two-to-three", "资金倾向 · 二晋三"],
      ["model:three-to-four", "资金倾向 · 三晋四"],
      ["model:strong", "强倾向名单"]
    ];
    return `
      <aside class="pools-sidebar">
        <section>
          <header><span>MY POOLS</span><strong>我的股票池</strong></header>
          <div class="pool-list">
            ${state.pools.map((pool) => `
              <button type="button" class="${selectedId === pool.id ? "is-active" : ""}" data-pool-select="${escapeHtml(pool.id)}">
                <span>${escapeHtml(pool.name)}</span><small>${pool.stocks.length} 只</small>
              </button>
            `).join("")}
          </div>
          <form class="pool-create-form" data-pool-create-form>
            <input name="name" maxlength="24" placeholder="新建股票池名称">
            <button type="submit">＋</button>
          </form>
        </section>
        <section>
          <header><span>DYNAMIC POOLS</span><strong>动态股票池</strong></header>
          <div class="pool-list">
            <button type="button" class="${selectedId === "dynamic:broken" ? "is-active" : ""}" data-pool-select="dynamic:broken">
              <span>断板股票池</span><small>5日</small>
            </button>
            <button type="button" class="${selectedId === "dynamic:ten-day" ? "is-active" : ""}" data-pool-select="dynamic:ten-day">
              <span>10日涨幅前十</span><small>10只</small>
            </button>
          </div>
        </section>
        <section>
          <header><span>MODEL POOLS</span><strong>模型股票池</strong></header>
          <div class="pool-list">
            ${systemItems.map(([id, label]) => `
              <button type="button" class="${selectedId === id ? "is-active" : ""}" data-pool-select="${id}">
                <span>${escapeHtml(label)}</span><small>系统</small>
              </button>
            `).join("")}
          </div>
        </section>
        <section>
          <header><span>MY MODELS</span><strong>我的模型</strong></header>
          <div class="pool-list">
            ${state.models.map((model) => `
              <button type="button" class="${selectedId === `user:${model.id}` ? "is-active" : ""}" data-pool-select="${escapeHtml(`user:${model.id}`)}">
                <span>${escapeHtml(model.name)}</span><small>${model.picks.length} 条</small>
              </button>
            `).join("")}
          </div>
          <form class="pool-create-form" data-model-create-form>
            <input name="name" maxlength="24" placeholder="新建模型名称">
            <button type="submit">＋</button>
          </form>
        </section>
      </aside>
    `;
  }

  function renderSyncBar() {
    const syncDisabled = IS_FILE_PREVIEW ? " disabled" : "";
    return `
      <section class="pools-sync-bar">
        <div class="pools-sync-copy">
          <strong>线上加密同步</strong>
          <span>${
            IS_FILE_PREVIEW
              ? "离线预览中不可连接线上同步；可继续导出/导入 JSON。请从线上 GitHub Pages 使用加密同步。"
              : state.sync.enabled
                ? "已启用。输入同步口令后可拉取或推送；本机修改会在本次打开期间自动推送。"
                : "未启用。股票池以密文保存到线上，Worker 看不到同步口令和明文。"
          }</span>
        </div>
        <div class="pools-sync-controls">
          <input id="poolsSyncPassword" type="password" autocomplete="off" placeholder="同步口令"${syncDisabled}>
          <button type="button" data-pools-sync="push"${syncDisabled}>${state.sync.enabled ? "立即同步" : "启用并同步"}</button>
          <button type="button" data-pools-sync="pull"${syncDisabled}>从线上恢复</button>
          ${state.sync.enabled ? '<button type="button" data-pools-sync="disable">停止同步</button>' : ""}
          <button type="button" data-pools-export>导出 JSON</button>
          <label class="pools-import-label">导入 JSON<input id="poolsImportFile" type="file" accept="application/json,.json"></label>
        </div>
        <p class="pools-sync-status" id="poolsSyncStatus" role="status"></p>
      </section>
    `;
  }

  function render() {
    let content = "";
    if (selectedId === "dynamic:broken") {
      content = renderBrokenPool();
    } else if (selectedId === "dynamic:ten-day") {
      content = renderTenDayPool();
    } else if (selectedId.startsWith("model:")) {
      content = renderModelPool(selectedId);
    } else if (selectedId.startsWith("user:")) {
      const model = findUserModel(selectedId);
      content = model ? renderUserModel(model) : renderManualPool(state.pools[0]);
    } else {
      const pool = findPool(selectedId) || state.pools[0];
      selectedId = pool.id;
      content = renderManualPool(pool);
    }
    app.innerHTML = `
      <div class="stock-pools-page">
        ${renderSyncBar()}
        <div class="pools-layout">
          ${renderSidebar()}
          <main class="pools-main">${content}</main>
        </div>
      </div>
    `;
  }

  function setSyncStatus(text, tone = "") {
    const node = document.getElementById("poolsSyncStatus");
    if (!node) return;
    node.textContent = text;
    node.className = `pools-sync-status ${tone ? `is-${tone}` : ""}`;
  }

  function bytesToBase64(bytes) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  function base64ToBytes(value) {
    return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  }

  async function sha256Hex(value) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function deriveSync(password) {
    const text = String(password || "");
    if (text.length < 6) throw new Error("同步口令至少 6 位");
    const syncId = await sha256Hex(`pan-eye-pool-sync-id:${text}`);
    const material = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(text),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: new TextEncoder().encode("pan-eye-pool-sync-v1"), iterations: 200000, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
    return { syncId, key };
  }

  async function encryptPools(key) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const plain = new TextEncoder().encode(JSON.stringify({
      version: 1,
      pools: state.pools,
      models: state.models,
      orders: state.orders || {},
      updatedAt: new Date().toISOString()
    }));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
    return { version: 1, algorithm: "AES-GCM", iv: bytesToBase64(iv), ciphertext: bytesToBase64(new Uint8Array(cipher)) };
  }

  async function decryptPools(key, envelope) {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64ToBytes(envelope.iv) },
      key,
      base64ToBytes(envelope.ciphertext)
    );
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function ensureSyncKey() {
    if (syncKey) return syncKey;
    const password = document.getElementById("poolsSyncPassword")?.value || "";
    if (!password) throw new Error("请输入同步口令");
    syncKey = await deriveSync(password);
    return syncKey;
  }

  async function pushOnline() {
    if (IS_FILE_PREVIEW) throw new Error("离线文件不能连接线上同步，请使用 JSON 导入/导出");
    if (!SYNC_API || SYNC_API === "/pools") throw new Error("线上同步接口未配置");
    const identity = await ensureSyncKey();
    setSyncStatus("正在加密并同步…");
    const envelope = await encryptPools(identity.key);
    const response = await fetch(`${SYNC_API}?key=${identity.syncId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(envelope)
    });
    if (!response.ok) throw new Error(`线上同步失败 (${response.status})`);
    state.sync = { enabled: true, syncId: identity.syncId };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    render();
    setSyncStatus("线上加密同步成功。", "success");
    return true;
  }

  async function pullOnline() {
    if (IS_FILE_PREVIEW) throw new Error("离线文件不能连接线上同步，请使用 JSON 导入/导出");
    if (!SYNC_API || SYNC_API === "/pools") throw new Error("线上同步接口未配置");
    const identity = await ensureSyncKey();
    setSyncStatus("正在从线上恢复…");
    const response = await fetch(`${SYNC_API}?key=${identity.syncId}`, { cache: "no-store" });
    if (response.status === 404) throw new Error("线上还没有这个口令对应的股票池");
    if (!response.ok) throw new Error(`线上恢复失败 (${response.status})`);
    const payload = await response.json();
    const restored = await decryptPools(identity.key, payload.envelope || payload);
    if (!Array.isArray(restored.pools)) throw new Error("线上数据格式不正确");
    state.pools = restored.pools;
    state.models = Array.isArray(restored.models) ? restored.models : [];
    state.orders = restored.orders && typeof restored.orders === "object" ? restored.orders : {};
    state.sync = { enabled: true, syncId: identity.syncId };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    selectedId = state.pools[0]?.id || DEFAULT_POOL_ID;
    render();
    setSyncStatus("已从线上恢复并覆盖本机缓存。", "success");
  }

  function exportJson() {
    const payload = JSON.stringify({ version: 1, pools: state.pools, models: state.models, orders: state.orders || {} }, null, 2);
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `pan-eye-stock-pools-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setSyncStatus("已导出股票池 JSON 备份。", "success");
  }

  function importJson(file) {
    if (!file) return;
    file.text().then((text) => {
      const payload = JSON.parse(text);
      if (!Array.isArray(payload.pools)) throw new Error("文件中没有有效股票池");
      state.pools = payload.pools;
      state.models = Array.isArray(payload.models) ? payload.models : [];
      state.orders = payload.orders && typeof payload.orders === "object" ? payload.orders : {};
      selectedId = state.pools[0]?.id || DEFAULT_POOL_ID;
      persist();
      setSyncStatus("已导入股票池 JSON。", "success");
    }).catch((error) => setSyncStatus(error.message || "导入失败", "error"));
  }

  function hubMemberships(model) {
    const manual = state.pools.filter((pool) => hasStock(pool, model));
    const picks = [];
    for (const userModel of state.models) {
      const matched = (userModel.picks || []).filter((pick) => stockMatches(pick, model));
      if (matched.length) picks.push({ model: userModel, picks: matched });
    }
    return { manual, picks };
  }

  function renderHubPanel(model) {
    const memberships = hubMemberships(model);
    const stats = modelStats(model.currentName);
    return `
      <section class="hub-panel" data-hub-panel="pools">
        <div class="hub-section-title"><span>我的股票池</span><small>点击切换成员关系，立即同步到本机和线上</small></div>
        <div class="hub-pool-memberships">
          ${state.pools.map((pool) => {
            const included = hasStock(pool, model);
            return `<button type="button" class="${included ? "is-in" : ""}" data-hub-pool-toggle="${escapeHtml(pool.id)}">
              <span>${escapeHtml(pool.name)}</span><small>${included ? "已在池中 · 点击移出" : "点击加入"}</small>
            </button>`;
          }).join("")}
        </div>
        <div class="hub-section-title"><span>卡位记忆模型</span><small>只统计二板及以上次日一晋一断，一进二不记录</small></div>
        <div class="hub-model-summary">
          ${tendencyBadge(stats)}
          <strong>${stats.wins.length}胜 ${stats.losses.length}负${stats.total ? ` · 胜率 ${Math.round(stats.rate * 100)}%` : ""}</strong>
          <p>${stats.confirmedByHighestCapture
            ? "曾抢占最高标卡位，按模型规则一次确认强倾向；模型结果不会自动修改你的三板组。"
            : stats.total < 2
              ? "有效交锋不足 2 次，暂不判断倾向；模型结果不会自动修改你的股票池。"
              : "该结果是历史可验证卡位的模型倾向，不代表真实资金持仓，也不会自动修改你的股票池。"}</p>
        </div>
        <div class="hub-model-evidence">${renderEvidence(stats)}</div>
        ${memberships.picks.length ? `
          <div class="hub-section-title"><span>我的模型录入</span><small>你手动记录的选股</small></div>
          <div class="hub-user-model-picks">
            ${memberships.picks.map((item) => item.picks.map((pick) =>
              `<article><strong>${escapeHtml(item.model.name)}</strong><span>${escapeHtml(pick.date)} · ${escapeHtml(pick.stance)}</span><p>${escapeHtml(pick.reason || "未填写理由")}</p></article>`
            ).join("")).join("")}
          </div>
        ` : ""}
        <button class="hub-pools-open" type="button" data-hub-jump="pools">打开股票池管理</button>
      </section>
    `;
  }

  app.addEventListener("submit", (event) => {
    event.preventDefault();
    const poolForm = event.target.closest("[data-pool-create-form]");
    if (poolForm) {
      const name = poolForm.elements.name.value.trim();
      if (!name) return;
      const pool = { id: uid("pool"), name, description: "我维护的自定义观察池。", stocks: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      state.pools.push(pool);
      selectedId = pool.id;
      persist();
      return;
    }
    const modelForm = event.target.closest("[data-model-create-form]");
    if (modelForm) {
      const name = modelForm.elements.name.value.trim();
      if (!name) return;
      const model = { id: uid("model"), name, scopePoolId: findPool(selectedId)?.id || DEFAULT_POOL_ID, picks: [] };
      state.models.push(model);
      selectedId = `user:${model.id}`;
      persist();
      return;
    }
    const addForm = event.target.closest("[data-pool-add-form]");
    if (addForm) {
      const query = addForm.elements.stock.value.trim();
      const market = currentMarketStocks();
      const found = [...market.values()].find((stock) => stockMatches(stock, { name: query }) || normalizeKey(stock.code) === normalizeKey(query));
      const name = found?.name || query;
      if (!name) return;
      addStockToPool(addForm.dataset.poolAddForm, found || { name }, "manual");
      return;
    }
    const userModelForm = event.target.closest("[data-user-model-form]");
    if (userModelForm) {
      const model = state.models.find((item) => item.id === userModelForm.dataset.userModelForm);
      if (!model) return;
      const stockName = userModelForm.elements.stock.value.trim();
      const info = [...currentMarketStocks().values()].find((stock) => stockMatches(stock, { name: stockName }));
      model.picks.push({
        id: uid("pick"),
        date: userModelForm.elements.date.value,
        name: info?.name || stockName,
        code: info?.code || "",
        stance: userModelForm.elements.stance.value,
        reason: userModelForm.elements.reason.value.trim(),
        createdAt: new Date().toISOString()
      });
      persist();
    }
  });

  app.addEventListener("click", (event) => {
    const select = event.target.closest("[data-pool-select]");
    if (select) {
      selectedId = select.dataset.poolSelect;
      render();
      return;
    }
    const brokenMove = event.target.closest("[data-broken-move]");
    if (brokenMove) {
      moveBrokenStock(
        brokenMove.dataset.brokenDate,
        brokenMove.dataset.brokenCode,
        brokenMove.dataset.brokenMove === "up" ? -1 : 1
      );
      return;
    }
    const brokenDate = event.target.closest("[data-broken-date]");
    if (brokenDate) {
      selectedBrokenDate = brokenDate.dataset.brokenDate;
      render();
      return;
    }
    const openStock = event.target.closest("[data-pool-open-stock]");
    if (openStock) {
      window.PanEyeStockHub?.open(openStock.dataset.poolOpenStock, { source: "pools" });
      return;
    }
    const remove = event.target.closest("[data-pool-remove]");
    if (remove) {
      removeStockFromPool(selectedId, { name: remove.dataset.poolRemove });
      return;
    }
    const suggestion = event.target.closest("[data-pool-add-suggestion]");
    if (suggestion) {
      const market = currentMarketStocks();
      const name = suggestion.dataset.poolAddSuggestion;
      addStockToPool(selectedId, market.get(name) || { name }, suggestion.dataset.source || "market");
      return;
    }
    const evidenceToggle = event.target.closest("[data-pool-evidence-toggle]");
    if (evidenceToggle) {
      const node = document.getElementById(evidenceToggle.dataset.poolEvidenceToggle);
      if (node) node.hidden = !node.hidden;
      return;
    }
    const removePick = event.target.closest("[data-model-pick-remove]");
    if (removePick) {
      const model = state.models.find((item) => item.id === removePick.dataset.modelPickRemove);
      if (model) {
        model.picks = model.picks.filter((pick) => pick.id !== removePick.dataset.pickId);
        persist();
      }
      return;
    }
    const syncAction = event.target.closest("[data-pools-sync]");
    if (syncAction) {
      if (IS_FILE_PREVIEW) {
        setSyncStatus("离线文件不能连接线上同步，请使用 JSON 导入/导出。", "error");
        return;
      }
      const action = syncAction.dataset.poolsSync;
      if (action === "disable") {
        state.sync = { enabled: false, syncId: "" };
        syncKey = null;
        persist({ sync: false });
        setSyncStatus("已停止线上同步；本机数据保留。");
        return;
      }
      (action === "pull" ? pullOnline() : pushOnline()).catch((error) => setSyncStatus(error.message || "同步失败", "error"));
      return;
    }
    if (event.target.closest("[data-pools-export]")) {
      exportJson();
    }
  });

  app.addEventListener("change", (event) => {
    if (event.target.id === "poolsImportFile") importJson(event.target.files?.[0]);
  });

  window.PanEyeStockPools = {
    onShow() {
      const published = document.getElementById("publishedAt");
      if (published) {
        published.textContent = `${MODEL_DATA.generatedFrom?.reviewDays || 0} 个复盘日`;
      }
      render();
    },
    openPool(poolId) {
      selectedId = poolId;
      render();
    },
    toggleStock(poolId, stock) {
      const pool = findPool(poolId);
      if (!pool) return;
      if (hasStock(pool, stock)) removeStockFromPool(poolId, stock);
      else addStockToPool(poolId, stock, "manual");
    },
    countForStock(stock) {
      const memberships = hubMemberships(stock);
      return memberships.manual.length + memberships.picks.length;
    },
    renderHubPanel,
    modelStats,
    getState: () => JSON.parse(JSON.stringify(state))
  };

  render();
})();
