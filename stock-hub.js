/*
 * 盘眼统一股票档案
 * 同一证券代码使用同一份详情；入口只决定默认聚焦的栏目。
 */
(function initializePanEyeStockHub() {
  const drawer = document.getElementById("stockDrawer");
  const drawerContent = document.getElementById("drawerContent");
  const drawerScrim = document.getElementById("drawerScrim");
  const drawerEyebrow = drawer?.querySelector(":scope > .eyebrow");
  const klinePanel = document.getElementById("drawerKlinePanel");
  const klineToggle = document.getElementById("drawerKlineToggle");
  const klineTitle = document.getElementById("drawerKlineTitle");
  const jumpDialog = document.getElementById("hubJumpDialog");
  const jumpScrim = document.getElementById("hubJumpScrim");
  if (!drawer || !drawerContent) return;

  const SOURCE_LABELS = {
    today: "刺大复盘",
    screen: "全市场初筛",
    sector: "板块发酵",
    "atlas-history": "历史周期",
    "atlas-daily": "当日地域",
    pools: "股票池",
    related: "关联档案",
    overview: "统一档案"
  };

  const SOURCE_DEFAULT_TAB = {
    today: "review",
    screen: "overview",
    sector: "overview",
    "atlas-history": "history",
    "atlas-daily": "region",
    pools: "overview",
    related: "overview",
    overview: "overview"
  };

  const JUMP_DESTINATIONS = {
    today: {
      label: "刺大复盘",
      detail: "定位到今日原文、连板梯队或气质股中的这只股票。"
    },
    screen: {
      label: "全市场初筛",
      detail: "清空初筛筛选条件，并在股票列表中定位这只股票。"
    },
    sector: {
      label: "板块发酵",
      detail: "定位到当前市场板块中，这只股票所在的板块。"
    },
    "atlas-history": {
      label: "历史周期",
      detail: "用这只股票过滤历史图谱，并定位到对应的历史样本。"
    },
    "atlas-daily": {
      label: "当日地域",
      detail: "切换到这只股票当前所属地域，并定位到当日地域股票列表。"
    },
    pools: {
      label: "股票池",
      detail: "打开股票池管理页面，继续查看或调整这只股票所在的池。"
    }
  };

  const CN_NUMBERS = {
    一: 1, 二: 2, 三: 3, 四: 4, 五: 5,
    六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
    十一: 11, 十二: 12
  };

  let state = null;
  let pendingJumpView = "";

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function unique(values) {
    return [...new Set((values || []).filter(Boolean))];
  }

  function normalizeKey(value) {
    return String(value || "").replace(/\s+/g, "").toUpperCase();
  }

  function formatDay(value) {
    const text = String(value || "");
    return /^\d{8}$/.test(text)
      ? `${text.slice(0, 4)}.${text.slice(4, 6)}.${text.slice(6, 8)}`
      : text || "—";
  }

  function percent(value) {
    if (value == null || value === "") return "—";
    const number = Number(value);
    return `${number > 0 ? "+" : ""}${number.toFixed(2)}%`;
  }

  function boardNumber(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const text = String(value || "");
    const digit = text.match(/\d+/);
    if (digit) return Number(digit[0]);
    for (const [label, number] of Object.entries(CN_NUMBERS)) {
      if (text.includes(label)) return number;
    }
    return null;
  }

  function sameSet(left, right) {
    if (left.length !== right.length) return false;
    const rightSet = new Set(right);
    return left.every((value) => rightSet.has(value));
  }

  function buildModel(query, options = {}) {
    const rawStock = options.rawStock || (query && typeof query === "object" ? query : null);
    const dailyInfo = window.PAN_EYE_DAILY_QUERY.lookup(rawStock || query);
    const atlasInfo = window.PAN_EYE_ATLAS_QUERY.lookup(rawStock || query);
    const records = atlasInfo.records || [];
    const latestRecord = records[0] || null;
    const screened = dailyInfo.screened || null;
    const market = dailyInfo.market || screened || {};
    const profile = dailyInfo.profile || {};

    const code = String(
      rawStock?.code ||
      atlasInfo.dailyStock?.code ||
      screened?.code ||
      market.code ||
      records.find((record) => record.code)?.code ||
      ""
    ).trim();

    const currentName = String(
      atlasInfo.dailyStock?.name ||
      market.name ||
      (dailyInfo.reviewed ? dailyInfo.canonicalName : "") ||
      rawStock?.displayName ||
      rawStock?.name ||
      latestRecord?.displayName ||
      latestRecord?.name ||
      dailyInfo.primaryName ||
      "未命名股票"
    );

    const currentRegion = atlasInfo.currentRegion || "未分类";
    const currentThemes = unique(atlasInfo.currentThemes || []).filter((theme) => theme !== "未分类");
    const historicalThemes = unique(records.flatMap((record) => record.themes || []))
      .filter((theme) => theme !== "未分类");
    const historicalRegions = unique(records.map((record) => record.region).filter(Boolean));
    const aliases = unique([
      currentName,
      ...records.flatMap((record) => [record.name, record.displayName])
    ]);

    const boardFromData = Number.isFinite(Number(screened?.boardHeight))
      ? Number(screened.boardHeight)
      : Number.isFinite(Number(market.boardHeight))
        ? Number(market.boardHeight)
        : boardNumber(profile.level);

    const conflicts = [];
    if (currentRegion && currentRegion !== "未分类" && historicalRegions.length &&
        !historicalRegions.includes(currentRegion)) {
      conflicts.push({
        level: "conflict",
        title: "地域记录不一致",
        detail: `当前地域为「${currentRegion}」，历史图谱原始记录为「${historicalRegions.join(" / ")}」。`
      });
    }
    if (currentThemes.length && historicalThemes.length && !sameSet(currentThemes, historicalThemes)) {
      const added = currentThemes.filter((theme) => !historicalThemes.includes(theme));
      const missing = historicalThemes.filter((theme) => !currentThemes.includes(theme));
      conflicts.push({
        level: "conflict",
        title: "题材标签存在差异",
        detail: `当前：${currentThemes.join(" / ")}；历史原文：${historicalThemes.join(" / ")}。` +
          (added.length ? ` 当前新增：${added.join("、")}。` : "") +
          (missing.length ? ` 历史另有：${missing.join("、")}。` : "")
      });
    }
    if (aliases.length > 1) {
      conflicts.push({
        level: "note",
        title: "名称版本不同",
        detail: `当前名称「${currentName}」；历史记录中曾使用「${aliases.filter((name) => name !== currentName).join(" / ")}」。`
      });
    }
    if (boardFromData != null && latestRecord?.boards != null) {
      conflicts.push({
        level: "note",
        title: "连板数字口径不同",
        detail: `当前为 ${boardFromData} 板（连续涨停高度）；历史最近样本为 ${latestRecord.boards} 次涨停（整个样本区间累计），两者不是同一指标。`
      });
    }

    return {
      query,
      source: options.source || "overview",
      rawStock,
      dailyInfo,
      atlasInfo,
      code,
      currentName,
      aliases,
      profile,
      reviewed: dailyInfo.reviewed,
      screened,
      market,
      history: dailyInfo.history,
      historyName: dailyInfo.historyName,
      sectorNames: dailyInfo.sectorNames || [],
      records,
      latestRecord,
      dailyStock: atlasInfo.dailyStock,
      currentRegion,
      currentThemes,
      currentThemesSource: atlasInfo.currentThemesSource,
      historicalThemes,
      historicalRegions,
      boardFromData,
      conflicts
    };
  }

  function sourceLabel(source) {
    return SOURCE_LABELS[source] || SOURCE_LABELS.overview;
  }

  function emptyState(title, text) {
    return `
      <div class="hub-empty">
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(text)}</p>
      </div>
    `;
  }

  function renderJumpLinks(model) {
    const links = [];
    if (model.reviewed) links.push(["today", "查看今日梯队"]);
    if (model.screened) links.push(["screen", "在全市场初筛中查看"]);
    if (model.sectorNames.length) links.push(["sector", `查看板块：${model.sectorNames[0]}`]);
    if (model.records.length) links.push(["atlas-history", "查看历史周期"]);
    if (model.dailyStock) links.push(["atlas-daily", "在当日地域中查看"]);
    if (!links.length) return "";
    return `
      <div class="hub-jump-links" aria-label="模块联动">
        ${links.map(([view, label]) => `
          <button type="button" data-hub-jump="${escapeHtml(view)}">${escapeHtml(label)}</button>
        `).join("")}
      </div>
    `;
  }

  function renderCommonHeader(model) {
    const boardLabel = model.boardFromData != null
      ? `${model.boardFromData}板`
      : model.reviewed
        ? model.profile.level
        : model.dailyStock
          ? "当日涨停"
          : "暂无当前高度";
    const aliasText = model.aliases.length > 1
      ? `历史名称：${model.aliases.filter((name) => name !== model.currentName).join(" / ")}`
      : model.code
        ? `证券代码 ${model.code}`
        : "";
    return `
      <header class="hub-header">
        <div class="hub-source-line">
          <span>${escapeHtml(sourceLabel(model.source))}</span>
          ${model.code ? `<code>${escapeHtml(model.code)}</code>` : ""}
          ${model.dailyStock ? `<small>已同步到当日地域</small>` : ""}
        </div>
        <div class="drawer-title-row hub-title-row">
          <h2>${escapeHtml(model.currentName)}</h2>
          <span class="drawer-level">${escapeHtml(boardLabel)}</span>
        </div>
        <p class="hub-subline">${escapeHtml(aliasText)}</p>
        ${renderJumpLinks(model)}
      </header>
    `;
  }

  function renderTabs(model, activeTab) {
    const poolCount = window.PanEyeStockPools?.countForStock(model.currentName) || 0;
    const tabs = [
      ["overview", "概览"],
      ["review", `今日复盘${model.reviewed ? "" : " · 未提及"}`],
      ["history", `历史周期${model.records.length ? ` · ${model.records.length}` : ""}`],
      ["region", "地域题材"],
      ["pools", `股票池${poolCount ? ` · ${poolCount}` : ""}`],
      ["conflicts", `数据校对${model.conflicts.length ? ` · ${model.conflicts.length}` : ""}`]
    ];
    return `
      <nav class="hub-tabs" aria-label="股票档案栏目">
        ${tabs.map(([key, label]) => `
          <button type="button" class="${key === activeTab ? "is-active" : ""}"
            data-hub-tab="${key}" aria-pressed="${key === activeTab}">${escapeHtml(label)}</button>
        `).join("")}
      </nav>
    `;
  }

  function metric(label, value, detail = "") {
    return `
      <div class="hub-metric">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
        ${detail ? `<small>${escapeHtml(detail)}</small>` : ""}
      </div>
    `;
  }

  function renderOverview(model) {
    const change = Number(model.market.changePercent);
    const quote = model.market.price ?? "—";
    const changeClass = change >= 0 ? "is-up" : "is-down";
    const themeText = model.currentThemes.length ? model.currentThemes.join(" / ") : "未分类";
    const latestHistory = model.latestRecord
      ? `${formatDay(model.latestRecord.start)}—${formatDay(model.latestRecord.end)} · ${model.latestRecord.boards}次涨停`
      : "暂无历史样本";
    return `
      <section class="hub-panel" data-hub-panel="overview">
        <div class="hub-metrics">
          ${metric("当前价", quote, change == null || Number.isNaN(change) ? "" : percent(change))}
          ${metric("涨跌幅", percent(model.market.changePercent), changeClass === "is-up" ? "上涨" : "下跌")}
          ${metric("流通市值", model.market.floatMarketCapYi == null ? "—" : `${model.market.floatMarketCapYi}亿`, "按当前行情")}
          ${metric("换手率", model.market.turnoverRate == null ? "—" : `${model.market.turnoverRate}%`, "按当前行情")}
          ${metric("当前连板", model.boardFromData == null ? "—" : `${model.boardFromData}板`, "来自当前初筛/复盘")}
          ${metric("当前地域", model.currentRegion, "当日地域与统一样情")}
        </div>
        <div class="hub-overview-grid">
          <article class="hub-card">
            <span class="hub-card-kicker">CURRENT REVIEW</span>
            <h3>今日复盘</h3>
            ${model.reviewed
              ? `<p>${escapeHtml(model.profile.brief || "当前复盘已收录。")}</p>
                 <div class="drawer-flags">${(model.profile.flags || []).map((flag) => `<span>${escapeHtml(flag)}</span>`).join("")}</div>`
              : "<p>当前原文、梯队与气质股未提及该股。</p>"}
          </article>
          <article class="hub-card">
            <span class="hub-card-kicker">ATLAS RECORD</span>
            <h3>历史周期</h3>
            <p>${escapeHtml(latestHistory)}</p>
            ${model.latestRecord?.note ? `<small>${escapeHtml(model.latestRecord.note)}</small>` : ""}
          </article>
          <article class="hub-card">
            <span class="hub-card-kicker">CURRENT TAGS</span>
            <h3>当前题材</h3>
            <p>${escapeHtml(themeText)}</p>
            <small>来源：${escapeHtml(model.currentThemesSource)}</small>
          </article>
        </div>
        ${model.conflicts.length ? `
          <button class="hub-conflict-summary" type="button" data-hub-tab="conflicts">
            <strong>发现 ${model.conflicts.length} 项需要核对的信息</strong>
            <span>${escapeHtml(model.conflicts.map((item) => item.title).join(" · "))}</span>
          </button>
        ` : ""}
      </section>
    `;
  }

  function renderReview(model) {
    if (!model.reviewed) {
      return `
        <section class="hub-panel" data-hub-panel="review">
          ${emptyState(
            "今日原文未提及这只股票",
            model.screened
              ? "它存在于全市场初筛中；当前复盘的梯队、气质股和原文没有对应表述。"
              : "可以在历史周期或当日地域中继续查看这只股票。"
          )}
        </section>
      `;
    }
    const profile = model.profile;
    return `
      <section class="hub-panel" data-hub-panel="review">
        <div class="hub-section-title">
          <span>今日复盘原文</span>
          <small>${escapeHtml(model.currentName)}</small>
        </div>
        <p class="drawer-brief">${escapeHtml(profile.brief || "")}</p>
        <div class="drawer-flags">
          ${(profile.flags || []).map((flag) => `<span>${escapeHtml(flag)}</span>`).join("")}
        </div>
        <div class="drawer-mentions">
          ${(profile.mentions || []).map(([section, text]) => `
            <section class="drawer-mention">
              <span>${escapeHtml(section)}</span>
              <p>${escapeHtml(text)}</p>
            </section>
          `).join("")}
        </div>
        ${(profile.related || []).length ? `
          <div class="drawer-related">
            <span class="drawer-label">原文关联</span>
            <div>
              ${profile.related.map((name) => `
                <button type="button" data-hub-stock="${escapeHtml(name)}">${escapeHtml(name)}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}
        <div class="hub-review-actions">
          <button class="drawer-teach-button" type="button" data-teach-stock="${escapeHtml(model.currentName)}">
            这里理解错了，教 AI
          </button>
          <a class="drawer-source js-source-link" href="${escapeHtml(window.REVIEW_DATA?.meta?.sourceUrl || "#")}"
            target="_blank" rel="noreferrer">回到本次复盘原文 ↗</a>
        </div>
      </section>
    `;
  }

  function renderHistory(model) {
    if (!model.records.length) {
      return `
        <section class="hub-panel" data-hub-panel="history">
          ${emptyState("历史周期暂无样本", "这只股票尚未进入连板二波周期图谱，不影响查看今日复盘和当前行情。")}
        </section>
      `;
    }
    const cards = model.records.map((record) => {
      const peers = unique(
        (model.atlasInfo.allRecords || [])
          .filter((item) =>
            item.cycleId === record.cycleId &&
            normalizeKey(item.code || item.name) !== normalizeKey(record.code || record.name)
          )
          .map((item) => item.displayName || item.name)
      ).slice(0, 8);
      const wave = record.waveType === "second"
        ? `${record.firstLength}板 → ${record.gapSessions}日整理（回撤 ${Number(record.gapDrawdown).toFixed(1)}%）→ ${record.secondLength}板突破`
        : "";
      return `
        <article class="hub-history-card">
          <header>
            <div>
              <span>${escapeHtml(record.cycleLabel || "历史样本")}</span>
              <strong>${escapeHtml(record.displayName || record.name)}</strong>
            </div>
            <em>${record.boards == null ? "—" : `${record.boards}次`}涨停</em>
          </header>
          <div class="hub-history-meta">
            <span>${formatDay(record.start)} → ${formatDay(record.end)}</span>
            <span>${record.tradingDays ?? "—"} 个交易日</span>
            <span>${record.region || "地域待补充"}</span>
            <span>${escapeHtml((record.themes || []).join(" / ") || "题材待补充")}</span>
          </div>
          ${wave ? `<p class="hub-wave">${escapeHtml(wave)}</p>` : ""}
          ${record.note ? `<p>${escapeHtml(record.note)}</p>` : ""}
          ${peers.length ? `
            <div class="hub-peer-list">
              <span>同周期</span>
              ${peers.map((name) => `<button type="button" data-hub-stock="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
    return `
      <section class="hub-panel" data-hub-panel="history">
        <div class="hub-section-title">
          <span>历史样本</span>
          <small>以下涨停次数为各自完整区间累计，不等于当前连板高度</small>
        </div>
        <div class="hub-history-list">${cards}</div>
      </section>
    `;
  }

  function renderRegion(model) {
    const currentThemeChips = model.currentThemes.length
      ? model.currentThemes.map((theme) => `<span>${escapeHtml(theme)}</span>`).join("")
      : "<span>未分类</span>";
    const historyTagRows = model.records.length
      ? model.records.map((record) => `
          <div class="hub-history-tag-row">
            <strong>${escapeHtml(record.displayName || record.name)}</strong>
            <span>${escapeHtml(record.region || "—")}</span>
            <span>${escapeHtml((record.themes || []).join(" / ") || "—")}</span>
            <small>${formatDay(record.start)}—${formatDay(record.end)}</small>
          </div>
        `).join("")
      : `<p class="hub-muted">历史周期暂无这只股票的标签记录。</p>`;
    return `
      <section class="hub-panel" data-hub-panel="region">
        <div class="hub-region-top">
          <article class="hub-card">
            <span class="hub-card-kicker">CURRENT REGION</span>
            <h3>${escapeHtml(model.currentRegion)}</h3>
            <small>当前地域</small>
          </article>
          <article class="hub-card hub-card-wide">
            <span class="hub-card-kicker">CURRENT THEMES</span>
            <h3>当前题材</h3>
            <div class="hub-theme-chips">${currentThemeChips}</div>
            <small>来源：${escapeHtml(model.currentThemesSource)}。在「当日地域」修改后会同步到这里和初筛入口。</small>
          </article>
        </div>
        ${model.dailyStock ? `
          <button class="hub-region-edit" type="button" data-hub-jump="atlas-daily">
            去当日地域调整题材
          </button>
        ` : ""}
        <div class="hub-section-title">
          <span>历史原文标签</span>
          <small>历史样本保持当时记录，不随当前题材修改而改写</small>
        </div>
        <div class="hub-history-tags">${historyTagRows}</div>
      </section>
    `;
  }

  function renderConflicts(model) {
    if (!model.conflicts.length) {
      return `
        <section class="hub-panel" data-hub-panel="conflicts">
          ${emptyState("暂未发现明显不一致", "当前行情、复盘、地域题材和历史样本之间没有检测到需要人工核对的差异。")}
        </section>
      `;
    }
    return `
      <section class="hub-panel" data-hub-panel="conflicts">
        <div class="hub-section-title">
          <span>数据校对</span>
          <small>系统只提示差异，不自动替你裁定</small>
        </div>
        <div class="hub-conflict-list">
          ${model.conflicts.map((item) => `
            <article class="hub-conflict-card is-${escapeHtml(item.level)}">
              <strong>${escapeHtml(item.title)}</strong>
              <p>${escapeHtml(item.detail)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderPanel(model, tab) {
    if (tab === "review") return renderReview(model);
    if (tab === "history") return renderHistory(model);
    if (tab === "region") return renderRegion(model);
    if (tab === "pools" && window.PanEyeStockPools) {
      return window.PanEyeStockPools.renderHubPanel(model);
    }
    if (tab === "conflicts") return renderConflicts(model);
    return renderOverview(model);
  }

  function render() {
    if (!state) return;
    const { model, tab } = state;
    drawerContent.innerHTML = `
      <div class="hub-dossier">
        ${renderCommonHeader(model)}
        ${renderTabs(model, tab)}
        ${renderPanel(model, tab)}
      </div>
    `;
  }

  function flashTarget(element) {
    if (!element) return;
    element.scrollIntoView({ block: "center", behavior: "smooth" });
    element.classList.add("hub-focus-target");
    window.setTimeout(() => element.classList.remove("hub-focus-target"), 2400);
  }

  function focusInModule(view, model) {
    if (view === "today") {
      const nodes = [...document.querySelectorAll("#view-today [data-stock]")];
      const names = new Set([model.currentName, ...model.aliases].map(normalizeKey));
      const target = nodes.find((node) => names.has(normalizeKey(node.dataset.stock)));
      if (target) flashTarget(target.closest(".stock-node, .quality-stock-card, .cross-stock") || target);
      return;
    }
    if (view === "screen") {
      const target = window.PAN_EYE_DAILY_QUERY.focusScreenStock?.(model.code || model.currentName);
      flashTarget(target);
      return;
    }
    if (view === "sector") {
      const names = new Set([model.currentName, ...model.aliases].map(normalizeKey));
      const target = [...document.querySelectorAll("#sectorList [data-stock]")]
        .find((node) => names.has(normalizeKey(node.dataset.stock)));
      flashTarget(target?.closest(".sector-block") || target);
      return;
    }
    if (view === "atlas-history") {
      const searchName = model.latestRecord?.displayName || model.latestRecord?.name || model.currentName;
      window.setSearch(searchName);
      const target = [...document.querySelectorAll("#table-body .stock-name-link")]
        .find((node) => normalizeKey(node.textContent) === normalizeKey(searchName));
      const details = target?.closest("details");
      if (details) details.open = true;
      flashTarget(target?.closest("tr") || document.getElementById("view-atlas"));
      return;
    }
    if (view === "atlas-daily") {
      if (model.dailyStock && typeof window.selectDailyRegion === "function") {
        window.selectDailyRegion(model.dailyStock.region);
      }
      const target = [...document.querySelectorAll("#daily-stock-grid tr")]
        .find((row) => normalizeKey(row.textContent).includes(normalizeKey(model.dailyStock?.name || model.currentName)));
      flashTarget(target);
      return;
    }
    if (view === "pools") {
      window.PanEyeStockPools?.openPool("my-three");
    }
  }

  function jumpTo(view) {
    if (!state || !view) return;
    const model = state.model;
    closeJumpDialog();
    window.PAN_EYE_DAILY_QUERY.close();
    if (view === "atlas-history") {
      const searchName = model.latestRecord?.displayName || model.latestRecord?.name || model.currentName;
      const searchInput = document.getElementById("stock-search");
      if (searchInput) searchInput.value = searchName;
      window.setSearch(searchName);
    }
    window.switchView?.(view);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => focusInModule(view, model), 80);
    });
  }

  function closeJumpDialog() {
    pendingJumpView = "";
    if (jumpDialog) {
      jumpDialog.hidden = true;
      jumpDialog.innerHTML = "";
    }
    if (jumpScrim) jumpScrim.hidden = true;
  }

  function openJumpDialog(view) {
    if (!state || !jumpDialog || !jumpScrim) return;
    const destination = JUMP_DESTINATIONS[view];
    if (!destination) return;
    const model = state.model;
    const boardLabel = model.boardFromData != null
      ? `${model.boardFromData}板`
      : model.reviewed
        ? model.profile.level
        : "暂无当前高度";
    const themes = model.currentThemes.length
      ? model.currentThemes.join(" / ")
      : "未分类";
    pendingJumpView = view;
    jumpDialog.innerHTML = `
      <div class="hub-jump-dialog-head">
        <span>切换前确认</span>
        <small>${escapeHtml(sourceLabel(state.source))} → ${escapeHtml(destination.label)}</small>
      </div>
      <h3 id="hubJumpTitle">前往「${escapeHtml(destination.label)}」？</h3>
      <p class="hub-jump-detail">${escapeHtml(destination.detail)}</p>
      <div class="hub-jump-stock">
        <div class="hub-jump-stock-title">
          <strong>${escapeHtml(model.currentName)}</strong>
          <code>${escapeHtml(model.code || "代码待补充")}</code>
          <span>${escapeHtml(boardLabel)}</span>
        </div>
        <div class="hub-jump-facts">
          <div><span>当前价</span><strong>${escapeHtml(model.market.price ?? "—")}</strong></div>
          <div><span>涨跌幅</span><strong>${escapeHtml(percent(model.market.changePercent))}</strong></div>
          <div><span>流通市值</span><strong>${model.market.floatMarketCapYi == null ? "—" : `${escapeHtml(model.market.floatMarketCapYi)}亿`}</strong></div>
          <div><span>当前地域</span><strong>${escapeHtml(model.currentRegion || "未分类")}</strong></div>
          <div class="is-wide"><span>当前题材</span><strong>${escapeHtml(themes)}</strong></div>
        </div>
      </div>
      <p class="hub-jump-note">这里只切换页面位置，不会修改行情、复盘、地域题材或历史记录。</p>
      <div class="hub-jump-actions">
        <button class="hub-jump-cancel" type="button" data-hub-jump-cancel>不跳转，留在当前档案</button>
        <button class="hub-jump-confirm" type="button" data-hub-jump-confirm>跳转到${escapeHtml(destination.label)}</button>
      </div>
    `;
    jumpDialog.hidden = false;
    jumpScrim.hidden = false;
  }

  function open(query, options = {}) {
    const model = buildModel(query, options);
    const source = options.source || "overview";
    const requestedTab = options.tab || SOURCE_DEFAULT_TAB[source] || "overview";
    state = {
      model,
      source,
      tab: ["overview", "review", "history", "region", "conflicts"].includes(requestedTab)
        ? requestedTab
        : "overview"
    };

    window.PAN_EYE_DAILY_QUERY.setKlinePanel(false);
    if (drawerEyebrow) drawerEyebrow.textContent = "STOCK DOSSIER · 统一档案";
    render();

    const hasKline = Boolean(model.history?.bars?.length);
    if (klinePanel) klinePanel.hidden = !hasKline;
    if (klineToggle) klineToggle.hidden = !hasKline;
    if (klineTitle) klineTitle.textContent = model.currentName;

    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawer.scrollTop = 0;
    if (drawerScrim) drawerScrim.hidden = false;
    document.body.classList.add("drawer-open");
    if (hasKline && model.historyName) {
      window.requestAnimationFrame(() =>
        window.PAN_EYE_DAILY_QUERY.renderKline(model.historyName, 120)
      );
    }
  }

  let currentName = "";
  function refresh() {
    if (!state) return;
    const query = state.model.rawStock || state.model.query;
    const tab = state.tab;
    const source = state.source;
    const next = buildModel(query, { source, rawStock: state.model.rawStock });
    if (normalizeKey(next.code || next.currentName) !== normalizeKey(state.model.code || state.model.currentName)) {
      return;
    }
    state.model = next;
    state.tab = tab;
    render();
  }

  drawerContent.addEventListener("click", (event) => {
    if (!state) return;
    const tabButton = event.target.closest("[data-hub-tab]");
    if (tabButton) {
      state.tab = tabButton.dataset.hubTab;
      render();
      return;
    }
    const jumpButton = event.target.closest("[data-hub-jump]");
    if (jumpButton) {
      openJumpDialog(jumpButton.dataset.hubJump);
      return;
    }
    const poolToggle = event.target.closest("[data-hub-pool-toggle]");
    if (poolToggle && window.PanEyeStockPools) {
      window.PanEyeStockPools.toggleStock(poolToggle.dataset.hubPoolToggle, {
        name: state.model.currentName,
        code: state.model.code
      });
      render();
      return;
    }
    const stockButton = event.target.closest("[data-hub-stock]");
    if (stockButton) {
      open(stockButton.dataset.hubStock, { source: "related" });
    }
  });

  jumpDialog?.addEventListener("click", (event) => {
    if (event.target.closest("[data-hub-jump-cancel]")) {
      closeJumpDialog();
      return;
    }
    if (event.target.closest("[data-hub-jump-confirm]") && pendingJumpView) {
      jumpTo(pendingJumpView);
    }
  });
  jumpScrim?.addEventListener("click", closeJumpDialog);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !pendingJumpView) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    closeJumpDialog();
  }, true);

  window.PanEyeStockHub = {
    open,
    refresh,
    close() {
      closeJumpDialog();
      state = null;
      window.PAN_EYE_DAILY_QUERY.close();
    }
  };
})();
