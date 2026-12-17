window.SCREEN_DATA = {
  "date": "2026-12-17",
  "capturedAt": "2026-12-18T00:03:58+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5581,
  "limitUpCount": 55,
  "capPassCount": 33,
  "hardExcludedCount": 16,
  "candidateCount": 17,
  "exceptionCount": 5,
  "rules": {
    "floatMarketCapYi": [
      30,
      250
    ],
    "aKillScope": "仅当前首板",
    "aKillMethod": "连续至少两个涨停后，断板日下跌超过5%、高开后盘中回落超过5%，或断板后两日累计下跌超过8%。",
    "resonance": "分钟级共振尚未接入，当前仅保留二板以上梯队例外。"
  },
  "candidates": [
    {
      "symbol": "sh600376",
      "code": "600376",
      "name": "首开股份",
      "price": 3.49,
      "changePercent": 10.095,
      "turnoverRate": 12.6485,
      "amount": 1119813248.0,
      "floatMarketCapYi": 90.03,
      "totalMarketCapYi": 90.03,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-19",
          "runEnd": "2025-02-20",
          "runLength": 2,
          "breakDate": "2025-02-21",
          "evidence": [
            "断板日高开 3.83% 后盘中回落 -6.38%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-09-12",
          "runEnd": "2025-09-18",
          "runLength": 5,
          "breakDate": "2025-09-19",
          "evidence": [
            "断板日高开 4.34% 后盘中回落 -13.78%",
            "断板当日下跌 -10.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-17",
          "runEnd": "2025-11-18",
          "runLength": 2,
          "breakDate": "2025-11-19",
          "evidence": [
            "断板当日下跌 -10.04%",
            "断板后两日累计下跌 -17.47%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600877",
      "code": "600877",
      "name": "电科芯片",
      "price": 13.7,
      "changePercent": 10.04,
      "turnoverRate": 4.12579,
      "amount": 668503515.0,
      "floatMarketCapYi": 162.22,
      "totalMarketCapYi": 162.22,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-12",
          "runEnd": "2026-01-13",
          "runLength": 2,
          "breakDate": "2026-01-14",
          "evidence": [
            "断板后两日累计下跌 -8.56%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz300608",
      "code": "300608",
      "name": "思特奇",
      "price": 12.9,
      "changePercent": 20.0,
      "turnoverRate": 9.82899,
      "amount": 380692477.0,
      "floatMarketCapYi": 39.26,
      "totalMarketCapYi": 44.9,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002467",
      "code": "002467",
      "name": "二六三",
      "price": 7.45,
      "changePercent": 10.044,
      "turnoverRate": 29.31169,
      "amount": 2889469207.0,
      "floatMarketCapYi": 101.9,
      "totalMarketCapYi": 103.21,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-20",
          "runEnd": "2024-11-28",
          "runLength": 7,
          "breakDate": "2024-11-29",
          "evidence": [
            "断板当日下跌 -8.66%",
            "断板后两日累计下跌 -15.97%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-08",
          "runEnd": "2026-12-10",
          "runLength": 3,
          "breakDate": "2026-12-11",
          "evidence": [
            "断板当日下跌 -5.73%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002045",
      "code": "002045",
      "name": "国光电器",
      "price": 12.24,
      "changePercent": 9.973,
      "turnoverRate": 5.95636,
      "amount": 402831933.0,
      "floatMarketCapYi": 68.77,
      "totalMarketCapYi": 68.85,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-15",
          "runEnd": "2024-11-20",
          "runLength": 4,
          "breakDate": "2024-11-21",
          "evidence": [
            "断板日高开 5.37% 后盘中回落 -5.55%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-11-22",
          "runEnd": "2024-11-25",
          "runLength": 2,
          "breakDate": "2024-11-26",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -10.94%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz301602",
      "code": "301602",
      "name": "超研股份",
      "price": 14.57,
      "changePercent": 20.016,
      "turnoverRate": 5.11809,
      "amount": 147760357.0,
      "floatMarketCapYi": 30.38,
      "totalMarketCapYi": 62.41,
      "lookbackDays": 461,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300638",
      "code": "300638",
      "name": "广和通",
      "price": 21.25,
      "changePercent": 19.989,
      "turnoverRate": 20.84352,
      "amount": 2285384371.0,
      "floatMarketCapYi": 112.15,
      "totalMarketCapYi": 190.92,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603169",
      "code": "603169",
      "name": "兰石重装",
      "price": 6.14,
      "changePercent": 10.036,
      "turnoverRate": 7.50016,
      "amount": 572682842.0,
      "floatMarketCapYi": 80.21,
      "totalMarketCapYi": 80.21,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002583",
      "code": "002583",
      "name": "海能达",
      "price": 9.32,
      "changePercent": 10.035,
      "turnoverRate": 4.57095,
      "amount": 532385936.0,
      "floatMarketCapYi": 119.59,
      "totalMarketCapYi": 170.58,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000881",
      "code": "000881",
      "name": "中广核技",
      "price": 6.25,
      "changePercent": 10.035,
      "turnoverRate": 3.49226,
      "amount": 194679434.0,
      "floatMarketCapYi": 57.2,
      "totalMarketCapYi": 59.09,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603266",
      "code": "603266",
      "name": "天龙股份",
      "price": 15.47,
      "changePercent": 10.028,
      "turnoverRate": 1.6674,
      "amount": 50626897.0,
      "floatMarketCapYi": 30.77,
      "totalMarketCapYi": 30.77,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002268",
      "code": "002268",
      "name": "电科网安",
      "price": 26.02,
      "changePercent": 10.021,
      "turnoverRate": 15.13422,
      "amount": 3172379522.0,
      "floatMarketCapYi": 219.9,
      "totalMarketCapYi": 220.03,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002935",
      "code": "002935",
      "name": "天奥电子",
      "price": 14.86,
      "changePercent": 9.993,
      "turnoverRate": 2.42881,
      "amount": 147130032.0,
      "floatMarketCapYi": 61.68,
      "totalMarketCapYi": 62.69,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600850",
      "code": "600850",
      "name": "电科数字",
      "price": 15.42,
      "changePercent": 9.986,
      "turnoverRate": 3.65367,
      "amount": 446828989.0,
      "floatMarketCapYi": 125.86,
      "totalMarketCapYi": 125.86,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600381",
      "code": "600381",
      "name": "青海春天",
      "price": 5.51,
      "changePercent": 9.98,
      "turnoverRate": 7.67691,
      "amount": 241565517.0,
      "floatMarketCapYi": 32.35,
      "totalMarketCapYi": 32.35,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002368",
      "code": "002368",
      "name": "太极股份",
      "price": 13.02,
      "changePercent": 9.966,
      "turnoverRate": 3.74803,
      "amount": 292381518.0,
      "floatMarketCapYi": 80.93,
      "totalMarketCapYi": 81.14,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz001208",
      "code": "001208",
      "name": "华菱线缆",
      "price": 12.36,
      "changePercent": 9.964,
      "turnoverRate": 17.91968,
      "amount": 693378450.0,
      "floatMarketCapYi": 39.4,
      "totalMarketCapYi": 78.9,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    }
  ],
  "hardExcluded": [
    {
      "symbol": "sz000678",
      "code": "000678",
      "name": "襄阳轴承",
      "price": 18.46,
      "changePercent": 10.012,
      "turnoverRate": 20.72712,
      "amount": 1683343370.0,
      "floatMarketCapYi": 84.84,
      "totalMarketCapYi": 84.84,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-10",
          "runEnd": "2025-03-13",
          "runLength": 4,
          "breakDate": "2025-03-14",
          "evidence": [
            "断板当日下跌 -6.72%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-03-17",
          "runEnd": "2025-03-20",
          "runLength": 4,
          "breakDate": "2025-03-21",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -18.99%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-24",
          "runEnd": "2026-09-30",
          "runLength": 4,
          "breakDate": "2026-10-08",
          "evidence": [
            "断板当日下跌 -5.04%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002197",
      "code": "002197",
      "name": "证通电子",
      "price": 9.0,
      "changePercent": 10.024,
      "turnoverRate": 34.14674,
      "amount": 1534381981.0,
      "floatMarketCapYi": 48.06,
      "totalMarketCapYi": 55.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-07-21",
          "runEnd": "2026-07-23",
          "runLength": 3,
          "breakDate": "2026-07-24",
          "evidence": [
            "断板当日下跌 -10.04%",
            "断板后两日累计下跌 -10.56%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-25",
          "runEnd": "2026-12-02",
          "runLength": 6,
          "breakDate": "2026-12-03",
          "evidence": [
            "断板当日下跌 -5.81%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002724",
      "code": "002724",
      "name": "海洋王",
      "price": 10.54,
      "changePercent": 10.021,
      "turnoverRate": 15.77146,
      "amount": 874552095.0,
      "floatMarketCapYi": 59.78,
      "totalMarketCapYi": 81.32,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-23",
          "runEnd": "2026-11-24",
          "runLength": 2,
          "breakDate": "2026-11-25",
          "evidence": [
            "断板当日下跌 -9.66%",
            "断板后两日累计下跌 -13.45%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603051",
      "code": "603051",
      "name": "鹿山新材",
      "price": 32.34,
      "changePercent": 10.0,
      "turnoverRate": 14.28257,
      "amount": 730565869.0,
      "floatMarketCapYi": 52.27,
      "totalMarketCapYi": 52.76,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-02",
          "runEnd": "2025-09-03",
          "runLength": 2,
          "breakDate": "2025-09-04",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -11.25%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-26",
          "runEnd": "2026-11-30",
          "runLength": 3,
          "breakDate": "2026-12-01",
          "evidence": [
            "断板日高开 3.07% 后盘中回落 -7.32%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002881",
      "code": "002881",
      "name": "美格智能",
      "price": 43.05,
      "changePercent": 9.99,
      "turnoverRate": 8.79631,
      "amount": 687648274.0,
      "floatMarketCapYi": 79.06,
      "totalMarketCapYi": 132.01,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-24",
          "runEnd": "2025-02-12",
          "runLength": 8,
          "breakDate": "2025-02-13",
          "evidence": [
            "断板当日下跌 -9.57%",
            "断板后两日累计下跌 -18.62%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002235",
      "code": "002235",
      "name": "安妮股份",
      "price": 6.62,
      "changePercent": 9.967,
      "turnoverRate": 16.75218,
      "amount": 608119359.0,
      "floatMarketCapYi": 36.65,
      "totalMarketCapYi": 38.37,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-08",
          "runEnd": "2025-12-11",
          "runLength": 4,
          "breakDate": "2025-12-12",
          "evidence": [
            "断板当日下跌 -5.51%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600776",
      "code": "600776",
      "name": "东方通信",
      "price": 12.18,
      "changePercent": 10.027,
      "turnoverRate": 4.95031,
      "amount": 566764843.0,
      "floatMarketCapYi": 116.44,
      "totalMarketCapYi": 152.98,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-26",
          "runEnd": "2024-11-27",
          "runLength": 2,
          "breakDate": "2024-11-28",
          "evidence": [
            "断板日高开 5.41% 后盘中回落 -9.92%",
            "断板当日下跌 -5.05%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-09-10",
          "runEnd": "2025-09-11",
          "runLength": 2,
          "breakDate": "2025-09-12",
          "evidence": [
            "断板日高开 5.19% 后盘中回落 -5.89%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600201",
      "code": "600201",
      "name": "生物股份",
      "price": 14.37,
      "changePercent": 10.031,
      "turnoverRate": 2.97334,
      "amount": 457429476.0,
      "floatMarketCapYi": 158.06,
      "totalMarketCapYi": 158.06,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-07-16",
          "runEnd": "2025-07-17",
          "runLength": 2,
          "breakDate": "2025-07-18",
          "evidence": [
            "断板当日下跌 -5.58%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002969",
      "code": "002969",
      "name": "嘉美包装",
      "price": 8.86,
      "changePercent": 10.062,
      "turnoverRate": 4.01943,
      "amount": 382131135.0,
      "floatMarketCapYi": 96.82,
      "totalMarketCapYi": 97.33,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-19",
          "runEnd": "2026-01-20",
          "runLength": 2,
          "breakDate": "2026-01-21",
          "evidence": [
            "断板日高开 9.97% 后盘中回落 -6.70%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600785",
      "code": "600785",
      "name": "新华百货",
      "price": 10.96,
      "changePercent": 10.04,
      "turnoverRate": 10.10742,
      "amount": 339869771.0,
      "floatMarketCapYi": 34.62,
      "totalMarketCapYi": 34.62,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-07",
          "runEnd": "2025-02-10",
          "runLength": 2,
          "breakDate": "2025-02-11",
          "evidence": [
            "断板当日下跌 -5.65%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-07-15",
          "runEnd": "2026-07-16",
          "runLength": 2,
          "breakDate": "2026-07-17",
          "evidence": [
            "断板当日下跌 -7.73%",
            "断板后两日累计下跌 -13.63%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600468",
      "code": "600468",
      "name": "百利电气",
      "price": 5.69,
      "changePercent": 10.058,
      "turnoverRate": 5.53644,
      "amount": 334617382.0,
      "floatMarketCapYi": 61.89,
      "totalMarketCapYi": 61.89,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-16",
          "runEnd": "2025-05-20",
          "runLength": 3,
          "breakDate": "2025-05-21",
          "evidence": [
            "断板日高开 6.76% 后盘中回落 -7.57%",
            "断板后两日累计下跌 -11.21%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-05-30",
          "runEnd": "2025-06-03",
          "runLength": 2,
          "breakDate": "2025-06-04",
          "evidence": [
            "断板日高开 10.02% 后盘中回落 -8.28%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-06-06",
          "runEnd": "2025-06-10",
          "runLength": 3,
          "breakDate": "2025-06-11",
          "evidence": [
            "断板当日下跌 -9.89%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz001317",
      "code": "001317",
      "name": "三羊马",
      "price": 40.87,
      "changePercent": 10.013,
      "turnoverRate": 7.84714,
      "amount": 263752251.0,
      "floatMarketCapYi": 34.94,
      "totalMarketCapYi": 34.97,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-15",
          "runEnd": "2025-12-17",
          "runLength": 3,
          "breakDate": "2025-12-18",
          "evidence": [
            "断板日高开 3.15% 后盘中回落 -9.32%",
            "断板当日下跌 -6.47%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-02",
          "runEnd": "2026-07-03",
          "runLength": 2,
          "breakDate": "2026-07-06",
          "evidence": [
            "断板当日下跌 -9.99%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-09-18",
          "runEnd": "2026-09-22",
          "runLength": 3,
          "breakDate": "2026-09-23",
          "evidence": [
            "断板当日下跌 -10.01%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600654",
      "code": "600654",
      "name": "中安科",
      "price": 2.87,
      "changePercent": 9.962,
      "turnoverRate": 3.45473,
      "amount": 222333035.0,
      "floatMarketCapYi": 66.51,
      "totalMarketCapYi": 81.66,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-13",
          "runEnd": "2024-11-18",
          "runLength": 4,
          "breakDate": "2024-11-19",
          "evidence": [
            "断板日高开 5.98% 后盘中回落 -11.84%",
            "断板当日下跌 -6.56%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-04-03",
          "runEnd": "2026-04-08",
          "runLength": 3,
          "breakDate": "2026-04-09",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -7.44%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-27",
          "runEnd": "2026-08-28",
          "runLength": 2,
          "breakDate": "2026-08-31",
          "evidence": [
            "断板当日下跌 -7.44%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz300147",
      "code": "300147",
      "name": "*ST香雪",
      "price": 6.4,
      "changePercent": 5.96,
      "turnoverRate": 2.97088,
      "amount": 122737394.0,
      "floatMarketCapYi": 42.09,
      "totalMarketCapYi": 42.32,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-29",
          "runEnd": "2024-10-30",
          "runLength": 2,
          "breakDate": "2024-10-31",
          "evidence": [
            "断板后两日累计下跌 -17.83%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-27",
          "runEnd": "2026-10-28",
          "runLength": 2,
          "breakDate": "2026-10-29",
          "evidence": [
            "断板当日下跌 -5.45%",
            "断板后两日累计下跌 -15.04%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh600889",
      "code": "600889",
      "name": "*ST京化",
      "price": 13.63,
      "changePercent": 5.823,
      "turnoverRate": 1.6031,
      "amount": 84105819.0,
      "floatMarketCapYi": 52.94,
      "totalMarketCapYi": 79.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-01",
          "runEnd": "2024-12-03",
          "runLength": 13,
          "breakDate": "2024-12-04",
          "evidence": [
            "断板当日下跌 -6.82%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2024-12-24",
          "runEnd": "2024-12-25",
          "runLength": 2,
          "breakDate": "2024-12-26",
          "evidence": [
            "断板后两日累计下跌 -12.87%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh603758",
      "code": "603758",
      "name": "秦安股份",
      "price": 9.67,
      "changePercent": 10.011,
      "turnoverRate": 1.06041,
      "amount": 43614791.0,
      "floatMarketCapYi": 41.88,
      "totalMarketCapYi": 41.88,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-07",
          "runEnd": "2026-08-13",
          "runLength": 5,
          "breakDate": "2026-08-14",
          "evidence": [
            "断板当日下跌 -9.97%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    }
  ],
  "exceptions": [
    {
      "symbol": "sh600376",
      "code": "600376",
      "name": "首开股份",
      "price": 3.49,
      "changePercent": 10.095,
      "turnoverRate": 12.6485,
      "amount": 1119813248.0,
      "floatMarketCapYi": 90.03,
      "totalMarketCapYi": 90.03,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-19",
          "runEnd": "2025-02-20",
          "runLength": 2,
          "breakDate": "2025-02-21",
          "evidence": [
            "断板日高开 3.83% 后盘中回落 -6.38%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-09-12",
          "runEnd": "2025-09-18",
          "runLength": 5,
          "breakDate": "2025-09-19",
          "evidence": [
            "断板日高开 4.34% 后盘中回落 -13.78%",
            "断板当日下跌 -10.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-17",
          "runEnd": "2025-11-18",
          "runLength": 2,
          "breakDate": "2025-11-19",
          "evidence": [
            "断板当日下跌 -10.04%",
            "断板后两日累计下跌 -17.47%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600877",
      "code": "600877",
      "name": "电科芯片",
      "price": 13.7,
      "changePercent": 10.04,
      "turnoverRate": 4.12579,
      "amount": 668503515.0,
      "floatMarketCapYi": 162.22,
      "totalMarketCapYi": 162.22,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-12",
          "runEnd": "2026-01-13",
          "runLength": 2,
          "breakDate": "2026-01-14",
          "evidence": [
            "断板后两日累计下跌 -8.56%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002045",
      "code": "002045",
      "name": "国光电器",
      "price": 12.24,
      "changePercent": 9.973,
      "turnoverRate": 5.95636,
      "amount": 402831933.0,
      "floatMarketCapYi": 68.77,
      "totalMarketCapYi": 68.85,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-15",
          "runEnd": "2024-11-20",
          "runLength": 4,
          "breakDate": "2024-11-21",
          "evidence": [
            "断板日高开 5.37% 后盘中回落 -5.55%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-11-22",
          "runEnd": "2024-11-25",
          "runLength": 2,
          "breakDate": "2024-11-26",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -10.94%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002467",
      "code": "002467",
      "name": "二六三",
      "price": 7.45,
      "changePercent": 10.044,
      "turnoverRate": 29.31169,
      "amount": 2889469207.0,
      "floatMarketCapYi": 101.9,
      "totalMarketCapYi": 103.21,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-20",
          "runEnd": "2024-11-28",
          "runLength": 7,
          "breakDate": "2024-11-29",
          "evidence": [
            "断板当日下跌 -8.66%",
            "断板后两日累计下跌 -15.97%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-08",
          "runEnd": "2026-12-10",
          "runLength": 3,
          "breakDate": "2026-12-11",
          "evidence": [
            "断板当日下跌 -5.73%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz300608",
      "code": "300608",
      "name": "思特奇",
      "price": 12.9,
      "changePercent": 20.0,
      "turnoverRate": 9.82899,
      "amount": 380692477.0,
      "floatMarketCapYi": 39.26,
      "totalMarketCapYi": 44.9,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    }
  ],
  "failures": []
};
