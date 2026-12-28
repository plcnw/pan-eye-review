from __future__ import annotations

import argparse
import concurrent.futures
import json
import time
import urllib.parse
import urllib.request
import unicodedata
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

TIMEZONE = ZoneInfo("Asia/Shanghai")
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
)
SINA_KLINE = (
    "https://quotes.sina.cn/cn/api/openapi.php/"
    "CN_MarketDataService.getKLineData"
)


def canonical_name(value: str | None) -> str:
    return unicodedata.normalize("NFKC", str(value or "")).strip()


def latest_date(root: Path) -> str:
    files = sorted((root / "data" / "strong-weak").glob("*.json"))
    if not files:
        raise RuntimeError("缺少 data/strong-weak 数据")
    return files[-1].stem


def fetch_json(url: str, referer: str = "https://finance.sina.com.cn/") -> dict:
    request = urllib.request.Request(
        url,
        headers={"User-Agent": UA, "Referer": referer},
    )
    last_error: Exception | None = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                return json.loads(response.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            time.sleep(0.25 * (attempt + 1))
    raise RuntimeError(f"请求失败：{url}") from last_error


def sina_symbol(code: str) -> str:
    if code.startswith(("4", "8", "92")):
        return "bj" + code
    if code.startswith(("6", "9")):
        return "sh" + code
    return "sz" + code


def pool_candidates(
    root: Path, dates: list[str], names: dict[str, str]
) -> list[dict]:
    by_date: dict[str, dict] = {}
    for path in sorted((root / "data" / "strong-weak" / "pools").glob("*.json")):
        payload = json.loads(path.read_text(encoding="utf-8"))
        for date, value in (payload.get("pools") or {}).items():
            by_date[date] = value
    missing = [date for date in dates if date not in by_date]
    if missing:
        raise RuntimeError("缺少连板/涨停池数据：" + "、".join(missing))

    candidates: dict[str, dict] = {}
    for date in dates:
        for item in (by_date[date].get("limitUp") or []):
            code = str(item.get("code") or "")
            if not code:
                continue
            name = canonical_name(names.get(code) or item.get("name"))
            if (
                not name
                or "ST" in name.upper()
                or code.startswith(("4", "8", "92"))
            ):
                continue
            candidates.setdefault(
                code,
                {
                    "code": code,
                    "name": name,
                    "symbol": sina_symbol(code),
                },
            )
    return list(candidates.values())


def fetch_bars(stock: dict, as_of: str, start_date: str) -> dict | None:
    code = str(stock.get("code") or "")
    name = canonical_name(stock.get("name"))
    symbol = str(stock.get("symbol") or "")
    if (
        not code
        or "ST" in name.upper()
        or code.startswith(("4", "8", "92"))
        or symbol.startswith("bj")
    ):
        return None
    url = (
        f"{SINA_KLINE}?symbol={urllib.parse.quote(symbol)}"
        "&scale=240&ma=no&datalen=12"
    )
    try:
        payload = fetch_json(url)
    except Exception as exc:  # noqa: BLE001
        print(f"failed {code} {name}: {exc}", flush=True)
        return None
    rows = ((payload.get("result") or {}).get("data") or [])
    rows = [row for row in rows if row and row.get("day") and row["day"] <= as_of]
    if len(rows) < 11:
        return None
    rows = rows[-11:]
    if rows[0]["day"] != start_date or rows[-1]["day"] != as_of:
        return None
    start_close = float(rows[0]["close"])
    end_close = float(rows[-1]["close"])
    if start_close <= 0:
        return None
    previous_close = float(rows[-2]["close"]) if len(rows) >= 2 else None
    daily_change = (
        round((end_close / previous_close - 1) * 100, 2)
        if previous_close
        else None
    )
    try:
        float_cap = (
            round(float(stock.get("nmc")) / 10000, 2)
            if stock.get("nmc")
            else None
        )
    except (TypeError, ValueError):
        float_cap = None
    return {
        "code": code,
        "name": name,
        "market": symbol,
        "gain": round((end_close / start_close - 1) * 100, 2),
        "startDate": rows[0]["day"],
        "endDate": rows[-1]["day"],
        "startClose": round(start_close, 3),
        "endClose": round(end_close, 3),
        "changePercent": daily_change,
        "totalMarketCapYi": None,
        "floatMarketCapYi": float_cap,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="抓取近 10 个交易日涨幅前十")
    parser.add_argument(
        "--date",
        default="",
        help="复盘日期，默认取 data/strong-weak 最新日期",
    )
    parser.add_argument(
        "--root",
        default=str(Path(__file__).resolve().parent.parent),
        help="盘眼项目目录",
    )
    args = parser.parse_args()
    root = Path(args.root)
    date = args.date or latest_date(root)
    strong_weak = json.loads(
        (root / "data" / "strong-weak" / f"{date}.json").read_text(encoding="utf-8")
    )
    history_dates = [row["date"] for row in strong_weak.get("history", []) if row.get("date")]
    if len(history_dates) < 11:
        raise RuntimeError(f"{date} 的历史交易日不足 11 个")
    window = history_dates[-11:]
    start_date, as_of = window[0], window[-1]

    names_path = root / "data" / "stock-pools" / "sina-names.json"
    names = (
        {
            str(code): canonical_name(name)
            for code, name in json.loads(names_path.read_text(encoding="utf-8")).items()
        }
        if names_path.exists()
        else {}
    )
    universe = pool_candidates(root, window, names)
    if len(universe) < 20:
        raise RuntimeError(f"涨停池候选过少：仅 {len(universe)} 只")
    names.update({item["code"]: item["name"] for item in universe})
    results: list[dict] = []
    failures = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as executor:
        futures = [
            executor.submit(fetch_bars, stock, as_of, start_date)
            for stock in universe
        ]
        for future in concurrent.futures.as_completed(futures):
            try:
                item = future.result()
            except Exception as exc:  # noqa: BLE001
                failures += 1
                print(f"failed future: {exc}", flush=True)
                continue
            if item:
                results.append(item)
            else:
                failures += 1
    if len(results) < int(len(universe) * 0.85):
        raise RuntimeError(
            f"有效样本覆盖不足：{len(results)}/{len(universe)}，拒绝写入不完整榜单"
        )
    results.sort(key=lambda item: item["gain"], reverse=True)
    top = []
    for index, item in enumerate(results[:10], 1):
        entry = dict(item)
        entry["rank"] = index
        top.append(entry)

    output = {
        "asOf": as_of,
        "startDate": start_date,
        "windowSessions": 10,
        "universe": "近 10 个交易日涨停池去重",
        "poolLookbackDates": window,
        "poolCandidateStocks": len(universe),
        "exclusions": ["ST", "北交所", "上市不足10个交易日"],
        "totalStocks": len(universe),
        "eligibleStocks": len(results),
        "failures": failures,
        "top": top,
        "fetchedAt": datetime.now(TIMEZONE).isoformat(timespec="seconds"),
    }
    target = root / "data" / "stock-pools" / f"ten-day-gainers-{as_of}.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(
        json.dumps(output, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    names_path.parent.mkdir(parents=True, exist_ok=True)
    names_path.write_text(
        json.dumps(names, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(
        f"top={len(top)} eligible={len(results)} total={len(universe)} "
        f"window={start_date}->{as_of}"
    )
    print(target)


if __name__ == "__main__":
    main()
