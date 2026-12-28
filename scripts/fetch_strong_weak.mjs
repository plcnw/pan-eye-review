import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const args = new Map();
for (let index = 2; index < process.argv.length; index += 1) {
  const token = process.argv[index];
  if (!token.startsWith("--")) continue;
  const key = token.slice(2);
  const value = process.argv[index + 1];
  if (value && !value.startsWith("--")) {
    args.set(key, value);
    index += 1;
  } else {
    args.set(key, "true");
  }
}

const asOf =
  args.get("date") ||
  JSON.parse(
    readFileSync(resolve(root, "data/screen", latestScreenFile()), "utf8")
  ).date;
const sessions = Number(args.get("sessions") || 15);
const rollingSessions = Number(args.get("rolling") || 5);
const limitUpThreshold = Number(args.get("limit-up-threshold") || 2);
const ratioThreshold = Number(args.get("ratio-threshold") || 2);
const brokenThreshold = Number(args.get("broken-threshold") || -1.5);
const minimumSampleCoverage = Number(args.get("minimum-sample-coverage") || 0.7);
const minimumSamples = Number(args.get("minimum-samples") || 5);

function latestScreenFile() {
  const directory = resolve(root, "data/screen");
  const files = readdirSafe(directory).filter((name) => name.endsWith(".json")).sort();
  return files.at(-1);
}

function readdirSafe(directory) {
  try {
    return readdirSync(directory);
  } catch {
    return [];
  }
}

function compactDate(date) {
  return date.replaceAll("-", "");
}

function sleep(ms) {
  return new Promise((resolvePromise) => setTimeout(resolvePromise, ms));
}

async function requestJson(url, attempts = 7) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Referer: "https://quote.eastmoney.com/",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"
        }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const payload = await response.json();
      if (![0, 100, 102, undefined].includes(payload.rc)) {
        throw new Error(`Eastmoney rc=${payload.rc}`);
      }
      return payload;
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        await sleep(Math.min(5000, 250 * 2 ** (attempt - 1)));
      }
    }
  }
  throw lastError;
}

async function mapLimit(items, concurrency, mapper) {
  const results = new Array(items.length);
  let cursor = 0;
  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    async () => {
      while (cursor < items.length) {
        const index = cursor;
        cursor += 1;
        results[index] = await mapper(items[index], index);
      }
    }
  );
  await Promise.all(workers);
  return results;
}

function poolEndpoint(kind, date) {
  const method = kind === "limitUp" ? "getTopicZTPool" : "getTopicZBPool";
  return (
    `https://push2ex.eastmoney.com/${method}` +
    "?ut=7eea3edcaed734bea9cbfc24409ed989&dpt=wz.ztzt" +
    `&Pageindex=0&pagesize=1000&sort=fbt%3Aasc&date=${compactDate(date)}`
  );
}

async function fetchPool(kind, date) {
  const payload = await requestJson(poolEndpoint(kind, date));
  const rows = payload.data?.pool || [];
  return rows.map((item) => ({
    code: String(item.c),
    market: Number(item.m),
    secid: `${Number(item.m)}.${item.c}`,
    name: item.n,
    price: item.p == null ? null : Number(item.p) / 1000,
    changePercent: item.zdp == null ? null : Number(item.zdp),
    boardHeight: kind === "limitUp" ? Number(item.lbc) || null : null,
    firstSealTime: item.fbt ?? null,
    lastSealTime: item.lbt ?? null,
    brokenCount: item.zbc == null ? null : Number(item.zbc),
    sector: item.hybk || ""
  }));
}

function tencentTicker(secid) {
  const [market, code] = secid.split(".");
  if (/^(4|8|92)/.test(code)) return `bj${code}`;
  return `${market === "1" ? "sh" : "sz"}${code}`;
}

async function fetchBars(secid, begin, end) {
  const ticker = tencentTicker(secid);
  const url =
    "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=" +
    `${ticker},day,${begin},${end},640,qfq`;
  const payload = await requestJson(url);
  const series =
    payload.data?.[ticker]?.qfqday || payload.data?.[ticker]?.day || [];
  const bars = [];
  let previousClose = null;
  for (const row of series) {
    const date = row[0];
    const open = Number(row[1]);
    const close = Number(row[2]);
    const high = Number(row[3]);
    const low = Number(row[4]);
    if (!date || ![open, close, high, low].every(Number.isFinite)) continue;
    bars.push({
      date,
      open,
      close,
      high,
      low,
      changePercent:
        previousClose && previousClose > 0
          ? round(((close / previousClose) - 1) * 100)
          : null
    });
    previousClose = close;
  }
  return bars.filter((bar) => bar.changePercent != null);
}

async function fetchSpotBars(secids, date) {
  const byTicker = new Map(secids.map((secid) => [tencentTicker(secid), secid]));
  const result = {};
  const tickers = [...byTicker.keys()];
  for (let offset = 0; offset < tickers.length; offset += 60) {
    const batch = tickers.slice(offset, offset + 60);
    const response = await fetch(
      `https://qt.gtimg.cn/q=${batch.join(",")}`,
      {
        headers: {
          Referer: "https://gu.qq.com/",
          "User-Agent": "Mozilla/5.0"
        }
      }
    );
    if (!response.ok) throw new Error(`Tencent quote HTTP ${response.status}`);
    const text = new TextDecoder("gbk").decode(await response.arrayBuffer());
    for (const part of text.split(";")) {
      const match = part.match(/v_([^=]+)="([^"]*)"/);
      if (!match) continue;
      const ticker = match[1];
      const secid = byTicker.get(ticker);
      if (!secid) continue;
      const fields = match[2].split("~");
      if (fields[30]?.slice(0, 8) !== compactDate(date)) continue;
      const price = Number(fields[3]);
      const previousClose = Number(fields[4]);
      const quotedPercent = Number(fields[32]);
      const changePercent = Number.isFinite(quotedPercent)
        ? quotedPercent
        : previousClose > 0
          ? ((price / previousClose) - 1) * 100
          : null;
      if (
        !Number.isFinite(price) ||
        price <= 0 ||
        changePercent == null ||
        !Number.isFinite(changePercent)
      ) {
        continue;
      }
      result[secid] = [
        {
          date,
          open: Number(fields[5]) || price,
          close: price,
          high: Number(fields[33]) || price,
          low: Number(fields[34]) || price,
          changePercent: round(changePercent)
        }
      ];
    }
  }
  return result;
}

function round(value, digits = 2) {
  if (!Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function average(values) {
  const usable = values.filter((value) => Number.isFinite(value));
  if (!usable.length) return null;
  return usable.reduce((sum, value) => sum + value, 0) / usable.length;
}

function classify(riskCount) {
  if (riskCount === 0) return "strong";
  if (riskCount === 1) return "leaning-strong";
  if (riskCount === 2) return "leaning-weak";
  return "weak";
}

const historyRecord = JSON.parse(
  readFileSync(resolve(root, "data/history", `${asOf}.json`), "utf8")
);
const tradingDates = [
  ...new Set(
    historyRecord.stocks.flatMap((stock) => stock.bars.map((bar) => bar.date))
  )
]
  .filter((date) => date <= asOf)
  .sort();
const asOfIndex = tradingDates.indexOf(asOf);
if (asOfIndex < sessions) {
  throw new Error(`Not enough trading dates before ${asOf}`);
}
const evaluationDates = tradingDates.slice(asOfIndex - sessions + 1, asOfIndex + 1);

const outputDirectory = resolve(root, "data/strong-weak");
mkdirSync(outputDirectory, { recursive: true });
mkdirSync(resolve(outputDirectory, "pools"), { recursive: true });
const previousOutput = readdirSafe(outputDirectory)
  .filter((name) => name.endsWith(".json") && name.slice(0, -5) < asOf)
  .sort()
  .reverse()
  .map((name) => {
    try {
      return JSON.parse(readFileSync(resolve(outputDirectory, name), "utf8"));
    } catch {
      return null;
    }
  })
  .find(
    (item) =>
      item?.history?.length &&
      item.methodology?.sessions === sessions &&
      item.methodology?.rollingSessions === rollingSessions
  );
const previousByDate = new Map(
  (previousOutput?.history || []).map((row) => [row.date, row])
);
const missingDates = evaluationDates.filter((date) => !previousByDate.has(date));
if (!missingDates.length) {
  console.log(`Strong/weak data is already current for ${asOf}.`);
  process.exit(0);
}
const requiredPoolDates = new Set();
for (const date of missingDates) {
  const dateIndex = tradingDates.indexOf(date);
  requiredPoolDates.add(tradingDates[dateIndex - 1]);
  requiredPoolDates.add(date);
}
const poolDates = [...requiredPoolDates].sort();

console.log(
  previousOutput
    ? `Incremental refresh from ${previousOutput.asOf} to ${asOf}: ${missingDates.length} session(s).`
    : `Fetching ${poolDates.length} trading days of limit-up and broken-board pools...`
);
const poolEntries = await mapLimit(poolDates, 5, async (date) => {
  const [limitUp, broken] = await Promise.all([
    fetchPool("limitUp", date),
    fetchPool("broken", date)
  ]);
  return [date, { date, limitUp, broken }];
});
const pools = Object.fromEntries(poolEntries);

const cohortSecids = new Set();
for (const date of missingDates) {
  const priorDate = tradingDates[tradingDates.indexOf(date) - 1];
  for (const item of pools[priorDate].limitUp) cohortSecids.add(item.secid);
  for (const item of pools[priorDate].broken) cohortSecids.add(item.secid);
}

console.log(`Fetching daily bars for ${cohortSecids.size} unique securities...`);
const begin = poolDates[0];
const barFailures = [];
let barsBySecid = {};
if (missingDates.length === 1 && missingDates[0] === asOf) {
  try {
    barsBySecid = await fetchSpotBars([...cohortSecids], asOf);
    console.log(
      `Matched ${Object.keys(barsBySecid).length}/${cohortSecids.size} current quotes for ${asOf}.`
    );
  } catch (error) {
    console.warn(`Batch quote fallback to daily bars: ${error?.message || error}`);
  }
}
const missingBarSecids = [...cohortSecids].filter((secid) => !barsBySecid[secid]);
if (missingBarSecids.length) {
  const barEntries = await mapLimit(missingBarSecids, 7, async (secid) => {
    try {
      return [secid, await fetchBars(secid, begin, asOf)];
    } catch (error) {
      barFailures.push({ secid, message: error?.message || String(error) });
      return [secid, []];
    }
  });
  for (const [secid, bars] of barEntries) barsBySecid[secid] = bars;
}
if (barFailures.length) {
  console.warn(`Daily bar failures: ${barFailures.length} (${barFailures.slice(0, 5).map((item) => item.secid).join(", ")})`);
}

function averagePerformance(cohort, date) {
  const samples = [];
  let missing = 0;
  for (const item of cohort) {
    const bar = barsBySecid[item.secid]?.find((candidate) => candidate.date === date);
    if (bar && Number.isFinite(bar.changePercent)) {
      samples.push({
        code: item.code,
        name: item.name,
        changePercent: bar.changePercent
      });
    } else {
      missing += 1;
    }
  }
  const totalCount = samples.length + missing;
  const coverage = totalCount > 0 ? samples.length / totalCount : 0;
  return {
    value: samples.length ? round(average(samples.map((sample) => sample.changePercent))) : null,
    sampleCount: samples.length,
    missingCount: missing,
    expectedCount: totalCount,
    coverage: round(coverage, 3),
    ready: samples.length >= minimumSamples && coverage >= minimumSampleCoverage,
    upCount: samples.filter((sample) => sample.changePercent > 0).length,
    flatCount: samples.filter((sample) => sample.changePercent === 0).length,
    downCount: samples.filter((sample) => sample.changePercent < 0).length
  };
}

const fetchedRows = missingDates.map((date) => {
  const priorDate = tradingDates[tradingDates.indexOf(date) - 1];
  const priorPools = pools[priorDate];
  const currentPools = pools[date];
  const yesterdayLimitUpPerformance = averagePerformance(priorPools.limitUp, date);
  const yesterdayBrokenPerformance = averagePerformance(priorPools.broken, date);
  const limitUpCount = currentPools.limitUp.length;
  const brokenCount = currentPools.broken.length;
  const ratio = brokenCount > 0 ? limitUpCount / brokenCount : null;
  return {
    date,
    priorDate,
    yesterdayLimitUpPerformance,
    yesterdayBrokenPerformance,
    limitUpCount,
    brokenCount,
    limitUpBrokenRatio: round(ratio),
    dataQuality: {
      limitUpReady: yesterdayLimitUpPerformance.ready,
      ratioReady: limitUpCount + brokenCount >= minimumSamples,
      brokenReady: yesterdayBrokenPerformance.ready
    },
    rollingLimitUpPerformance: null,
    checks: null,
    riskCount: null,
    status: null
  };
});
const fetchedByDate = new Map(fetchedRows.map((row) => [row.date, row]));
const history = evaluationDates
  .map((date) => fetchedByDate.get(date) || previousByDate.get(date))
  .filter(Boolean);

for (let index = 0; index < history.length; index += 1) {
  const row = history[index];
  for (const metric of [
    row.yesterdayLimitUpPerformance,
    row.yesterdayBrokenPerformance
  ]) {
    if (!metric || typeof metric.ready === "boolean") continue;
    const sampleCount = Number(metric.sampleCount || 0);
    const missingCount = Number(metric.missingCount || 0);
    const expectedCount = sampleCount + missingCount;
    metric.expectedCount = expectedCount;
    metric.coverage = expectedCount > 0 ? round(sampleCount / expectedCount, 3) : 0;
    metric.ready =
      sampleCount >= minimumSamples && metric.coverage >= minimumSampleCoverage;
  }
  row.dataQuality = {
    ...(row.dataQuality || {}),
    limitUpReady: Boolean(row.yesterdayLimitUpPerformance?.ready),
    ratioReady:
      typeof row.dataQuality?.ratioReady === "boolean"
        ? row.dataQuality.ratioReady
        : Number(row.limitUpCount || 0) + Number(row.brokenCount || 0) >= minimumSamples,
    brokenReady: Boolean(row.yesterdayBrokenPerformance?.ready)
  };
  const rollingWindow = history.slice(
    Math.max(0, index - rollingSessions + 1),
    index + 1
  );
  const rollingReady =
    rollingWindow.length === rollingSessions &&
    rollingWindow.every((item) => item.yesterdayLimitUpPerformance?.ready);
  const rollingValue =
    rollingReady
      ? round(
          average(
            rollingWindow.map((item) => item.yesterdayLimitUpPerformance.value)
          )
        )
      : null;
  const checks = {
    limitUpTrend:
      rollingReady && rollingValue != null && rollingValue <= limitUpThreshold,
    limitUpBrokenRatio:
      row.dataQuality?.ratioReady &&
      row.limitUpBrokenRatio != null &&
      row.limitUpBrokenRatio <= ratioThreshold,
    brokenPerformance:
      row.dataQuality?.brokenReady &&
      row.yesterdayBrokenPerformance.value != null &&
      row.yesterdayBrokenPerformance.value <= brokenThreshold
  };
  const riskCount = Object.values(checks).filter(Boolean).length;
  const dataReady =
    rollingReady &&
    row.dataQuality?.ratioReady &&
    row.dataQuality?.brokenReady;
  row.rollingLimitUpPerformance = rollingValue;
  row.dataQuality = {
    ...(row.dataQuality || {}),
    rollingReady,
    ready: Boolean(dataReady)
  };
  row.checks = checks;
  row.riskCount = riskCount;
  row.status = dataReady ? classify(riskCount) : "unknown";
}

const generatedAt = new Date().toISOString();
const output = {
  version: 1,
  asOf,
  generatedAt,
  source: "东方财富公开涨停池、炸板池与腾讯前复权日线",
  methodology: {
    sessions,
    rollingSessions,
    equalWeight: true,
    minimumSampleCoverage,
    minimumSamples,
    limitUpPool: "东方财富涨停池（不含 ST）",
    brokenPool: "东方财富炸板池（不含 ST）",
    thresholds: {
      rollingLimitUpPerformancePct: limitUpThreshold,
      limitUpBrokenRatio: ratioThreshold,
      yesterdayBrokenPerformancePct: brokenThreshold
    },
    notes: [
      "昨日涨停表现、昨日炸板表现均按对应池内个股当日等权涨跌幅计算。",
      `单项样本至少 ${minimumSamples} 只且覆盖率不低于 ${Math.round(minimumSampleCoverage * 100)}%；关键指标缺失时结论为“待核验”。`,
      `“涨停表现长期维持两个点以内”暂以近 ${rollingSessions} 个交易日均值作为可验证口径。`,
      "当日涨停数、当日炸板数采用同一数据源的非 ST 口径。"
    ]
  },
  current: history.at(-1),
  history
};

writeFileSync(
  resolve(outputDirectory, "pools", `${asOf}.json`),
  `${JSON.stringify({ date: asOf, fetchedAt: generatedAt, pools }, null, 2)}\n`,
  { encoding: "utf8" }
);
writeFileSync(
  resolve(outputDirectory, `${asOf}.json`),
  `${JSON.stringify(output, null, 2)}\n`,
  { encoding: "utf8" }
);
writeFileSync(
  resolve(root, "strong-weak-data.js"),
  `window.STRONG_WEAK_DATA = ${JSON.stringify(output, null, 2)};\n`,
  { encoding: "utf8" }
);

console.log(
  `Saved ${history.length} sessions through ${asOf}: risk=${history.at(-1).riskCount}/3, status=${history.at(-1).status}`
);
