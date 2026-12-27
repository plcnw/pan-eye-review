from __future__ import annotations

import json
from datetime import date
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
REVIEW_DIR = ROOT / "data" / "review"
OUTPUT = ROOT / "pool-model-data.js"


def load_days() -> list[tuple[date, dict]]:
    days: list[tuple[date, dict]] = []
    for path in sorted(REVIEW_DIR.glob("*.json")):
        try:
            day = date.fromisoformat(path.stem)
            payload = json.loads(path.read_text(encoding="utf-8"))
        except (ValueError, OSError, json.JSONDecodeError):
            continue
        days.append((day, payload))
    return days


def ladder_map(payload: dict) -> dict[str, int]:
    result: dict[str, int] = {}
    for level in payload.get("ladder") or []:
        board = int(level.get("level") or 0)
        for stock in level.get("stocks") or []:
            name = str(stock.get("name") or "").strip()
            if name and board >= 2:
                result[name] = board
    return result


days = load_days()
events: list[dict] = []
valid_transitions: list[dict] = []

for index, (day, payload) in enumerate(days[:-1]):
    next_day, next_payload = days[index + 1]
    gap = (next_day - day).days
    # Missing review dates create uncertain intervals; do not count them as breaks.
    if gap > 4:
        continue
    current = ladder_map(payload)
    following = ladder_map(next_payload)
    following_max_board = max(following.values(), default=0)
    transition_events: list[dict] = []
    for winner, board in current.items():
        if following.get(winner) != board + 1:
            continue
        for loser, loser_board in current.items():
            if loser == winner or loser_board != board:
                continue
            if loser in following:
                continue
            transition_events.append(
                {
                    "date": day.isoformat(),
                    "nextDate": next_day.isoformat(),
                    "level": board,
                    "winner": winner,
                    "loser": loser,
                    "kind": "next-day-promote-break",
                    "resultingBoard": board + 1,
                    "followingMarketMaxBoard": following_max_board,
                    "capturedMarketHigh": board + 1 == following_max_board,
                }
            )
    if transition_events:
        valid_transitions.append(
            {
                "date": day.isoformat(),
                "nextDate": next_day.isoformat(),
                "eventCount": len(transition_events),
            }
        )
        events.extend(transition_events)

payload = {
    "version": 1,
    "generatedFrom": {
        "reviewDays": len(days),
        "firstDate": days[0][0].isoformat() if days else "",
        "lastDate": days[-1][0].isoformat() if days else "",
        "validTransitions": len(valid_transitions),
    },
    "rules": {
        "minimumBoard": 2,
        "excludeOneToTwo": True,
        "singleHighestLeaderWinConfirmsTendency": True,
        "definition": "T日同梯队二板及以上，下一有效复盘日一晋一断；一进二不记录。",
    },
    "transitions": valid_transitions,
    "events": events,
}

OUTPUT.write_text(
    "window.POOL_MODEL_DATA = "
    + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    + ";\n",
    encoding="utf-8",
)
print(f"{OUTPUT} · {len(days)} review days · {len(events)} card-position edges")
