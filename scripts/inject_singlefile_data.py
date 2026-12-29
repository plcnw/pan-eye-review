from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path


DATA_WRAPPERS = {
    "REVIEW_DATA": "review-data.js",
    "MARKET_DATA": "market-data.js",
    "HISTORY_DATA": "history-data.js",
    "SCREEN_DATA": "screen-data.js",
    "SECTOR_DATA": "sector-data.js",
    "AVAILABLE_DATES": "calendar-data.js",
    "PAN_EYE_REFRESH_API": "refresh-config.js",
    "STRONG_WEAK_DATA": "strong-weak-data.js",
    "POOL_MODEL_DATA": "pool-model-data.js",
    "STOCK_POOL_DATA": "stock-pools-data.js",
}


def main() -> None:
    parser = argparse.ArgumentParser(
        description="将最新数据注入最终单文件模板，保留视觉与交互"
    )
    parser.add_argument("--date", required=True)
    parser.add_argument(
        "--root",
        default=str(Path(__file__).resolve().parent.parent),
    )
    args = parser.parse_args()
    root = Path(args.root)
    review_date = args.date

    subprocess.run(
        [
            sys.executable,
            str(root / "scripts" / "build_pool_model.py"),
            "--date",
            review_date,
            "--root",
            str(root),
        ],
        check=True,
    )

    archive_dir = root / "archive"
    archive_dir.mkdir(parents=True, exist_ok=True)
    available_dates = sorted(
        {path.stem for path in archive_dir.glob("*.html")} | {review_date}
    )
    (root / "calendar-data.js").write_text(
        "window.AVAILABLE_DATES = "
        + json.dumps(available_dates, ensure_ascii=False)
        + ";\n",
        encoding="utf-8",
    )

    template_path = root / "templates" / "pan-eye-final.html"
    document = template_path.read_text(encoding="utf-8")
    for variable, filename in DATA_WRAPPERS.items():
        data_path = root / filename
        if not data_path.exists():
            raise RuntimeError(f"缺少最新数据文件：{filename}")
        replacement = (
            "<script>\n"
            + data_path.read_text(encoding="utf-8").rstrip()
            + "\n  </script>"
        )
        pattern = re.compile(
            rf"<script>\s*window\.{re.escape(variable)}\s*=\s*[\s\S]*?\s*</script>"
        )
        document, count = pattern.subn(replacement, document, count=1)
        if count != 1:
            raise RuntimeError(f"模板中未唯一找到 {variable} 数据块")

    target = root / "docs" / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(document, encoding="utf-8")
    archive_target = archive_dir / f"{review_date}.html"
    shutil.copy2(target, archive_target)
    docs_archive = root / "docs" / "archive"
    docs_archive.mkdir(parents=True, exist_ok=True)
    shutil.copy2(target, docs_archive / f"{review_date}.html")
    print(target)
    print(archive_target)


if __name__ == "__main__":
    main()
