from __future__ import annotations

import argparse
import concurrent.futures
import json
import time
import urllib.parse
import urllib.request
import unicodedata
from pathlib import Path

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


def fetch_quote(code: str, as_of: str) -> tuple[str, dict | None]:
    if code.startswith(("4", "8", "92")):
        market = "bj"
    elif code.startswith(("6", "9")):
        market = "sh"
    else:
        market = "sz"
    symbol = market + code
    url = (
        f"{SINA_KLINE}?symbol={urllib.parse.quote(symbol)}"
        "&scale=240&ma=no&datalen=12"
    )
    for attempt in range(2):
        try:
            request = urllib.request.Request(
                url,
                headers={
                    "User-Agent": UA,
                    "Referer": "https://finance.sina.com.cn/",
                },
            )
            with urllib.request.urlopen(request, timeout=30) as response:
                payload = json.loads(response.read().decode("utf-8"))
            rows = ((payload.get("result") or {}).get("data") or [])
            rows = [row for row in rows if row and row.get("day") and row["day"] <= as_of]
            if len(rows) < 2 or rows[-1]["day"] != as_of:
                return code, None
            close = float(rows[-1]["close"])
            previous = float(rows[-2]["close"])
            return code, {
                "currentPrice": round(close, 3),
                "currentChangePercent": round((close / previous - 1) * 100, 2)
                if previous
                else None,
            }
        except Exception:  # noqa: BLE001
            if attempt == 0:
                time.sleep(0.4)
    return code, None


def main() -> None:
    parser = argparse.ArgumentParser(description="生成断板股票池与 10 日涨幅数据")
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
    as_of = args.date or latest_date(root)
    strong_weak = json.loads(
        (root / "data" / "strong-weak" / f"{as_of}.json").read_text(encoding="utf-8")
    )
    all_dates = [row["date"] for row in strong_weak.get("history", []) if row.get("date")]
    if len(all_dates) < 5:
        raise RuntimeError(f"{as_of} 的历史交易日不足 5 个")
    last5 = all_dates[-5:]

    names_path = root / "data" / "stock-pools" / "sina-names.json"
    names = (
        {
            str(code): canonical_name(name)
            for code, name in json.loads(names_path.read_text(encoding="utf-8")).items()
        }
        if names_path.exists()
        else {}
    )
    by_date: dict[str, dict] = {}
    for path in sorted((root / "data" / "strong-weak" / "pools").glob("*.json")):
        payload = json.loads(path.read_text(encoding="utf-8"))
        for date, value in (payload.get("pools") or {}).items():
            if date <= as_of:
                by_date[date] = value

    def pool_items(date: str, kind: str = "limitUp") -> list[dict]:
        return list((by_date.get(date) or {}).get(kind) or [])

    missing_pool_dates = [date for date in last5 if date not in by_date]
    if missing_pool_dates:
        raise RuntimeError(
            "缺少原始涨停池数据，无法生成断板池："
            + "、".join(missing_pool_dates)
        )

    def clean(items: list[dict]) -> list[dict]:
        cleaned = []
        for item in items:
            code = str(item.get("code") or "")
            name = canonical_name(names.get(code) or item.get("name"))
            change = item.get("changePercent")
            if "ST" in name.upper():
                continue
            if change is not None and float(change) <= -50:
                continue
            entry = dict(item)
            entry["name"] = name
            cleaned.append(entry)
        return cleaned

    latest_items = clean(pool_items(as_of, "limitUp"))
    latest_codes = {str(item.get("code")) for item in latest_items}
    last_limit_up: dict[str, str] = {}
    records: dict[str, dict] = {}
    for date in last5:
        for item in clean(pool_items(date, "limitUp")):
            code = str(item.get("code"))
            last_limit_up[code] = date
            records[code] = item

    groups = []
    for date in reversed(last5):
        members = []
        for code, last_date in last_limit_up.items():
            if last_date != date or code in latest_codes:
                continue
            record = records.get(code)
            if not record:
                continue
            item = dict(record)
            item["lastLimitUpDate"] = date
            index = last5.index(date)
            item["breakDate"] = last5[index + 1] if index + 1 < len(last5) else None
            members.append(item)
        members.sort(
            key=lambda item: (
                -(int(item.get("boardHeight") or 0)),
                str(item.get("name") or ""),
            )
        )
        groups.append({"date": date, "stocks": members})

    codes = [str(item["code"]) for group in groups for item in group["stocks"]]
    quotes: dict[str, dict] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as executor:
        for code, quote in executor.map(lambda code: fetch_quote(code, as_of), codes):
            if quote:
                quotes[code] = quote
    for group in groups:
        for item in group["stocks"]:
            item.update(quotes.get(str(item["code"]), {}))
    missing_quotes = [code for code in codes if code not in quotes]
    quote_coverage = len(quotes) / len(codes) if codes else 1
    if len(missing_quotes) > max(2, int(len(codes) * 0.1)):
        raise RuntimeError(
            f"断板池行情覆盖不足：{len(quotes)}/{len(codes)}，拒绝写入不完整数据"
        )
    if missing_quotes:
        print(
            f"warning: {len(missing_quotes)} quote(s) unavailable: "
            + ", ".join(missing_quotes[:10]),
            flush=True,
        )

    gainers_path = (
        root / "data" / "stock-pools" / f"ten-day-gainers-{as_of}.json"
    )
    gainers = (
        json.loads(gainers_path.read_text(encoding="utf-8"))
        if gainers_path.exists()
        else None
    )
    payload = {
        "asOf": as_of,
        "tradingDates": last5,
        "brokenGroups": groups,
        "brokenCount": sum(len(group["stocks"]) for group in groups),
        "tenDayGainers": gainers,
        "sources": {
            "broken": "东方财富涨停/炸板池，按最后上板日分组；最新交易日未继续涨停视为断板",
            "quotes": "新浪历史日线（前复权）",
            "quoteCoverage": round(quote_coverage, 3),
        },
    }
    target = root / "data" / "stock-pools" / f"{as_of}.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (root / "stock-pools-data.js").write_text(
        "window.STOCK_POOL_DATA = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(
        f"broken={payload['brokenCount']} groups={len(groups)} "
        f"top={len(gainers.get('top', [])) if gainers else 0} asOf={as_of}"
    )
    print(target)


if __name__ == "__main__":
    main()
