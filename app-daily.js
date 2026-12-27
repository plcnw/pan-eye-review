const review = window.REVIEW_DATA;
const sourceUrl = review.meta.sourceUrl;
const stockDossiers = review.dossiers;
const marketSnapshot = window.MARKET_DATA || null;
const marketByStock = new Map();
const marketCandidatesByName = new Map();
(marketSnapshot?.stocks || []).forEach((stock) => {
  [stock.name, stock.requestedName, stock.apiName].filter(Boolean).forEach((name) => {
    if (!marketByStock.has(name)) marketByStock.set(name, stock);
    const candidates = marketCandidatesByName.get(name) || [];
    if (!candidates.some((item) => item.code === stock.code)) candidates.push(stock);
    marketCandidatesByName.set(name, candidates);
  });
});
const marketByCode = new Map(
  (marketSnapshot?.stocks || []).map((stock) => [stock.code, stock])
);
const entityMentions = review.entityResolution?.mentions || {};
const historySnapshot = window.HISTORY_DATA || null;
const historyByStock = new Map();
(historySnapshot?.stocks || []).forEach((stock) => {
  const market = marketByCode.get(stock.code);
  [stock.name, stock.apiName, stock.requestedName, market?.requestedName].filter(Boolean).forEach((name) => {
    historyByStock.set(name, stock);
  });
});
const screenSnapshot = window.SCREEN_DATA || null;
const strongWeakSnapshot = window.STRONG_WEAK_DATA || null;
const selectedScreenBoards = new Set();
const selectedScreenMarkets = new Set();
const selectedScreenRegions = new Set();
const sectorSnapshot = window.SECTOR_DATA || null;
const screenedStocks = [
  ...(screenSnapshot?.candidates || []),
  ...(screenSnapshot?.hardExcluded || [])
];
const screenedByStock = new Map(
  screenedStocks.map((stock) => [stock.name, stock])
);
const qualityByStock = new Map(
  (review.qualities || []).map((item) => [item.name, item])
);

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value;
}

document.title = `${review.meta.title} · 盘眼`;
setText("#breadcrumbDate", review.meta.date.replaceAll("-", "."));
setText("#sidebarPublishedAt", `${review.meta.publishedAt} · ${review.meta.author}`);
setText("#headerDate", `${review.meta.date.replaceAll("-", ".")} · 收盘复盘`);
setText("#publishedAt", `${review.meta.publishedAt} 已抓取`);
setText("#reviewSummary", review.meta.summary);
setText("#headerAuthor", review.meta.author);
setText("#paperDate", `${review.meta.date.replaceAll("-", ".")} · ${review.meta.publishedAt}`);
setText("#paperTitle", review.meta.title);
setText("#paperAuthor", review.meta.author);
const ladderStockCount = review.ladder.reduce((total, level) => total + level.stocks.length, 0);
const highestBoard = review.ladder[0].level;
const lowestBoard = review.ladder[review.ladder.length - 1].level;
setText("#ladderCount", `${ladderStockCount} 只 · ${highestBoard}板至${lowestBoard}板`);
setText("#ladderRisk", `原文列出${review.ladder.map((level) => level.label).join("、")}；最高高度为${highestBoard}板。`);

function signedPercent(value) {
  if (value == null) return "—";
  return `${Number(value) > 0 ? "+" : ""}${Number(value).toFixed(2)}%`;
}

function resolveMention(name) {
  const resolution = entityMentions[name];
  if (resolution) return resolution;
  const candidates = marketCandidatesByName.get(name) || [];
  if (candidates.length === 1) {
    return {
      raw: name,
      canonical: candidates[0].name,
      status: "resolved",
      confidence: 0.9,
      basis: ["行情简称唯一匹配"],
      candidates: candidates.map((stock) => ({
        name: stock.name,
        code: stock.code
      }))
    };
  }
  return null;
}

function canonicalStockName(name) {
  const resolution = resolveMention(name);
  return resolution?.status === "resolved" && resolution.canonical
    ? resolution.canonical
    : name;
}

function marketFor(name) {
  const canonical = canonicalStockName(name);
  const candidates = marketCandidatesByName.get(canonical) || [];
  if (candidates.length === 1) return candidates[0];
  if (candidates.length > 1) return null;
  return marketByStock.get(canonical) || screenedByStock.get(canonical) || null;
}

function historyFor(name) {
  return historyByStock.get(name) || null;
}

function marketLine(name) {
  const market = marketFor(name);
  if (!market) return '<span class="stock-market is-unavailable">行情待接入</span>';
  const changeClass = Number(market.changePercent) >= 0 ? "is-up" : "is-down";
  return `
    <span class="stock-market">
      <b>${escapeHtml(market.code)}</b>
      <span>${escapeHtml(market.price ?? "—")}</span>
      <em class="${changeClass}">${escapeHtml(signedPercent(market.changePercent))}</em>
      <span class="cap-tag">流通 ${escapeHtml(market.floatMarketCapYi ?? "—")}亿</span>
    </span>
  `;
}

if (marketSnapshot?.indices?.length) {
  $("#indexLine").innerHTML = `
    ${marketSnapshot.indices.map((index) => `
      <div class="index-item">
        <span>${escapeHtml(index.name)}</span>
        <strong>${escapeHtml(index.price ?? "—")}</strong>
        <em class="${Number(index.changePercent) >= 0 ? "is-up" : "is-down"}">${escapeHtml(signedPercent(index.changePercent))}</em>
      </div>
    `).join("")}
    <div class="index-coverage">
      <span>文章股票</span>
      <strong>${marketSnapshot.stocks.length} 只</strong>
      <small>行情已匹配</small>
    </div>
  `;
}

function updateIndexCoverage(viewName) {
  const coverage = $(".index-coverage");
  if (!coverage || !marketSnapshot) return;
  if (viewName === "screen" && screenSnapshot) {
    coverage.innerHTML = `
      <span>涨停结构</span>
      <strong>${screenSnapshot.candidateCount} / ${screenSnapshot.limitUpCount}</strong>
      <small>仅剔除 ST</small>
    `;
    return;
  }
  if (viewName === "sector" && sectorSnapshot) {
    const widest = [...sectorSnapshot.sectors].sort((a, b) => b.count - a.count)[0];
    coverage.innerHTML = `
      <span>板块宽度</span>
      <strong>${widest.count} 只</strong>
      <small>${escapeHtml(widest.name)} · 最高 ${sectorSnapshot.market.maxHeight} 板</small>
    `;
    return;
  }
  coverage.innerHTML = `
    <span>文章股票</span>
    <strong>${marketSnapshot.stocks.length} 只</strong>
    <small>行情已匹配</small>
  `;
}

if (marketSnapshot) {
  setText(
    "#marketSource",
    `盘眼 · ${marketSnapshot.source} · 快照 ${marketSnapshot.capturedAt.slice(0, 16).replace("T", " ")}`
  );
}

$$(".js-source-link").forEach((link) => {
  link.href = sourceUrl;
});

const calendarButton = $("#calendarButton");
const calendarPopover = $("#calendarPopover");
const refreshButton = $("#refreshButton");
const refreshPopover = $("#refreshPopover");
const refreshStatus = $("#refreshStatus");
const refreshApiBase = String(window.PAN_EYE_REFRESH_API || "").replace(/\/+$/, "");
const availableDates = window.AVAILABLE_DATES || [review.meta.date];
const [initialCalendarYear, initialCalendarMonth] = review.meta.date.split("-").map(Number);
let calendarYear = initialCalendarYear;
let calendarMonth = initialCalendarMonth;

function shanghaiDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${value.year}-${value.month}-${value.day}`;
}

function renderCalendar() {
  const monthDate = new Date(calendarYear, calendarMonth - 1, 1);
  const daysInMonth = new Date(calendarYear, calendarMonth, 0).getDate();
  const mondayOffset = (monthDate.getDay() + 6) % 7;
  setText(
    "#calendarMonthLabel",
    `${calendarYear}年${calendarMonth}月`
  );
  setText("#calendarDateLabel", review.meta.date.slice(5).replace("-", "."));

  const cells = Array.from({ length: mondayOffset }, () =>
    '<span class="calendar-day is-empty"></span>'
  );
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateValue = `${calendarYear}-${String(calendarMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const available = availableDates.includes(dateValue);
    const current = dateValue === review.meta.date;
    const className = [
      "calendar-day",
      available ? "is-available" : "",
      current ? "is-current" : ""
    ].filter(Boolean).join(" ");
    cells.push(`
      <button class="${className}" type="button" data-calendar-date="${dateValue}" ${available ? "" : "disabled"}>
        ${day}
      </button>
    `);
  }
  $("#calendarGrid").innerHTML = cells.join("");
}

function closeCalendar() {
  calendarPopover.hidden = true;
  calendarButton.setAttribute("aria-expanded", "false");
}

function closeRefresh() {
  refreshPopover.hidden = true;
  refreshButton.setAttribute("aria-expanded", "false");
}

function setRefreshStatus(message = "", state = "") {
  refreshStatus.textContent = message;
  refreshStatus.classList.toggle("is-success", state === "success");
  refreshStatus.classList.toggle("is-error", state === "error");
  refreshStatus.hidden = !message;
}

function positionMobilePopover(popover, trigger) {
  popover.classList.remove("is-mobile-anchored");
  popover.style.removeProperty("--mobile-popover-left");
  popover.style.removeProperty("--mobile-popover-top");
  popover.style.removeProperty("width");
  if (!window.matchMedia("(max-width: 620px)").matches) return;

  const rect = trigger.getBoundingClientRect();
  const maxWidth = popover === refreshPopover ? 246 : 286;
  const width = Math.min(maxWidth, window.innerWidth - 28);
  const centeredLeft = rect.left + rect.width / 2 - width / 2;
  const left = Math.max(14, Math.min(centeredLeft, window.innerWidth - width - 14));
  popover.style.setProperty("--mobile-popover-left", `${Math.round(left)}px`);
  popover.style.setProperty("--mobile-popover-top", `${Math.round(rect.bottom + 9)}px`);
  popover.style.width = `${Math.round(width)}px`;
  popover.classList.add("is-mobile-anchored");
}

calendarButton.addEventListener("click", () => {
  closeRefresh();
  const opening = calendarPopover.hidden;
  calendarPopover.hidden = !opening;
  if (opening) positionMobilePopover(calendarPopover, calendarButton);
  calendarButton.setAttribute("aria-expanded", String(opening));
});

refreshButton.addEventListener("click", () => {
  closeCalendar();
  const opening = refreshPopover.hidden;
  refreshPopover.hidden = !opening;
  if (opening) setRefreshStatus();
  if (opening) positionMobilePopover(refreshPopover, refreshButton);
  refreshButton.setAttribute("aria-expanded", String(opening));
});

window.addEventListener("resize", () => {
  if (!calendarPopover.hidden) positionMobilePopover(calendarPopover, calendarButton);
  if (!refreshPopover.hidden) positionMobilePopover(refreshPopover, refreshButton);
});

$$("[data-refresh-scope]").forEach((button) => {
  button.addEventListener("click", async () => {
    const scope = button.dataset.refreshScope;
    const targetDate = scope === "all" ? shanghaiDate() : review.meta.date;
    if (!refreshApiBase) {
      window.open(
        "https://github.com/plcnw/pan-eye-review/actions/workflows/daily-review.yml",
        "_blank",
        "noopener"
      );
      closeRefresh();
      return;
    }

    button.disabled = true;
    setRefreshStatus("正在提交…");
    try {
      const response = await fetch(`${refreshApiBase}/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope,
          date: targetDate
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || `提交失败 (${response.status})`);
      }
      setRefreshStatus(
        scope === "all"
          ? `${targetDate} 全量刷新已提交，约 1–2 分钟后刷新当前页面。`
          : scope === "article"
            ? `${targetDate} 文章刷新已提交，约 1–2 分钟后刷新当前页面。`
            : `${targetDate} 行情刷新已提交，约 1–2 分钟后刷新当前页面。`,
        "success"
      );
    } catch (error) {
      setRefreshStatus(
        `提交失败：${error instanceof Error ? error.message : "网络异常"}`,
        "error"
      );
    } finally {
      button.disabled = false;
    }
  });
});

$("#reloadPage").addEventListener("click", () => {
  const target = new URL(window.location.href);
  target.searchParams.set("_refresh", String(Date.now()));
  window.location.replace(target);
});

$("#calendarClose").addEventListener("click", closeCalendar);
$("#calendarPrev").addEventListener("click", () => {
  const previous = new Date(calendarYear, calendarMonth - 2, 1);
  calendarYear = previous.getFullYear();
  calendarMonth = previous.getMonth() + 1;
  renderCalendar();
});
$("#calendarNext").addEventListener("click", () => {
  const next = new Date(calendarYear, calendarMonth, 1);
  calendarYear = next.getFullYear();
  calendarMonth = next.getMonth() + 1;
  renderCalendar();
});
$("#calendarGrid").addEventListener("click", (event) => {
  const dateButton = event.target.closest("[data-calendar-date]");
  if (!dateButton) return;
  const selectedDate = dateButton.dataset.calendarDate;
  if (selectedDate === review.meta.date) {
    closeCalendar();
    return;
  }
  const inArchive = window.location.pathname.includes("/archive/");
  const archiveBase = inArchive
    ? ""
    : /pan-eye-standalone\.html$/.test(window.location.pathname)
      ? "pan-eye/archive/"
      : "archive/";
  window.location.href = `${archiveBase}${selectedDate}.html`;
});

document.addEventListener("click", (event) => {
  if (
    !calendarPopover.hidden &&
    !event.target.closest(".calendar-control")
  ) {
    closeCalendar();
  }
  if (
    !refreshPopover.hidden &&
    !event.target.closest(".refresh-control")
  ) {
    closeRefresh();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !calendarPopover.hidden) closeCalendar();
  if (event.key === "Escape" && !refreshPopover.hidden) closeRefresh();
});

renderCalendar();

$("#metricStrip").innerHTML = review.metrics.map((metric) => `
  <div class="metric-cell${metric.primary ? " is-primary" : ""}">
    <span>${escapeHtml(metric.label)}</span>
    <strong>${escapeHtml(metric.value)}</strong>
    <small>${escapeHtml(metric.detail)}</small>
  </div>
`).join("");

const viewButtons = $$("[data-view]");
const views = $$(".view");
const tabs = $$(".view-tab");
const viewOrder = [
  "today",
  "screen",
  "sector",
  "opportunities",
  "atlas-history",
  "atlas-daily",
  "pools",
  "article",
  "questions"
];
let lastAtlasState = null;

function applyAtlasHeader(state = lastAtlasState) {
  const mode = state?.mode === "daily" ? "daily" : "history";
  const title = mode === "daily" ? "当日地域" : "历史周期";
  const summary = mode === "daily"
    ? "导入当日涨停名单，按地区、题材与股票档案重新组织当日盘面。"
    : "以真实交易日丈量涨停周期，串联连板高度、二波结构、题材标签与同周期龙头。";
  setText("#pageTitle", title);
  setText("#headerDate", mode === "daily" ? "当日地域复盘 · 手动导入" : "历史周期档案 · 2023.12—2027");
  setText("#publishedAt", mode === "daily" ? "名单仅保存在本机" : "连续样本持续更新");
  setText("#syncTitle", mode === "daily" ? "当日名单本地保存" : "历史周期已载入");
  setText("#sidebarPublishedAt", mode === "daily" ? "地区 · 题材 · 个股档案" : "连板 · 二波 · 情绪周期");
  setText("#reviewSummary", summary);
  document.title = `${title} · 盘眼`;
}

function switchView(viewName) {
  if (!viewOrder.includes(viewName)) return;
  const atlasMode = viewName === "atlas-history"
    ? "history"
    : viewName === "atlas-daily"
      ? "daily"
      : null;
  const targetViewName = atlasMode ? "atlas" : viewName;

  views.forEach((view) => {
    const active = view.id === `view-${targetViewName}`;
    view.hidden = !active;
    view.classList.toggle("is-active", active);
  });

  tabs.forEach((tab) => {
    const active = tab.dataset.view === viewName;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  $$(".nav-item").forEach((item) => {
    const parentView = ["article", "questions"].includes(viewName)
      ? "today"
      : viewName;
    item.classList.toggle("is-active", item.dataset.view === parentView);
  });

  const activeView = $(`#view-${targetViewName}`);
  if (activeView) {
    activeView.scrollIntoView({
      block: "start",
      behavior: ["screen", "sector", "opportunities", "atlas-history", "atlas-daily", "pools"].includes(viewName)
        ? "auto"
        : "smooth"
    });
  }

  document.body.classList.toggle(
    "is-module-view",
    ["screen", "sector", "opportunities", "atlas-history", "atlas-daily", "pools"].includes(viewName)
  );
  document.body.classList.toggle("is-atlas-view", Boolean(atlasMode));
  document.body.classList.toggle("is-screen-view", viewName === "screen");
  updateIndexCoverage(viewName);
  if (atlasMode) {
    lastAtlasState = { mode: atlasMode };
    if (typeof window.setReviewMode === "function") window.setReviewMode(atlasMode);
    applyAtlasHeader(lastAtlasState);
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  } else if (viewName === "pools") {
    setText("#pageTitle", "股票池");
    setText("#headerDate", "我的股票池 · 卡位记忆模型");
    setText("#publishedAt", `${window.POOL_MODEL_DATA?.generatedFrom?.reviewDays || 0} 个复盘日`);
    setText("#syncTitle", "股票池独立保存");
    setText("#sidebarPublishedAt", "支持本机与线上加密同步");
    setText("#reviewSummary", "维护自己的观察池，录入模型选股，并查看基于历史卡位结果生成的透明倾向。");
    window.PanEyeStockPools?.onShow?.();
  } else if (viewName === "screen" && screenSnapshot) {
    setText("#pageTitle", "全市场初筛");
    setText("#headerDate", `${review.meta.date.replaceAll("-", ".")} · 全市场`);
    setText(
      "#publishedAt",
      `${screenSnapshot.capturedAt.slice(11, 16)} 行情快照`
    );
    setText("#syncTitle", "全市场行情已同步");
    setText(
      "#sidebarPublishedAt",
      `${screenSnapshot.marketCount} 只 · ${screenSnapshot.capturedAt.slice(5, 10)}`
    );
    setText("#reviewSummary", "");
  } else if (viewName === "sector" && sectorSnapshot) {
    setText("#pageTitle", "板块发酵");
    setText("#headerDate", `${review.meta.date.replaceAll("-", ".")} · 板块结构`);
    setText("#publishedAt", `${review.meta.publishedAt} 收盘数据`);
    setText("#syncTitle", "板块数据已同步");
    setText(
      "#sidebarPublishedAt",
      `${sectorSnapshot.sectors.length} 个板块 · 日内收盘`
    );
    setText(
      "#reviewSummary",
      `涨停 ${sectorSnapshot.market.limitUpCount} 只，最高 ${sectorSnapshot.market.maxHeight} 板；航天宽度第一，消费高度第一。`
    );
  } else if (viewName === "opportunities") {
    setText("#pageTitle", "机会推演");
    setText("#headerDate", "市场事件 · 个人交易路径");
    setText("#publishedAt", "浏览器本地保存");
    setText("#syncTitle", "推演记录独立保存");
    setText("#sidebarPublishedAt", "不覆盖每日复盘数据");
    setText(
      "#reviewSummary",
      "把市场事件拆成多个机会方向，记录推演逻辑、观察对象、成立条件与失效条件。"
    );
  } else {
    setText("#pageTitle", "刺大复盘");
    setText("#headerDate", `${review.meta.date.replaceAll("-", ".")} · 收盘复盘`);
    setText("#publishedAt", `${review.meta.publishedAt} 已抓取`);
    setText("#syncTitle", "今日原文已同步");
    setText("#sidebarPublishedAt", `${review.meta.publishedAt} · ${review.meta.author}`);
    setText("#reviewSummary", review.meta.summary);
  }
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

window.addEventListener("pan-eye-atlas-mode", (event) => {
  const mode = event.detail?.mode === "daily" ? "daily" : "history";
  lastAtlasState = { mode };
  const atlasView = $("#view-atlas");
  if (atlasView && !atlasView.hidden) applyAtlasHeader(lastAtlasState);
});

tabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    switchView(tabs[nextIndex].dataset.view);
  });
});

function findThemeStock(name) {
  for (const theme of review.themes) {
    if (theme.stocks.includes(name)) {
      return {
        level: "首板",
        brief: `原文首板方向：${theme.name}。`,
        flags: ["首板池", theme.name],
        mentions: [[theme.name, `${name}。${theme.notes.join(" ")}`]],
        related: theme.stocks.filter((stock) => stock !== name).slice(0, 4)
      };
    }
  }
  return null;
}

function getDossier(name) {
  const canonicalName = canonicalStockName(name);
  if (stockDossiers[canonicalName]) return stockDossiers[canonicalName];
  if (findThemeStock(canonicalName)) return findThemeStock(canonicalName);

  const screened = screenedByStock.get(canonicalName);
  if (!screened) {
    const resolution = resolveMention(name);
    const candidates = resolution?.candidates?.map((item) => item.name).filter(Boolean) || [];
    return {
      level: "待确认",
      brief: candidates.length
        ? `原文提及“${name}”，候选：${candidates.join("、")}。`
        : `原文提及“${name}”，暂未找到唯一股票。`,
      flags: ["待确认"],
      mentions: [["原帖提及", name]],
      related: []
    };
  }
  const boardLabel =
    screened.boardHeight == null ? "历史待核验" : `${screened.boardHeight}板`;
  const reasons = [
    `${boardLabel} · 流通市值 ${screened.floatMarketCapYi ?? "—"} 亿`,
    screened.boardHeight >= 2
      ? "连板 · 仅剔除 ST，保留观察"
      : "首板 · 仅剔除 ST，保留观察"
  ];
  return {
    level: boardLabel,
    brief: reasons.join("；"),
    flags: ["全市场初筛", "保留", ...(screened.boardHeight >= 2 ? ["连板"] : [])],
    mentions: [["筛选依据", reasons.join("；")]],
    related: []
  };
}

function mentionBadges(profile, context = "ladder") {
  const currentCategory = context === "quality" ? "气质股" : "梯队";
  const flags = profile.flags.filter((flag) => flag !== currentCategory && flag !== "梯队");
  return flags.map((flag) => {
    const extra = flag === "气质股" && profile.score ? ` ${profile.score}` : "";
    return `<span class="mention-badge" data-type="${escapeHtml(flag)}">${escapeHtml(flag)}${escapeHtml(extra)}</span>`;
  }).join("");
}

$("#ladderBoard").innerHTML = review.ladder.map((level) => `
  <section class="ladder-level compact-level">
    <div class="level-marker">
      <strong>${level.level}</strong>
      <span>${escapeHtml(level.label)}</span>
    </div>
    <div class="ladder-stock-grid compact-grid">
      ${level.stocks.map((stock) => {
        const profile = getDossier(stock.name);
        return `
          <button class="stock-node" type="button" data-stock="${escapeHtml(stock.name)}">
            <span class="stock-node-top">
              <strong>${escapeHtml(stock.name)}</strong>
              <span class="stock-role">${escapeHtml(stock.role)}</span>
            </span>
            <span class="stock-brief">${escapeHtml(profile?.brief || stock.note)}</span>
            ${marketLine(stock.name)}
            <span class="stock-badges">${profile ? mentionBadges(profile, "ladder") : ""}</span>
            <span class="stock-open">原帖全部提及 <i>↗</i></span>
          </button>
        `;
      }).join("")}
    </div>
  </section>
`).join("");

$("#qualityList").innerHTML = review.qualities.map((item) => {
  const profile = getDossier(item.name);
  return `
    <button class="quality-stock-card" type="button" data-stock="${escapeHtml(item.name)}">
      <span class="quality-stock-top">
        <span>
          <strong>${escapeHtml(item.name)}</strong>
          <em>${escapeHtml(profile.level)}</em>
        </span>
        <strong class="quality-number">${escapeHtml(item.score)}</strong>
      </span>
      <span class="quality-stock-quote">${escapeHtml(item.quote)}</span>
      <span class="quality-stock-aside">${escapeHtml(item.aside)}</span>
      ${marketLine(item.name)}
      <span class="stock-badges">${mentionBadges(profile, "quality")}</span>
    </button>
  `;
}).join("");

$("#crossReference").innerHTML = review.crossReferences.map((name) => {
  const profile = getDossier(name);
  const resolution = resolveMention(name);
  const candidates = resolution?.candidates?.map((item) => item.name).filter(Boolean) || [];
  const pending = resolution && resolution.status !== "resolved";
  if (pending) {
    const detail = candidates.length
      ? `候选：${candidates.join(" / ")}`
      : resolution.status === "group"
        ? "动态股票池"
        : resolution.status === "theme"
          ? "板块方向"
        : "待确认";
    return `
      <span class="cross-stock is-pending" data-entity-status="${escapeHtml(resolution.status)}">
        <strong>${escapeHtml(name)}</strong>
        <span>${escapeHtml(detail)}</span>
      </span>
    `;
  }
  const canonicalName = canonicalStockName(name);
  const aliasNote = canonicalName !== name ? `原文“${name}” · ` : "";
  return `
    <button class="cross-stock" type="button" data-stock="${escapeHtml(canonicalName)}">
      <strong>${escapeHtml(canonicalName)}</strong>
      <span>${escapeHtml(aliasNote + (profile ? profile.flags.join(" · ") : "原帖提及"))}</span>
    </button>
  `;
}).join("");

$("#questionEntryText").textContent = `思考题里有${review.questions.flatMap((question) => question.related).filter((name, index, list) => list.indexOf(name) === index).slice(0, 5).join("、")}。`;

$("#originalArticle").innerHTML = `
  <section class="article-section" id="article-first">
    <h3>首板</h3>
    ${review.themes.map((theme) => `
      <div class="article-section" id="theme-${theme.id}">
        <h3>${escapeHtml(theme.name)}</h3>
        <p class="article-stocks">${theme.stocks.map((stock) => `<button class="stock stock-link" type="button" data-stock="${escapeHtml(stock)}">${escapeHtml(stock)}</button>`).join("，")}</p>
        <p class="article-note-label">首封时间</p>
        <div class="article-notes">${theme.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}</div>
      </div>
    `).join("")}
    <p class="article-note-label">首板总结</p>
    <div class="article-notes">${review.summary.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}</div>
  </section>
  <hr class="article-divider">
  <section class="article-section" id="article-ladder">
    <h3>梯队晋级</h3>
    ${review.ladder.slice().reverse().map((level) => `
      <p class="article-note-label">${escapeHtml(level.label)}晋级</p>
      <div class="article-notes">
        ${level.stocks.map((stock) => `<p><button class="stock stock-link" type="button" data-stock="${escapeHtml(stock.name)}">${escapeHtml(stock.name)}</button>，${escapeHtml(stock.note)}</p>`).join("")}
      </div>
    `).join("")}
  </section>
  <hr class="article-divider">
  <section class="article-section" id="article-plan">
    <h3>观察计划</h3>
    <div class="article-notes">
      ${review.articleSections.observation.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}
    </div>
  </section>
  <section class="article-section" id="article-high">
    <h3>高标情绪</h3>
    <div class="article-notes">
      ${review.articleSections.highSentiment.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}
    </div>
  </section>
  <section class="article-section" id="article-auction">
    <h3>竞价最优解</h3>
    <div class="article-notes">
      ${review.articleSections.auction.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}
    </div>
  </section>
  <section class="article-section" id="article-quality">
    <h3>气质股</h3>
    <div class="article-notes">
      ${review.articleSections.quality.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}
    </div>
  </section>
  <section class="article-section" id="article-question">
    <h3>思考题</h3>
    <div class="article-notes">
      ${review.articleSections.questions.map((note, index) => `<p>${index + 1}. ${escapeHtml(note)}</p>`).join("")}
    </div>
  </section>
`;

$("#articleIndex").innerHTML = [
  ["article-first", "首板全景"],
  ["article-ladder", "梯队晋级"],
  ["article-plan", "观察计划"],
  ["article-high", "高标情绪"],
  ["article-auction", "竞价最优解"],
  ["article-quality", "气质股"],
  ["article-question", "思考题"]
].map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");

$("#observationRibbon").innerHTML = review.observations.map((item, index) => `
  <div>
    <span>${escapeHtml(item.label || `观察 ${String(index + 1).padStart(2, "0")}`)}</span>
    <strong>${escapeHtml(item.title)}</strong>
  </div>
`).join("");

$("#questionsGrid").innerHTML = review.questions.map((question) => `
  <article class="question-card">
    <div class="question-meta">
      <span>${escapeHtml(question.label)}</span>
      <span>作者原问</span>
    </div>
    <h3>${escapeHtml(question.title)}</h3>
    <p>${escapeHtml(question.detail)}</p>
    <div class="related-stocks">
      <span>相关股票</span>
      ${question.related.map((name) => `<button type="button" data-stock="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}
    </div>
    <label>
      <span class="sr-only">回答：${escapeHtml(question.title)}</span>
      <textarea rows="5" data-answer="${escapeHtml(question.id)}" placeholder="写下你的判断与证据…"></textarea>
    </label>
  </article>
`).join("");

const SCREEN_MARKET_LABELS = {
  shMain: "沪市主板",
  szMain: "深市主板",
  star: "科创板",
  chinext: "创业板",
  other: "其他"
};

function screenStockRegion(stock) {
  return typeof window.PAN_EYE_LOOKUP_REGION === "function"
    ? window.PAN_EYE_LOOKUP_REGION(stock.code, stock.name)
    : "";
}

function screenMarketOf(stock) {
  const code = String(stock.code || "");
  if (code.startsWith("688") || code.startsWith("689")) return "star";
  if (code.startsWith("30")) return "chinext";
  if (code.startsWith("6")) return "shMain";
  if (code.startsWith("0")) return "szMain";
  return "other";
}

const SCREEN_BOARD_LABELS = {
  first: "首板",
  multi: "二板以上"
};

function screenStockTier(boardHeight) {
  const height = Number(boardHeight);
  if (!Number.isInteger(height) || height < 1) {
    return { label: "待核验", tone: "unknown" };
  }
  const labels = ["首板", "二板", "三板", "四板", "五板", "六板", "七板", "八板", "九板", "十板"];
  return {
    label: labels[height - 1] || `${height}板`,
    tone: height >= 3 ? "high" : height === 2 ? "second" : "first"
  };
}

function screenStockAnnotations(stock) {
  const canonicalName = canonicalStockName(stock?.name);
  const profile = stockDossiers[canonicalName] || getDossier(canonicalName);
  const quality = qualityByStock.get(canonicalName) || qualityByStock.get(stock?.name);
  const sections = new Set(
    (profile?.mentions || [])
      .map((mention) => (Array.isArray(mention) ? mention[0] : null))
      .filter(Boolean)
  );
  const isQuality =
    Boolean(quality) ||
    profile?.flags?.includes("气质股") ||
    sections.has("气质股");
  const isAuction =
    profile?.flags?.includes("竞价最优解") ||
    sections.has("竞价最优解");
  const rawScore = quality?.score ?? profile?.score;
  return {
    tier: screenStockTier(stock?.boardHeight),
    isQuality,
    qualityScore: rawScore == null || rawScore === "" ? "" : String(rawScore),
    isAuction
  };
}

function renderScreenStockTags(stock) {
  const annotations = screenStockAnnotations(stock);
  const tags = [
    `<span class="screen-stock-tag is-tier is-tier-${annotations.tier.tone}" data-screen-tag="tier">${escapeHtml(annotations.tier.label)}</span>`
  ];
  if (annotations.isQuality) {
    const score = annotations.qualityScore ? ` ${annotations.qualityScore}` : "";
    tags.push(
      `<span class="screen-stock-tag is-quality" data-screen-tag="quality">气质股${escapeHtml(score)}</span>`
    );
  }
  if (annotations.isAuction) {
    tags.push(
      '<span class="screen-stock-tag is-auction" data-screen-tag="auction">竞价最优解</span>'
    );
  }
  return `<span class="screen-stock-tags">${tags.join("")}</span>`;
}

const STRONG_WEAK_PRESENTATION = {
  strong: {
    label: "强势",
    tone: "strong",
    summary: "三项弱势预警均未触发，赚钱效应与封板质量同步处于健康区间。"
  },
  "leaning-strong": {
    label: "偏强",
    tone: "leaning-strong",
    summary: "仅少数弱势预警触发，当前不构成弱势确认，按模式内节奏执行。"
  },
  "leaning-weak": {
    label: "偏弱",
    tone: "leaning-weak",
    summary: "已出现两项弱势预警，先按防守预案处理，观察剩余一项是否继续恶化。"
  },
  weak: {
    label: "弱势",
    tone: "weak",
    summary: "弱转弱的三项条件全部成立，大回撤风险升高，进入仓位防守。"
  }
};

function strongWeakPositionAdvice(row) {
  const status = row?.status || "leaning-weak";
  if (status === "weak") {
    return {
      eyebrow: "弱势纪律",
      headline: "总仓 ≤ 5成",
      detail: "三项弱势条件全部确认。总仓不超过 5 成，单票单仓控制在 1–2 成，只做高确定性机会。",
      tone: "weak"
    };
  }
  if (status === "leaning-weak") {
    return {
      eyebrow: "防守预案",
      headline: "总仓 ≤ 5成",
      detail: "已触发 2/3 项弱势预警，先按弱势纪律防守；总仓不超过 5 成，单票单仓 1–2 成。",
      tone: "leaning-weak"
    };
  }
  if (status === "strong") {
    return {
      eyebrow: "强势环境",
      headline: "模式内执行",
      detail: "未触发弱势预警，不套用弱势减仓条件；单票单仓仍以 1–2 成为纪律，不因强势而集中。",
      tone: "strong"
    };
  }
  return {
    eyebrow: "未确认弱势",
    headline: "不启用 5成上限",
    detail: "仅 1/3 项弱势预警，当前不自动把总仓压到 5 成；单票单仓保持 1–2 成，其余仓位等强信号确认。",
    tone: "leaning-strong"
  };
}

function strongWeakPercent(value, digits = 2) {
  if (value == null || !Number.isFinite(Number(value))) return "—";
  const number = Number(value);
  return `${number > 0 ? "+" : ""}${number.toFixed(digits)}%`;
}

function strongWeakChartSvg(history) {
  const rows = (history || []).filter(
    (row) =>
      row.yesterdayLimitUpPerformance?.value != null &&
      row.yesterdayBrokenPerformance?.value != null &&
      row.limitUpBrokenRatio != null
  );
  if (!rows.length) {
    return '<div class="strong-weak-chart-empty">暂无连续交易日样本</div>';
  }
  const width = 920;
  const height = 306;
  const left = 48;
  const right = 18;
  const top = 29;
  const upperBottom = 179;
  const barTop = 218;
  const barBottom = 273;
  const plotWidth = width - left - right;
  const upperHeight = upperBottom - top;
  const barHeight = barBottom - barTop;
  const values = rows.flatMap((row) => [
    row.yesterdayLimitUpPerformance.value,
    row.yesterdayBrokenPerformance.value,
    row.rollingLimitUpPerformance
  ]).filter((value) => value != null);
  const domainMax = Math.max(4, Math.ceil(Math.max(...values.map((value) => Math.abs(value)), 2) + 0.8));
  const y = (value) => top + ((domainMax - value) / (domainMax * 2)) * upperHeight;
  const x = (index) => left + (rows.length === 1 ? plotWidth / 2 : (index / (rows.length - 1)) * plotWidth);
  const maxRatio = Math.max(4, Math.ceil(Math.max(...rows.map((row) => row.limitUpBrokenRatio), 2)));
  const ratioY = (value) => barBottom - (value / maxRatio) * barHeight;
  const statusColor = {
    strong: "#2f7466",
    "leaning-strong": "#52768d",
    "leaning-weak": "#a66e25",
    weak: "#aa4329"
  };
  const ticks = [];
  for (let value = -domainMax; value <= domainMax; value += 2) ticks.push(value);
  const grid = ticks.map((tick) => `
    <line x1="${left}" y1="${y(tick)}" x2="${width - right}" y2="${y(tick)}" class="sw-grid-line"></line>
    <text x="${left - 9}" y="${y(tick) + 3}" text-anchor="end" class="sw-axis-text">${tick > 0 ? "+" : ""}${tick}%</text>
  `).join("");
  const pathFor = (getter) => {
    let started = false;
    return rows.map((row, index) => {
      const value = getter(row);
      if (value == null || !Number.isFinite(Number(value))) return "";
      const command = started ? "L" : "M";
      started = true;
      return `${command} ${x(index).toFixed(1)} ${y(value).toFixed(1)}`;
    }).filter(Boolean).join(" ");
  };
  const limitUpPath = pathFor((row) => row.yesterdayLimitUpPerformance.value);
  const rollingPath = pathFor((row) => row.rollingLimitUpPerformance);
  const brokenPath = pathFor((row) => row.yesterdayBrokenPerformance.value);
  const dots = rows.map((row, index) => `
    <circle cx="${x(index)}" cy="${y(row.yesterdayLimitUpPerformance.value)}" r="2.7" class="sw-dot is-limit-up"></circle>
    <circle cx="${x(index)}" cy="${y(row.yesterdayBrokenPerformance.value)}" r="2.4" class="sw-dot is-broken"></circle>
  `).join("");
  const statusBand = rows.map((row, index) => {
    const segmentWidth = plotWidth / rows.length;
    return `<rect x="${(left + index * segmentWidth + 1.5).toFixed(1)}" y="9" width="${Math.max(2, segmentWidth - 3).toFixed(1)}" height="4" rx="2" fill="${statusColor[row.status] || "#766f66"}"></rect>`;
  }).join("");
  const bars = rows.map((row, index) => {
    const barWidth = Math.max(7, Math.min(18, (plotWidth / rows.length) * 0.46));
    const topY = ratioY(row.limitUpBrokenRatio);
    const risky = row.checks?.limitUpBrokenRatio;
    return `<rect x="${(x(index) - barWidth / 2).toFixed(1)}" y="${topY.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(1, barBottom - topY).toFixed(1)}" rx="2.5" class="sw-ratio-bar${risky ? " is-risk" : ""}"></rect>`;
  }).join("");
  const labels = rows.map((row, index) => {
    const show =
      index === 0 ||
      index === rows.length - 1 ||
      index % Math.max(1, Math.ceil(rows.length / 6)) === 0;
    return show
      ? `<text x="${x(index)}" y="296" text-anchor="middle" class="sw-axis-text">${escapeHtml(row.date.slice(5).replace("-", "."))}</text>`
      : "";
  }).join("");
  const currentX = x(rows.length - 1);
  return `
    <svg class="strong-weak-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="近 ${rows.length} 个交易日强弱势指标图">
      ${statusBand}
      ${grid}
      <line x1="${left}" y1="${y(2)}" x2="${width - right}" y2="${y(2)}" class="sw-threshold-line is-limit"></line>
      <text x="${left + 5}" y="${y(2) - 5}" class="sw-threshold-label">涨停表现防守线 +2%</text>
      <line x1="${left}" y1="${y(-1.5)}" x2="${width - right}" y2="${y(-1.5)}" class="sw-threshold-line is-broken"></line>
      <text x="${left + 5}" y="${y(-1.5) + 13}" class="sw-threshold-label">炸板跌幅防守线 -1.5%</text>
      <line x1="${currentX}" y1="${top}" x2="${currentX}" y2="${barBottom}" class="sw-current-line"></line>
      <path d="${limitUpPath}" class="sw-line is-limit-up"></path>
      <path d="${rollingPath}" class="sw-line is-rolling"></path>
      <path d="${brokenPath}" class="sw-line is-broken"></path>
      ${dots}
      <line x1="${left}" y1="${barBottom}" x2="${width - right}" y2="${barBottom}" class="sw-baseline"></line>
      ${bars}
      <line x1="${left}" y1="${ratioY(2)}" x2="${width - right}" y2="${ratioY(2)}" class="sw-threshold-line is-ratio"></line>
      <text x="${width - right}" y="${ratioY(2) - 5}" text-anchor="end" class="sw-threshold-label">涨停 / 炸板 ≤ 2×</text>
      <text x="${left}" y="${barTop - 8}" class="sw-panel-label">涨停 / 炸板倍数</text>
      ${labels}
    </svg>
  `;
}

function renderStrongWeakPanel() {
  const panel = $("#strongWeakPanel");
  if (!panel) return;
  const current = strongWeakSnapshot?.current;
  if (!current) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  const status = STRONG_WEAK_PRESENTATION[current.status] || STRONG_WEAK_PRESENTATION["leaning-weak"];
  const advice = strongWeakPositionAdvice(current);
  const limit = current.yesterdayLimitUpPerformance || {};
  const broken = current.yesterdayBrokenPerformance || {};
  const ratioText = current.limitUpBrokenRatio == null ? "—" : `${Number(current.limitUpBrokenRatio).toFixed(2)}×`;
  const checks = [
    {
      key: "limit-trend",
      index: "01",
      label: "涨停表现",
      met: current.checks?.limitUpTrend,
      value: strongWeakPercent(current.rollingLimitUpPerformance),
      suffix: "近 5 日均值",
      detail: `今日 ${strongWeakPercent(limit.value)} · 阈值 ≤ +2.00%`
    },
    {
      key: "limit-broken-ratio",
      index: "02",
      label: "涨停 / 炸板",
      met: current.checks?.limitUpBrokenRatio,
      value: ratioText,
      suffix: `${current.limitUpCount} 只 / ${current.brokenCount} 只`,
      detail: "阈值 ≤ 2.00×"
    },
    {
      key: "broken-performance",
      index: "03",
      label: "昨日炸板表现",
      met: current.checks?.brokenPerformance,
      value: strongWeakPercent(broken.value),
      suffix: "今日等权",
      detail: "阈值 ≤ -1.50%"
    }
  ];
  const checksHtml = checks.map((check) => `
    <article class="strong-weak-check ${check.met ? "is-risk" : "is-safe"}" data-strong-weak-check="${check.key}">
      <header>
        <span><i>${check.index}</i>${escapeHtml(check.label)}</span>
        <em>${check.met ? "触发预警" : "正常"}</em>
      </header>
      <strong>${escapeHtml(check.value)}<small>${escapeHtml(check.suffix)}</small></strong>
      <p>${escapeHtml(check.detail)}</p>
    </article>
  `).join("");
  const note = strongWeakSnapshot.methodology?.notes?.[1] || "“涨停表现长期维持两个点以内”以近 5 个交易日均值作为可验证口径。";
  panel.innerHTML = `
    <header class="strong-weak-header">
      <div>
        <span class="eyebrow">MARKET TEMPERATURE</span>
        <h3>强弱势统计与当日仓位</h3>
      </div>
      <div class="strong-weak-header-meta">
        <span class="strong-weak-asof">截至 ${escapeHtml(strongWeakSnapshot.asOf.replaceAll("-", "."))} 收盘</span>
        <span class="strong-weak-verdict is-${status.tone}"><i></i>${escapeHtml(status.label)} · ${current.riskCount}/3 预警</span>
      </div>
    </header>
    <div class="strong-weak-overview">
      <article class="strong-weak-position is-${advice.tone}">
        <span>${escapeHtml(advice.eyebrow)}</span>
        <strong>${escapeHtml(advice.headline)}</strong>
        <p>${escapeHtml(advice.detail)}</p>
        <footer><b>单票单仓</b><em>1–2 成</em></footer>
      </article>
      <div class="strong-weak-checks">${checksHtml}</div>
    </div>
    <div class="strong-weak-chart-card">
      <header>
        <div>
          <strong>近 ${strongWeakSnapshot.history?.length || 0} 个交易日统计</strong>
          <span>${escapeHtml(status.summary)}</span>
        </div>
        <div class="strong-weak-legend" aria-label="图例">
          <span><i class="is-status"></i>强弱状态带</span>
          <span><i class="is-limit-up"></i>昨日涨停日表现</span>
          <span><i class="is-rolling"></i>5 日均值</span>
          <span><i class="is-broken"></i>昨日炸板日表现</span>
          <span><i class="is-ratio"></i>涨停 / 炸板倍数</span>
        </div>
      </header>
      <div class="strong-weak-chart-scroll">${strongWeakChartSvg(strongWeakSnapshot.history)}</div>
      <p class="strong-weak-footnote">
        ${escapeHtml(note)} 昨日涨停样本 ${Number(limit.sampleCount || 0)} 只，昨日炸板样本 ${Number(broken.sampleCount || 0)} 只；数据源为${escapeHtml(strongWeakSnapshot.source || "公开行情")}。
      </p>
    </div>
  `;
}

function screenBoardKey(stock) {
  if (stock.boardHeight === 1) return "first";
  if (stock.boardHeight != null && stock.boardHeight >= 2) return "multi";
  return "unknown";
}

function summarizeScreenSelection(selected, labels, allLabel) {
  if (!selected.size) return allLabel;
  const values = [...selected].map((value) => labels[value] || value);
  if (values.length <= 2) return values.join("、");
  return `${values.slice(0, 2).join("、")} +${values.length - 2}`;
}

function screenMultiOption(value, label, checked) {
  return `
    <label class="screen-multi-option">
      <input type="checkbox" value="${escapeHtml(value)}"${checked ? " checked" : ""}>
      <span>${escapeHtml(label)}</span>
    </label>
  `;
}

function renderScreenFilterPanels() {
  if (!screenSnapshot) return;
  const candidates = screenSnapshot.candidates || [];
  const boardCounts = { first: 0, multi: 0 };
  const marketCounts = new Map();
  const regionCounts = new Map();
  candidates.forEach((stock) => {
    const boardKey = screenBoardKey(stock);
    if (boardCounts[boardKey] != null) boardCounts[boardKey] += 1;
    const marketKey = screenMarketOf(stock);
    marketCounts.set(marketKey, (marketCounts.get(marketKey) || 0) + 1);
    const region = screenStockRegion(stock);
    if (region) regionCounts.set(region, (regionCounts.get(region) || 0) + 1);
  });

  const allowedMarkets = new Set(
    ["shMain", "szMain", "star", "chinext"].filter((key) => marketCounts.has(key))
  );
  if (marketCounts.get("other")) allowedMarkets.add("other");
  [...selectedScreenMarkets].forEach((key) => {
    if (!allowedMarkets.has(key)) selectedScreenMarkets.delete(key);
  });

  [...selectedScreenRegions].forEach((region) => {
    if (!regionCounts.has(region)) selectedScreenRegions.delete(region);
  });

  const clearButton = '<button class="screen-multi-clear" type="button" data-screen-clear>清空选择</button>';
  const boardPanel = $('.screen-filter-control[data-multi-key="board"] .screen-multi-panel');
  if (boardPanel) {
    boardPanel.innerHTML =
      screenMultiOption("first", `首板 · ${boardCounts.first}`, selectedScreenBoards.has("first")) +
      screenMultiOption("multi", `二板以上 · ${boardCounts.multi}`, selectedScreenBoards.has("multi")) +
      clearButton;
  }

  const marketPanel = $('.screen-filter-control[data-multi-key="market"] .screen-multi-panel');
  if (marketPanel) {
    marketPanel.innerHTML =
      ["shMain", "szMain", "star", "chinext", "other"]
        .filter((key) => allowedMarkets.has(key))
        .map((key) => screenMultiOption(key, `${SCREEN_MARKET_LABELS[key]} · ${marketCounts.get(key) || 0}`, selectedScreenMarkets.has(key)))
        .join("") + clearButton;
  }

  const regionPanel = $('.screen-filter-control[data-multi-key="region"] .screen-multi-panel');
  if (regionPanel) {
    const regions = [...regionCounts.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN")
    );
    regionPanel.innerHTML = regions.length
      ? regions.map(([region, count]) =>
          screenMultiOption(region, `${region} · ${count}`, selectedScreenRegions.has(region))
        ).join("") + clearButton
      : '<p class="screen-multi-empty">地域待匹配</p>';
  }

  const boardLabel = $('.screen-filter-control[data-multi-key="board"] .screen-multi-label');
  if (boardLabel) boardLabel.textContent = summarizeScreenSelection(selectedScreenBoards, SCREEN_BOARD_LABELS, "全部连板");
  const marketLabel = $('.screen-filter-control[data-multi-key="market"] .screen-multi-label');
  if (marketLabel) marketLabel.textContent = summarizeScreenSelection(selectedScreenMarkets, SCREEN_MARKET_LABELS, "全部市场");
  const regionLabel = $('.screen-filter-control[data-multi-key="region"] .screen-multi-label');
  if (regionLabel) regionLabel.textContent = summarizeScreenSelection(selectedScreenRegions, {}, "全部地域");
}

function closeScreenFilterPanels() {
  $$(".screen-filter-control").forEach((control) => {
    const panel = control.querySelector(".screen-multi-panel");
    const trigger = control.querySelector(".screen-multi-trigger");
    if (panel) panel.hidden = true;
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

function renderScreening() {
  if (!screenSnapshot) return;
  renderScreenFilterPanels();

  const allStocks = (screenSnapshot.candidates || []).slice().sort(
    (a, b) =>
      (b.boardHeight || 0) - (a.boardHeight || 0) ||
      (b.amount || 0) - (a.amount || 0)
  );
  const rows = allStocks.filter((stock) => {
    const boardOk = !selectedScreenBoards.size || selectedScreenBoards.has(screenBoardKey(stock));
    const marketOk = !selectedScreenMarkets.size || selectedScreenMarkets.has(screenMarketOf(stock));
    const regionOk = !selectedScreenRegions.size || selectedScreenRegions.has(screenStockRegion(stock));
    return boardOk && marketOk && regionOk;
  });
  const activeLabels = [];
  if (selectedScreenBoards.size) activeLabels.push(summarizeScreenSelection(selectedScreenBoards, SCREEN_BOARD_LABELS, "全部连板"));
  if (selectedScreenMarkets.size) activeLabels.push(summarizeScreenSelection(selectedScreenMarkets, SCREEN_MARKET_LABELS, "全部市场"));
  if (selectedScreenRegions.size) activeLabels.push(summarizeScreenSelection(selectedScreenRegions, {}, "全部地域"));
  $("#screenCaption").textContent = activeLabels.length
    ? `${activeLabels.join(" · ")} · ${rows.length} 只`
    : `共 ${allStocks.length} 只 · 已剔除 ST ${screenSnapshot.stExcludedCount ?? 0} 只`;
  $("#screenList").innerHTML = rows.map((stock) => {
    const region = screenStockRegion(stock);
    return `
      <button class="screen-row" type="button" data-stock="${escapeHtml(stock.name)}">
        <span class="screen-stock-cell">
          <span class="screen-stock-main">
            <small class="screen-stock-code">${escapeHtml(stock.code)}</small>
            <strong>${escapeHtml(stock.name)}</strong>
            ${region ? `<small class="screen-stock-region">${escapeHtml(region)}</small>` : ""}
          </span>
          ${renderScreenStockTags(stock)}
        </span>
        <span class="screen-board">
          <b>${stock.boardHeight == null ? "?" : stock.boardHeight}</b>
          <small>板</small>
        </span>
        <span class="screen-quote">
          <strong>${escapeHtml(stock.price ?? "—")}</strong>
          <em class="${Number(stock.changePercent) >= 0 ? "is-up" : "is-down"}">${escapeHtml(signedPercent(stock.changePercent))}</em>
        </span>
        <span class="screen-cap">
          <strong>${escapeHtml(stock.floatMarketCapYi ?? "—")}</strong>
          <small>亿流通</small>
        </span>
        <span class="screen-open" aria-hidden="true">↗</span>
      </button>
    `;
  }).join("");

  const failures = screenSnapshot.failures || [];
  $("#screenFailures").hidden = failures.length === 0;
  $("#screenFailures").innerHTML = failures.length
    ? `<strong>历史行情未完成 ${failures.length} 只</strong><p>${failures.map(escapeHtml).join("；")}</p>`
    : "";
}

if (screenSnapshot) {
  const multiBoardCount = (screenSnapshot.candidates || []).filter(
    (stock) => stock.boardHeight != null && stock.boardHeight >= 2
  ).length;
  $("#screenSummary").innerHTML = [
    ["涨停", screenSnapshot.limitUpCount, "当日收盘"],
    ["剔除 ST", screenSnapshot.stExcludedCount ?? 0, "仅剔除 ST"],
    ["保留", screenSnapshot.candidateCount, "进入下一步"],
    ["二板以上", multiBoardCount, "连板高度"]
  ].map(([label, value, detail], index) => `
    <div class="screen-metric${index === 2 ? " is-highlight" : ""}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${detail}</small>
    </div>
  `).join("");

  const filterSets = {
    board: selectedScreenBoards,
    market: selectedScreenMarkets,
    region: selectedScreenRegions
  };
  $$(".screen-filter-control .screen-multi-panel").forEach((panel) => {
    const key = panel.closest(".screen-filter-control")?.dataset.multiKey;
    const set = filterSets[key];
    if (!set) return;
    panel.addEventListener("change", (event) => {
      const input = event.target.closest('input[type="checkbox"]');
      if (!input) return;
      if (input.checked) set.add(input.value);
      else set.delete(input.value);
      renderScreening();
    });
    panel.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!event.target.closest("[data-screen-clear]")) return;
      set.clear();
      renderScreening();
    });
  });
  $$(".screen-filter-control .screen-multi-trigger").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const control = button.closest(".screen-filter-control");
      const panel = control?.querySelector(".screen-multi-panel");
      if (!panel) return;
      const willOpen = panel.hidden;
      closeScreenFilterPanels();
      if (willOpen) {
        panel.hidden = false;
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".screen-filter-control")) closeScreenFilterPanels();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeScreenFilterPanels();
  });
  renderScreening();
}

renderStrongWeakPanel();

window.refreshScreenRegions = () => {
  if (screenSnapshot) renderScreening();
};

if (sectorSnapshot) {
  const widest = [...sectorSnapshot.sectors].sort((a, b) => b.count - a.count)[0];
  $("#sectorSummary").innerHTML = [
    ["涨停", sectorSnapshot.market.limitUpCount, "全市场"],
    ["首板", sectorSnapshot.market.firstBoardCount, "新发方向"],
    ["最高", `${sectorSnapshot.market.maxHeight}板`, "消费"],
    ["最宽", `${widest.count}只`, widest.name],
    ["覆盖", `${sectorSnapshot.market.articleCoveredLimitUps}/${sectorSnapshot.market.limitUpCount}`, "文章明确归类"]
  ].map(([label, value, detail], index) => `
    <div class="sector-metric${index === 3 ? " is-highlight" : ""}">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
      <small>${escapeHtml(detail)}</small>
    </div>
  `).join("");

  $("#funnelList").innerHTML = sectorSnapshot.ladderFunnel?.length
    ? sectorSnapshot.ladderFunnel.map((item) => `
        <div class="funnel-step">
          <span>${escapeHtml(item.from)} → ${escapeHtml(item.to)}</span>
          <strong>${item.promoted}<small> / ${item.base}</small></strong>
          <div class="funnel-track" aria-hidden="true">
            <i style="width:${Math.min(100, item.rate)}%"></i>
          </div>
          <em>${item.rate.toFixed(2)}%</em>
        </div>
      `).join("")
    : '<p class="funnel-empty">首次抓取尚无可对比的前一交易日，明日起自动计算晋级率。</p>';

  const maxSectorCount = Math.max(...sectorSnapshot.sectors.map((sector) => sector.count));
  $("#sectorList").innerHTML = sectorSnapshot.sectors.map((sector) => `
    <article class="sector-block tone-${escapeHtml(sector.tone)}">
      <header class="sector-block-head">
        <div>
          <span class="sector-stage">${escapeHtml(sector.stage)}</span>
          <h3>${escapeHtml(sector.name)}</h3>
        </div>
        <div class="sector-numbers">
          <strong>${sector.count}</strong>
          <span>${sector.firstBoardCount} 首板 · ${sector.maxHeight} 板高</span>
        </div>
      </header>
      <div class="sector-width-track" aria-hidden="true">
        <i style="width:${Math.round((sector.count / maxSectorCount) * 100)}%"></i>
      </div>
      <div class="sector-members">
        ${sector.members.map((name) => `<button type="button" data-stock="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}
      </div>
      <div class="sector-evidence">
        <span>原文证据</span>
        <p>${escapeHtml(sector.evidence)}</p>
      </div>
      <div class="sector-next">
        <span>下一步观察</span>
        <p>${escapeHtml(sector.nextWatch)}</p>
      </div>
    </article>
  `).join("");
}

const annotationToggle = $("#annotationToggle");
annotationToggle.addEventListener("click", () => {
  const active = annotationToggle.getAttribute("aria-pressed") === "true";
  annotationToggle.setAttribute("aria-pressed", String(!active));
  document.body.classList.toggle("is-annotated", !active);
});

const drawer = $("#stockDrawer");
const drawerScrim = $("#drawerScrim");
const drawerContent = $("#drawerContent");
const drawerKlinePanel = $("#drawerKlinePanel");
const drawerKlineToggle = $("#drawerKlineToggle");
const drawerKlineScrim = $("#drawerKlineScrim");
const drawerKlineClose = $("#drawerKlineClose");
const drawerKlineTitle = $("#drawerKlineTitle");
let previousFocus = null;
let currentDrawerStock = null;
let currentKlineWindow = 120;

function renderKline(stockName, windowSize = currentKlineWindow) {
  const history = historyFor(stockName);
  const chart = $("#klineChart");
  if (!history?.bars?.length || !chart) return;

  currentKlineWindow = windowSize;
  const bars = history.bars.slice(-windowSize);
  const width = Math.max(280, chart.clientWidth || 330);
  const height = Math.max(220, Math.round(chart.clientHeight || 220));
  const left = 4;
  const right = 42;
  const top = 16;
  const bottom = 20;
  const volumeHeight = Math.max(34, Math.round(height * 0.16));
  const priceHeight = Math.max(120, height - top - bottom - volumeHeight - 28);
  const volumeTop = top + priceHeight + 22;
  const plotWidth = width - left - right;
  const step = plotWidth / Math.max(bars.length, 1);
  const candleWidth = Math.max(1, Math.min(5, step * 0.62));
  const highs = bars.map((bar) => bar.high);
  const lows = bars.map((bar) => bar.low);
  const maxPrice = Math.max(...highs);
  const minPrice = Math.min(...lows);
  const pricePadding = Math.max((maxPrice - minPrice) * 0.06, maxPrice * 0.005);
  const chartMax = maxPrice + pricePadding;
  const chartMin = minPrice - pricePadding;
  const priceRange = chartMax - chartMin || 1;
  const maxVolume = Math.max(...bars.map((bar) => bar.volume || 0), 1);
  const yPrice = (price) =>
    top + ((chartMax - price) / priceRange) * priceHeight;
  const xAt = (index) => left + index * step + step / 2;
  let currentBoardHeight = 0;
  for (let index = bars.length - 1; index >= 0; index -= 1) {
    if (bars[index].changePercent >= history.limitThreshold) {
      currentBoardHeight += 1;
    } else {
      break;
    }
  }
  const boardStartIndex = bars.length - currentBoardHeight;
  const boardZoneX = boardStartIndex * step;
  const boardZoneWidth = Math.max(step * currentBoardHeight, step);

  const grid = [0, 0.5, 1].map((ratio) => {
    const y = top + ratio * priceHeight;
    const price = chartMax - ratio * priceRange;
    return `
      <line class="kline-grid" x1="${left}" x2="${left + plotWidth}" y1="${y}" y2="${y}"></line>
      <text class="kline-axis" x="${width - right + 5}" y="${y + 3}">${price.toFixed(2)}</text>
    `;
  }).join("");

  const candles = bars.map((bar, index) => {
    const x = xAt(index);
    const up = bar.close >= bar.open;
    const colorClass = up ? "is-up" : "is-down";
    const openY = yPrice(bar.open);
    const closeY = yPrice(bar.close);
    const highY = yPrice(bar.high);
    const lowY = yPrice(bar.low);
    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(1.2, Math.abs(closeY - openY));
    const volumeBarHeight = ((bar.volume || 0) / maxVolume) * volumeHeight;
    return `
      <g class="kline-candle ${colorClass}">
        <title>${escapeHtml(bar.date)} 开 ${bar.open.toFixed(2)} 高 ${bar.high.toFixed(2)} 低 ${bar.low.toFixed(2)} 收 ${bar.close.toFixed(2)} 涨跌 ${bar.changePercent.toFixed(2)}%</title>
        <line x1="${x}" x2="${x}" y1="${highY}" y2="${lowY}"></line>
        <rect x="${x - candleWidth / 2}" y="${bodyTop}" width="${candleWidth}" height="${bodyHeight}"></rect>
        <rect class="kline-volume ${colorClass}" x="${x - candleWidth / 2}" y="${volumeTop + volumeHeight - volumeBarHeight}" width="${candleWidth}" height="${volumeBarHeight}"></rect>
      </g>
    `;
  }).join("");

  const labelIndexes = [...new Set([0, Math.floor(bars.length / 3), Math.floor((bars.length * 2) / 3), bars.length - 1])];
  const dateLabels = labelIndexes.map((index) => `
    <text class="kline-date" x="${xAt(index)}" y="${height - 5}" text-anchor="${index === 0 ? "start" : index === bars.length - 1 ? "end" : "middle"}">${barDateLabel(bars[index].date)}</text>
  `).join("");

  chart.innerHTML = `
    <svg class="kline-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(stockName)} 近 ${bars.length} 个交易日 K 线">
      <title>${escapeHtml(stockName)} K 线图</title>
      ${grid}
      ${currentBoardHeight ? `
        <rect class="kline-board-zone" x="${boardZoneX}" y="${top}" width="${boardZoneWidth}" height="${priceHeight}"></rect>
        <text class="kline-zone-label" x="${boardZoneX + 3}" y="${top + 10}">${currentBoardHeight}板</text>
      ` : ""}
      ${candles}
      ${dateLabels}
    </svg>
  `;
  $$(".kline-ranges button").forEach((button) => {
    button.classList.toggle(
      "is-active",
      Number(button.dataset.klineWindow) === windowSize
    );
  });
}

function barDateLabel(value) {
  return value.slice(5);
}

function setKlinePanel(open) {
  if (!drawerKlinePanel) return;
  const next = Boolean(open && !drawerKlinePanel.hidden);
  drawerKlinePanel.classList.toggle("is-open", next);
  drawerKlinePanel.setAttribute("aria-hidden", String(!next));
  if (drawerKlineScrim) drawerKlineScrim.hidden = !next;
  drawerKlineToggle?.setAttribute("aria-expanded", String(next));
  if (next) {
    drawerKlinePanel.scrollTop = 0;
    if (currentDrawerStock) {
      requestAnimationFrame(() => renderKline(currentDrawerStock, currentKlineWindow));
    }
  }
}

function openDrawer(stockName, options = {}) {
  if (window.PanEyeStockHub?.open) {
    window.PanEyeStockHub.open(stockName, {
      source: options.source || "today"
    });
    return;
  }
  const profile = getDossier(stockName);
  if (!profile) return;
  const market = marketFor(stockName);
  const history = historyFor(stockName);

  previousFocus = document.activeElement;
  currentDrawerStock = stockName;
  currentKlineWindow = 120;
  drawerContent.innerHTML = `
    <div class="drawer-detail">
      <div class="drawer-title-row">
        <h2>${escapeHtml(stockName)}</h2>
        <span class="drawer-level">${escapeHtml(profile.level)}</span>
      </div>
      <p class="drawer-brief">${escapeHtml(profile.brief)}</p>
      <div class="drawer-flags">
        ${profile.flags.map((flag) => `<span>${escapeHtml(flag)}</span>`).join("")}
      </div>
      ${market ? `
        <div class="drawer-market">
          <div><span>代码</span><strong>${escapeHtml(market.code)}</strong></div>
          <div><span>收盘</span><strong>${escapeHtml(market.price ?? "—")}</strong></div>
          <div><span>涨跌幅</span><strong class="${Number(market.changePercent) >= 0 ? "is-up" : "is-down"}">${escapeHtml(signedPercent(market.changePercent))}</strong></div>
          <div><span>换手率</span><strong>${escapeHtml(market.turnoverRate ?? "—")}%</strong></div>
          <div><span>流通市值</span><strong>${escapeHtml(market.floatMarketCapYi ?? "—")}亿</strong></div>
        </div>
      ` : ""}
      <div class="drawer-mentions">
        ${profile.mentions.map(([section, text]) => `
          <section class="drawer-mention">
            <span>${escapeHtml(section)}</span>
            <p>${escapeHtml(text)}</p>
          </section>
        `).join("")}
      </div>
      ${profile.related?.length ? `
        <div class="drawer-related">
          <span class="drawer-label">原文关联</span>
          <div>
            ${profile.related.map((name) => `<button type="button" data-stock="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}
          </div>
        </div>
      ` : ""}
      <button class="drawer-teach-button" type="button" data-teach-stock="${escapeHtml(stockName)}">这里理解错了，教 AI</button>
      <a class="drawer-source js-source-link" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noreferrer">回到本次复盘原文 ↗</a>
    </div>
  `;
  const hasKline = Boolean(history?.bars?.length);
  drawerKlinePanel.hidden = !hasKline;
  drawerKlineToggle.hidden = !hasKline;
  if (drawerKlineTitle) drawerKlineTitle.textContent = stockName;
  setKlinePanel(false);
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawerScrim.hidden = false;
  document.body.classList.add("drawer-open");
  $("#drawerClose").focus();
  if (hasKline) {
    requestAnimationFrame(() => renderKline(stockName, 120));
  }
}

function closeDrawer() {
  setKlinePanel(false);
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawerScrim.hidden = true;
  document.body.classList.remove("drawer-open");
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

document.addEventListener("click", (event) => {
  const stockButton = event.target.closest("[data-stock]");
  if (stockButton) {
    const activeView = $(".nav-item.is-active")?.dataset.view || "today";
    const source = ["screen", "sector", "atlas-history", "atlas-daily"].includes(activeView)
      ? activeView
      : "today";
    openDrawer(stockButton.dataset.stock, { source });
  }
});

$("#drawerClose").addEventListener("click", closeDrawer);
drawerScrim.addEventListener("click", closeDrawer);
drawerKlineToggle?.addEventListener("click", () => {
  setKlinePanel(!drawerKlinePanel.classList.contains("is-open"));
});
drawerKlineClose?.addEventListener("click", () => setKlinePanel(false));
drawerKlineScrim?.addEventListener("click", () => setKlinePanel(false));

let drawerSwipe = null;
drawer.addEventListener("pointerdown", (event) => {
  if (event.button !== undefined && event.button !== 0) return;
  if (event.target.closest("button, a, input, select, textarea")) return;
  drawerSwipe = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
});
drawer.addEventListener("pointerup", (event) => {
  if (!drawerSwipe || drawerSwipe.pointerId !== event.pointerId) return;
  const dx = event.clientX - drawerSwipe.x;
  const dy = event.clientY - drawerSwipe.y;
  drawerSwipe = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  if (dx > 0 && !drawerKlinePanel.classList.contains("is-open")) {
    setKlinePanel(true);
  } else if (dx < 0 && drawerKlinePanel.classList.contains("is-open")) {
    setKlinePanel(false);
  }
});
drawer.addEventListener("pointercancel", () => {
  drawerSwipe = null;
});

const teachingDrawer = $("#teachingDrawer");
const teachingScrim = $("#teachingScrim");
const teachingForm = $("#teachingForm");
const teachingContext = $("#teachingContext");
const teachingCorrection = $("#teachingCorrection");
const teachingTerm = $("#teachingTerm");
const teachingType = $("#teachingType");
const teachingScope = $("#teachingScope");
const teachingStatus = $("#teachingStatus");
const learnedRuleList = $("#learnedRuleList");
const teachingStorageKey = "pan-eye-ai-teaching-v1";
let teachingPreviousFocus = null;
let learnedRules = [];

function loadLearnedRules() {
  try {
    const parsed = JSON.parse(localStorage.getItem(teachingStorageKey) || "[]");
    learnedRules = Array.isArray(parsed) ? parsed : [];
  } catch {
    learnedRules = [];
  }
}

function renderLearnedRules() {
  if (!learnedRules.length) {
    learnedRuleList.innerHTML = '<p class="learned-rules-empty">还没有校准记录。AI 误解时可以在这里直接告诉它。</p>';
    return;
  }

  learnedRuleList.innerHTML = learnedRules.map((rule) => `
    <article class="learned-rule">
      <div class="learned-rule-top">
        <strong>${escapeHtml(rule.term || "未命名词条")}</strong>
        <span>${escapeHtml(rule.type)} · ${escapeHtml(rule.scope)}</span>
      </div>
      <p>${escapeHtml(rule.correction)}</p>
      ${rule.context ? `<small>原误解：${escapeHtml(rule.context)}</small>` : ""}
      <button type="button" data-remove-teaching="${escapeHtml(rule.id)}">删除这条校准</button>
    </article>
  `).join("");
}

function openTeaching(prefill = {}) {
  if (drawer.classList.contains("is-open")) closeDrawer();
  teachingPreviousFocus = document.activeElement;
  if (prefill.term) teachingTerm.value = prefill.term;
  if (prefill.context) teachingContext.value = prefill.context;
  if (prefill.type) teachingType.value = prefill.type;
  teachingDrawer.classList.add("is-open");
  teachingDrawer.setAttribute("aria-hidden", "false");
  teachingScrim.hidden = false;
  document.body.classList.add("drawer-open");
  teachingCorrection.focus();
}

function closeTeaching() {
  teachingDrawer.classList.remove("is-open");
  teachingDrawer.setAttribute("aria-hidden", "true");
  teachingScrim.hidden = true;
  document.body.classList.remove("drawer-open");
  if (teachingPreviousFocus instanceof HTMLElement) teachingPreviousFocus.focus();
}

function exportTeachingContext() {
  const payload = {
    version: 1,
    purpose: "AI 解析短线复盘时的用户校准规则",
    article: {
      author: review.meta.author,
      date: review.meta.date,
      url: sourceUrl
    },
    exportedAt: new Date().toISOString(),
    rules: learnedRules
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pan-eye-ai-teaching-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  teachingStatus.textContent = "校准上下文已导出";
}

$("#teachAiButton").addEventListener("click", () => openTeaching());
$("#teachingClose").addEventListener("click", closeTeaching);
teachingScrim.addEventListener("click", closeTeaching);
$("#exportTeaching").addEventListener("click", exportTeachingContext);

document.addEventListener("click", (event) => {
  const teachButton = event.target.closest("[data-teach-stock]");
  if (teachButton) {
    const stockName = teachButton.dataset.teachStock;
    const profile = getDossier(stockName);
    openTeaching({ term: stockName, type: "个股评价", context: profile?.brief || "" });
  }

  const removeButton = event.target.closest("[data-remove-teaching]");
  if (removeButton) {
    learnedRules = learnedRules.filter((rule) => rule.id !== removeButton.dataset.removeTeaching);
    localStorage.setItem(teachingStorageKey, JSON.stringify(learnedRules));
    renderLearnedRules();
    teachingStatus.textContent = "已删除这条校准";
  }

  const rangeButton = event.target.closest("[data-kline-window]");
  if (rangeButton && currentDrawerStock) {
    const range = Number(rangeButton.dataset.klineWindow);
    $$(".kline-ranges button").forEach((button) => {
      button.classList.toggle("is-active", button === rangeButton);
    });
    renderKline(currentDrawerStock, range);
  }
});

teachingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const correction = teachingCorrection.value.trim();
  if (!correction) {
    teachingStatus.textContent = "请先写出 AI 应该怎样理解";
    teachingCorrection.focus();
    return;
  }

  learnedRules.unshift({
    id: `teach-${Date.now()}`,
    term: teachingTerm.value.trim(),
    type: teachingType.value,
    scope: teachingScope.value,
    context: teachingContext.value.trim(),
    correction,
    articleUrl: sourceUrl,
    createdAt: new Date().toISOString()
  });
  localStorage.setItem(teachingStorageKey, JSON.stringify(learnedRules));
  renderLearnedRules();
  teachingForm.reset();
  teachingStatus.textContent = "已保存为 AI 校准记忆";
  teachingTerm.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (teachingDrawer.classList.contains("is-open")) {
    closeTeaching();
  } else if (drawer.classList.contains("is-open")) {
    closeDrawer();
  }
});

loadLearnedRules();
renderLearnedRules();

const answerFields = $$("[data-answer]");
const answerStorageKey = `pan-eye-questions-${review.meta.date}`;
const saveStatus = $("#saveStatus");

function loadAnswers() {
  try {
    const saved = JSON.parse(localStorage.getItem(answerStorageKey) || "{}");
    answerFields.forEach((field) => {
      field.value = saved.answers?.[field.dataset.answer] || "";
    });
    if (saved.savedAt) {
      saveStatus.textContent = `已保存 ${new Date(saved.savedAt).toLocaleString("zh-CN", { hour12: false })}`;
    }
  } catch {
    saveStatus.textContent = "本地记录读取失败";
  }
}

loadAnswers();

$("#saveAnswers").addEventListener("click", () => {
  const answers = Object.fromEntries(answerFields.map((field) => [field.dataset.answer, field.value]));
  const savedAt = new Date().toISOString();
  localStorage.setItem(answerStorageKey, JSON.stringify({ answers, savedAt }));
  saveStatus.textContent = `已保存 ${new Date(savedAt).toLocaleString("zh-CN", { hour12: false })}`;
});

function lookupDailyStock(query) {
  const source = query && typeof query === "object"
    ? query
    : { name: String(query || "") };
  const candidateNames = [
    source.name,
    source.displayName,
    source.currentName
  ].filter(Boolean);
  const sourceCode = String(source.code || "").trim();

  let market = sourceCode ? marketByCode.get(sourceCode) : null;
  if (!market) {
    for (const name of candidateNames) {
      market = marketFor(name);
      if (market) break;
    }
  }
  if (!market && sourceCode) market = marketFor(sourceCode);

  const primaryName = String(
    source.dailyContext && source.name
      ? source.name
      : candidateNames[0] || market?.name || sourceCode
  );
  const canonicalName = canonicalStockName(market?.name || primaryName);

  const screened =
    (sourceCode && screenedStocks.find((stock) => stock.code === sourceCode)) ||
    screenedStocks.find((stock) =>
      candidateNames.includes(stock.name) ||
      stock.name === canonicalName ||
      stock.requestedName === canonicalName
    ) ||
    null;

  let history = null;
  let historyName = "";
  for (const name of [primaryName, canonicalName, market?.name, ...candidateNames].filter(Boolean)) {
    history = historyFor(name);
    if (history) {
      historyName = name;
      break;
    }
  }

  const reviewDossier = stockDossiers[canonicalName] || findThemeStock(canonicalName) || null;
  const profile = reviewDossier || getDossier(canonicalName);
  const sectorNames = (sectorSnapshot?.sectors || [])
    .filter((sector) => sector.members?.includes(canonicalName) || sector.members?.includes(primaryName))
    .map((sector) => sector.name);

  return {
    canonicalName,
    primaryName,
    market,
    history,
    historyName,
    screened,
    profile,
    reviewed: Boolean(reviewDossier),
    sectorNames,
    source
  };
}

function focusScreenStock(query) {
  selectedScreenBoards.clear();
  selectedScreenMarkets.clear();
  selectedScreenRegions.clear();
  closeScreenFilterPanels();
  renderScreening();
  const key = String(query || "");
  const info = lookupDailyStock(query);
  const names = new Set(
    [key, info.canonicalName, info.primaryName, info.market?.name]
      .filter(Boolean)
      .map((value) => normalizeScreenStockKey(value))
  );
  return [...document.querySelectorAll("#screenList .screen-row")]
    .find((row) => names.has(normalizeScreenStockKey(row.dataset.stock))) || null;
}

function normalizeScreenStockKey(value) {
  return String(value || "").replace(/\s+/g, "").toUpperCase();
}

window.PAN_EYE_DAILY_QUERY = {
  lookup: lookupDailyStock,
  focusScreenStock,
  renderKline: (name, windowSize = 120) => renderKline(name, windowSize),
  setKlinePanel: (open) => setKlinePanel(open),
  close: () => closeDrawer(),
  signedPercent
};
