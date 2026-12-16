window.SCREEN_DATA = {
  "date": "2026-12-16",
  "capturedAt": "2026-12-17T03:40:09+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5581,
  "limitUpCount": 42,
  "capPassCount": 25,
  "hardExcludedCount": 16,
  "candidateCount": 7,
  "exceptionCount": 4,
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
      "price": 3.17,
      "changePercent": 10.069,
      "turnoverRate": 1.89337,
      "amount": 154825168.0,
      "floatMarketCapYi": 81.77,
      "totalMarketCapYi": 81.77,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz003021",
      "code": "003021",
      "name": "兆威机电",
      "price": 109.87,
      "changePercent": 10.002,
      "turnoverRate": 8.9659,
      "amount": 2012110509.0,
      "floatMarketCapYi": 228.91,
      "totalMarketCapYi": 294.54,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-19",
          "runEnd": "2024-11-20",
          "runLength": 2,
          "breakDate": "2024-11-21",
          "evidence": [
            "断板当日下跌 -5.51%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-02-25",
          "runEnd": "2025-02-26",
          "runLength": 2,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板后两日累计下跌 -10.58%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603926",
      "code": "603926",
      "name": "铁流股份",
      "price": 25.3,
      "changePercent": 10.0,
      "turnoverRate": 9.34622,
      "amount": 524048731.0,
      "floatMarketCapYi": 58.4,
      "totalMarketCapYi": 58.95,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600877",
      "code": "600877",
      "name": "电科芯片",
      "price": 12.45,
      "changePercent": 9.982,
      "turnoverRate": 5.83086,
      "amount": 829300743.0,
      "floatMarketCapYi": 147.42,
      "totalMarketCapYi": 147.42,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz300508",
      "code": "300508",
      "name": "维宏股份",
      "price": 54.96,
      "changePercent": 20.0,
      "turnoverRate": 24.58844,
      "amount": 1069820785.0,
      "floatMarketCapYi": 45.5,
      "totalMarketCapYi": 60.3,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300608",
      "code": "300608",
      "name": "思特奇",
      "price": 10.75,
      "changePercent": 19.978,
      "turnoverRate": 15.21674,
      "amount": 474574146.0,
      "floatMarketCapYi": 32.72,
      "totalMarketCapYi": 37.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002979",
      "code": "002979",
      "name": "雷赛智能",
      "price": 57.99,
      "changePercent": 9.996,
      "turnoverRate": 13.29423,
      "amount": 1688097545.0,
      "floatMarketCapYi": 131.23,
      "totalMarketCapYi": 183.29,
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
      "symbol": "sz002467",
      "code": "002467",
      "name": "二六三",
      "price": 6.77,
      "changePercent": 10.081,
      "turnoverRate": 36.11847,
      "amount": 3034208406.0,
      "floatMarketCapYi": 92.6,
      "totalMarketCapYi": 93.79,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh600103",
      "code": "600103",
      "name": "青山纸业",
      "price": 3.5,
      "changePercent": 10.063,
      "turnoverRate": 16.38528,
      "amount": 1232699341.0,
      "floatMarketCapYi": 77.43,
      "totalMarketCapYi": 77.43,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-25",
          "runEnd": "2026-08-27",
          "runLength": 3,
          "breakDate": "2026-08-28",
          "evidence": [
            "断板日高开 9.97% 后盘中回落 -8.35%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz301391",
      "code": "301391",
      "name": "卡莱特",
      "price": 72.86,
      "changePercent": 19.993,
      "turnoverRate": 19.14318,
      "amount": 1175714485.0,
      "floatMarketCapYi": 67.64,
      "totalMarketCapYi": 69.23,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-17",
          "runEnd": "2026-11-19",
          "runLength": 3,
          "breakDate": "2026-11-20",
          "evidence": [
            "断板当日下跌 -8.11%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-27",
          "runEnd": "2026-11-30",
          "runLength": 2,
          "breakDate": "2026-12-01",
          "evidence": [
            "断板当日下跌 -12.55%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002009",
      "code": "002009",
      "name": "天奇股份",
      "price": 17.42,
      "changePercent": 9.975,
      "turnoverRate": 16.5442,
      "amount": 969411147.0,
      "floatMarketCapYi": 61.71,
      "totalMarketCapYi": 70.07,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-25",
          "runEnd": "2025-12-30",
          "runLength": 4,
          "breakDate": "2025-12-31",
          "evidence": [
            "断板日高开 5.30% 后盘中回落 -8.33%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-01-26",
          "runEnd": "2026-01-27",
          "runLength": 2,
          "breakDate": "2026-01-28",
          "evidence": [
            "断板当日下跌 -7.71%",
            "断板后两日累计下跌 -10.18%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600592",
      "code": "600592",
      "name": "龙溪股份",
      "price": 16.87,
      "changePercent": 9.974,
      "turnoverRate": 10.74227,
      "amount": 696323149.0,
      "floatMarketCapYi": 67.4,
      "totalMarketCapYi": 67.4,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-26",
          "runEnd": "2025-02-27",
          "runLength": 2,
          "breakDate": "2025-02-28",
          "evidence": [
            "断板日高开 2.38% 后盘中回落 -10.41%",
            "断板当日下跌 -8.28%",
            "断板后两日累计下跌 -10.66%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002212",
      "code": "002212",
      "name": "天融信",
      "price": 6.97,
      "changePercent": 9.937,
      "turnoverRate": 8.54054,
      "amount": 680717130.0,
      "floatMarketCapYi": 81.33,
      "totalMarketCapYi": 82.21,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-08-21",
          "runEnd": "2025-08-22",
          "runLength": 2,
          "breakDate": "2025-08-25",
          "evidence": [
            "断板日高开 7.39% 后盘中回落 -6.15%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000676",
      "code": "000676",
      "name": "智度股份",
      "price": 6.79,
      "changePercent": 10.049,
      "turnoverRate": 7.35044,
      "amount": 616227768.0,
      "floatMarketCapYi": 85.01,
      "totalMarketCapYi": 87.19,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-07-15",
          "runEnd": "2026-07-17",
          "runLength": 3,
          "breakDate": "2026-07-20",
          "evidence": [
            "断板当日下跌 -7.31%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000818",
      "code": "000818",
      "name": "航锦科技",
      "price": 11.33,
      "changePercent": 10.0,
      "turnoverRate": 8.28988,
      "amount": 586534775.0,
      "floatMarketCapYi": 74.58,
      "totalMarketCapYi": 74.78,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-19",
          "runEnd": "2025-02-20",
          "runLength": 2,
          "breakDate": "2025-02-21",
          "evidence": [
            "断板日高开 4.73% 后盘中回落 -10.00%",
            "断板当日下跌 -5.75%",
            "断板后两日累计下跌 -15.18%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-06-24",
          "runEnd": "2026-06-25",
          "runLength": 2,
          "breakDate": "2026-06-26",
          "evidence": [
            "断板日高开 5.00% 后盘中回落 -10.16%",
            "断板当日下跌 -5.67%",
            "断板后两日累计下跌 -10.87%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-11",
          "runEnd": "2026-12-14",
          "runLength": 2,
          "breakDate": "2026-12-15",
          "evidence": [
            "断板当日下跌 -9.25%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603399",
      "code": "603399",
      "name": "永杉锂业",
      "price": 10.74,
      "changePercent": 10.041,
      "turnoverRate": 9.61585,
      "amount": 518234084.0,
      "floatMarketCapYi": 55.02,
      "totalMarketCapYi": 55.02,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-11",
          "runEnd": "2024-11-12",
          "runLength": 2,
          "breakDate": "2024-11-13",
          "evidence": [
            "断板当日下跌 -6.35%",
            "断板后两日累计下跌 -15.70%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603040",
      "code": "603040",
      "name": "新坐标",
      "price": 53.83,
      "changePercent": 9.992,
      "turnoverRate": 4.92297,
      "amount": 496047528.0,
      "floatMarketCapYi": 106.23,
      "totalMarketCapYi": 106.23,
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
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -10.96%"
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
      "price": 11.13,
      "changePercent": 9.98,
      "turnoverRate": 4.90331,
      "amount": 306612894.0,
      "floatMarketCapYi": 62.53,
      "totalMarketCapYi": 62.6,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh601908",
      "code": "601908",
      "name": "京运通",
      "price": 2.75,
      "changePercent": 10.0,
      "turnoverRate": 4.66009,
      "amount": 302489233.0,
      "floatMarketCapYi": 66.4,
      "totalMarketCapYi": 66.4,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-23",
          "runEnd": "2024-12-24",
          "runLength": 2,
          "breakDate": "2024-12-25",
          "evidence": [
            "断板日高开 5.82% 后盘中回落 -5.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-05-15",
          "runEnd": "2025-05-16",
          "runLength": 2,
          "breakDate": "2025-05-19",
          "evidence": [
            "断板日高开 4.26% 后盘中回落 -7.45%",
            "断板后两日累计下跌 -12.53%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-10",
          "runEnd": "2025-07-14",
          "runLength": 3,
          "breakDate": "2025-07-15",
          "evidence": [
            "断板日高开 4.96% 后盘中回落 -13.14%",
            "断板当日下跌 -8.84%",
            "断板后两日累计下跌 -17.67%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603098",
      "code": "603098",
      "name": "森特股份",
      "price": 11.95,
      "changePercent": 10.037,
      "turnoverRate": 2.4798,
      "amount": 150657005.0,
      "floatMarketCapYi": 64.39,
      "totalMarketCapYi": 64.47,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-31",
          "runEnd": "2024-11-01",
          "runLength": 2,
          "breakDate": "2024-11-04",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -6.72%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-25",
          "runEnd": "2025-08-26",
          "runLength": 2,
          "breakDate": "2025-08-27",
          "evidence": [
            "断板当日下跌 -9.88%",
            "断板后两日累计下跌 -11.49%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603196",
      "code": "603196",
      "name": "璞源材料",
      "price": 15.39,
      "changePercent": 10.007,
      "turnoverRate": 3.44891,
      "amount": 122024198.0,
      "floatMarketCapYi": 36.47,
      "totalMarketCapYi": 64.44,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-17",
          "runEnd": "2024-11-07",
          "runLength": 6,
          "breakDate": "2024-11-08",
          "evidence": [
            "断板日高开 10.03% 后盘中回落 -11.06%",
            "断板后两日累计下跌 -11.90%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603933",
      "code": "603933",
      "name": "睿能科技",
      "price": 17.97,
      "changePercent": 9.976,
      "turnoverRate": 3.06194,
      "amount": 110280522.0,
      "floatMarketCapYi": 37.3,
      "totalMarketCapYi": 37.3,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-11-27",
          "runEnd": "2025-12-02",
          "runLength": 4,
          "breakDate": "2025-12-03",
          "evidence": [
            "断板当日下跌 -6.30%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-10-22",
          "runEnd": "2026-10-23",
          "runLength": 2,
          "breakDate": "2026-10-26",
          "evidence": [
            "断板日高开 9.98% 后盘中回落 -11.55%",
            "断板后两日累计下跌 -12.46%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002641",
      "code": "002641",
      "name": "公元股份",
      "price": 3.53,
      "changePercent": 9.969,
      "turnoverRate": 1.09809,
      "amount": 42347537.0,
      "floatMarketCapYi": 39.92,
      "totalMarketCapYi": 43.39,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-18",
          "runEnd": "2025-09-19",
          "runLength": 2,
          "breakDate": "2025-09-22",
          "evidence": [
            "断板日高开 10.04% 后盘中回落 -15.56%",
            "断板当日下跌 -7.09%",
            "断板后两日累计下跌 -12.99%"
          ],
          "confidence": "high"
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
      "price": 3.17,
      "changePercent": 10.069,
      "turnoverRate": 1.89337,
      "amount": 154825168.0,
      "floatMarketCapYi": 81.77,
      "totalMarketCapYi": 81.77,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "price": 12.45,
      "changePercent": 9.982,
      "turnoverRate": 5.83086,
      "amount": 829300743.0,
      "floatMarketCapYi": 147.42,
      "totalMarketCapYi": 147.42,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sh603926",
      "code": "603926",
      "name": "铁流股份",
      "price": 25.3,
      "changePercent": 10.0,
      "turnoverRate": 9.34622,
      "amount": 524048731.0,
      "floatMarketCapYi": 58.4,
      "totalMarketCapYi": 58.95,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz003021",
      "code": "003021",
      "name": "兆威机电",
      "price": 109.87,
      "changePercent": 10.002,
      "turnoverRate": 8.9659,
      "amount": 2012110509.0,
      "floatMarketCapYi": 228.91,
      "totalMarketCapYi": 294.54,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-19",
          "runEnd": "2024-11-20",
          "runLength": 2,
          "breakDate": "2024-11-21",
          "evidence": [
            "断板当日下跌 -5.51%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-02-25",
          "runEnd": "2025-02-26",
          "runLength": 2,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板后两日累计下跌 -10.58%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    }
  ],
  "failures": [
    "ST豆神: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sz300010,day,,,520,qfq",
    "ST合力泰: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sz002217,day,,,520,qfq"
  ]
};
