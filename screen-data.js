window.SCREEN_DATA = {
  "date": "2026-12-22",
  "capturedAt": "2026-12-23T01:12:19+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5582,
  "limitUpCount": 51,
  "capPassCount": 30,
  "hardExcludedCount": 13,
  "candidateCount": 17,
  "exceptionCount": 11,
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
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 6.14,
      "changePercent": 10.036,
      "turnoverRate": 0.9594,
      "amount": 37262450.0,
      "floatMarketCapYi": 38.84,
      "totalMarketCapYi": 39.19,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-21",
          "runEnd": "2024-11-25",
          "runLength": 3,
          "breakDate": "2024-11-26",
          "evidence": [
            "断板当日下跌 -10.29%",
            "断板后两日累计下跌 -19.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-03",
          "runEnd": "2025-01-10",
          "runLength": 6,
          "breakDate": "2025-01-13",
          "evidence": [
            "断板当日下跌 -10.13%",
            "断板后两日累计下跌 -13.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-02-24",
          "runEnd": "2025-02-26",
          "runLength": 3,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板当日下跌 -10.25%",
            "断板后两日累计下跌 -8.73%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002501",
      "code": "002501",
      "name": "*ST利源",
      "price": 0.96,
      "changePercent": 10.345,
      "turnoverRate": 4.00026,
      "amount": 133733577.0,
      "floatMarketCapYi": 34.03,
      "totalMarketCapYi": 34.08,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-05",
          "runEnd": "2024-11-11",
          "runLength": 5,
          "breakDate": "2024-11-12",
          "evidence": [
            "断板日高开 8.74% 后盘中回落 -16.96%",
            "断板当日下跌 -9.71%",
            "断板后两日累计下跌 -15.05%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-02-21",
          "runEnd": "2025-02-26",
          "runLength": 4,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板日高开 3.26% 后盘中回落 -12.98%",
            "断板当日下跌 -10.14%",
            "断板后两日累计下跌 -19.20%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-05-11",
          "runEnd": "2026-05-14",
          "runLength": 4,
          "breakDate": "2026-05-15",
          "evidence": [
            "断板当日下跌 -5.19%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz000796",
      "code": "000796",
      "name": "凯撒旅业",
      "price": 4.09,
      "changePercent": 9.946,
      "turnoverRate": 9.02263,
      "amount": 488654474.0,
      "floatMarketCapYi": 54.43,
      "totalMarketCapYi": 65.59,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002482",
      "code": "002482",
      "name": "广田集团",
      "price": 1.07,
      "changePercent": 10.309,
      "turnoverRate": 1.80545,
      "amount": 72313598.0,
      "floatMarketCapYi": 40.05,
      "totalMarketCapYi": 40.14,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-28",
          "runEnd": "2024-12-04",
          "runLength": 5,
          "breakDate": "2024-12-05",
          "evidence": [
            "断板当日下跌 -5.61%",
            "断板后两日累计下跌 -11.88%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000736",
      "code": "000736",
      "name": "中交发展",
      "price": 4.38,
      "changePercent": 10.05,
      "turnoverRate": 4.6204,
      "amount": 151117952.0,
      "floatMarketCapYi": 32.72,
      "totalMarketCapYi": 32.72,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603712",
      "code": "603712",
      "name": "七一二",
      "price": 13.82,
      "changePercent": 10.032,
      "turnoverRate": 9.88179,
      "amount": 1034447140.0,
      "floatMarketCapYi": 106.69,
      "totalMarketCapYi": 106.69,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603777",
      "code": "603777",
      "name": "来伊份",
      "price": 14.51,
      "changePercent": 10.008,
      "turnoverRate": 7.88576,
      "amount": 372243788.0,
      "floatMarketCapYi": 48.52,
      "totalMarketCapYi": 48.52,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-20",
          "runEnd": "2024-12-25",
          "runLength": 4,
          "breakDate": "2024-12-26",
          "evidence": [
            "断板后两日累计下跌 -9.70%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-31",
          "runEnd": "2025-01-02",
          "runLength": 2,
          "breakDate": "2025-01-03",
          "evidence": [
            "断板日高开 2.59% 后盘中回落 -12.30%",
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -19.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-09",
          "runEnd": "2025-01-16",
          "runLength": 6,
          "breakDate": "2025-01-17",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -16.63%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603080",
      "code": "603080",
      "name": "新疆火炬",
      "price": 36.42,
      "changePercent": 9.997,
      "turnoverRate": 17.65807,
      "amount": 885614607.0,
      "floatMarketCapYi": 51.53,
      "totalMarketCapYi": 51.53,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-08-08",
          "runEnd": "2025-08-12",
          "runLength": 3,
          "breakDate": "2025-08-13",
          "evidence": [
            "断板日高开 8.20% 后盘中回落 -13.11%",
            "断板当日下跌 -5.99%",
            "断板后两日累计下跌 -14.49%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-07",
          "runEnd": "2026-12-08",
          "runLength": 2,
          "breakDate": "2026-12-09",
          "evidence": [
            "断板日高开 6.45% 后盘中回落 -7.08%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh605118",
      "code": "605118",
      "name": "力鼎光电",
      "price": 29.29,
      "changePercent": 9.989,
      "turnoverRate": 6.0157,
      "amount": 711615008.0,
      "floatMarketCapYi": 119.76,
      "totalMarketCapYi": 120.45,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-08",
          "runEnd": "2025-01-09",
          "runLength": 2,
          "breakDate": "2025-01-10",
          "evidence": [
            "断板当日下跌 -10.48%",
            "断板后两日累计下跌 -19.92%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000525",
      "code": "000525",
      "name": "红太阳",
      "price": 6.06,
      "changePercent": 9.982,
      "turnoverRate": 22.25291,
      "amount": 1387059633.0,
      "floatMarketCapYi": 67.37,
      "totalMarketCapYi": 78.96,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-30",
          "runEnd": "2026-11-02",
          "runLength": 2,
          "breakDate": "2026-11-03",
          "evidence": [
            "断板日高开 7.29% 后盘中回落 -5.28%",
            "断板后两日累计下跌 -8.50%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-01",
          "runEnd": "2026-12-03",
          "runLength": 3,
          "breakDate": "2026-12-04",
          "evidence": [
            "断板当日下跌 -8.07%",
            "断板后两日累计下跌 -9.65%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600340",
      "code": "600340",
      "name": "*ST华幸",
      "price": 1.3,
      "changePercent": 5.691,
      "turnoverRate": 1.80847,
      "amount": 90327424.0,
      "floatMarketCapYi": 50.61,
      "totalMarketCapYi": 50.61,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-16",
          "runEnd": "2025-05-19",
          "runLength": 2,
          "breakDate": "2025-05-20",
          "evidence": [
            "断板后两日累计下跌 -14.47%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-28",
          "runEnd": "2026-09-29",
          "runLength": 2,
          "breakDate": "2026-09-30",
          "evidence": [
            "断板当日下跌 -5.11%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-20",
          "runEnd": "2026-11-23",
          "runLength": 2,
          "breakDate": "2026-11-24",
          "evidence": [
            "断板日高开 8.51% 后盘中回落 -7.84%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz301268",
      "code": "301268",
      "name": "铭利达",
      "price": 11.04,
      "changePercent": 20.0,
      "turnoverRate": 2.85733,
      "amount": 110976395.0,
      "floatMarketCapYi": 40.02,
      "totalMarketCapYi": 44.25,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603069",
      "code": "603069",
      "name": "海汽集团",
      "price": 13.37,
      "changePercent": 10.041,
      "turnoverRate": 10.50772,
      "amount": 419619106.0,
      "floatMarketCapYi": 42.25,
      "totalMarketCapYi": 42.25,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002101",
      "code": "002101",
      "name": "广东鸿图",
      "price": 8.01,
      "changePercent": 10.027,
      "turnoverRate": 1.13758,
      "amount": 59412461.0,
      "floatMarketCapYi": 53.04,
      "totalMarketCapYi": 53.09,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000908",
      "code": "000908",
      "name": "石药景峰",
      "price": 4.94,
      "changePercent": 10.022,
      "turnoverRate": 1.53053,
      "amount": 65576768.0,
      "floatMarketCapYi": 43.46,
      "totalMarketCapYi": 86.92,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000795",
      "code": "000795",
      "name": "英洛华",
      "price": 9.17,
      "changePercent": 9.952,
      "turnoverRate": 7.67341,
      "amount": 774296599.0,
      "floatMarketCapYi": 102.36,
      "totalMarketCapYi": 102.36,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002662",
      "code": "002662",
      "name": "峰璟股份",
      "price": 2.77,
      "changePercent": 9.921,
      "turnoverRate": 2.07847,
      "amount": 85130914.0,
      "floatMarketCapYi": 41.55,
      "totalMarketCapYi": 41.55,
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
      "symbol": "sz002642",
      "code": "002642",
      "name": "荣联科技",
      "price": 12.93,
      "changePercent": 10.043,
      "turnoverRate": 45.1335,
      "amount": 3652118130.0,
      "floatMarketCapYi": 85.54,
      "totalMarketCapYi": 85.54,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-20",
          "runEnd": "2026-11-23",
          "runLength": 2,
          "breakDate": "2026-11-24",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -11.72%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh605179",
      "code": "605179",
      "name": "一鸣食品",
      "price": 27.0,
      "changePercent": 9.98,
      "turnoverRate": 10.25116,
      "amount": 1045514945.0,
      "floatMarketCapYi": 108.27,
      "totalMarketCapYi": 108.27,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-10",
          "runEnd": "2026-08-13",
          "runLength": 4,
          "breakDate": "2026-08-14",
          "evidence": [
            "断板日高开 2.69% 后盘中回落 -7.06%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-17",
          "runEnd": "2026-08-18",
          "runLength": 2,
          "breakDate": "2026-08-19",
          "evidence": [
            "断板当日下跌 -10.01%",
            "断板后两日累计下跌 -9.23%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-10",
          "runEnd": "2026-12-14",
          "runLength": 3,
          "breakDate": "2026-12-15",
          "evidence": [
            "断板当日下跌 -10.01%",
            "断板后两日累计下跌 -15.99%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz003026",
      "code": "003026",
      "name": "中晶科技",
      "price": 29.02,
      "changePercent": 10.008,
      "turnoverRate": 24.36438,
      "amount": 1004323169.0,
      "floatMarketCapYi": 41.84,
      "totalMarketCapYi": 55.02,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-06-09",
          "runEnd": "2026-06-10",
          "runLength": 2,
          "breakDate": "2026-06-11",
          "evidence": [
            "断板后两日累计下跌 -8.16%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-15",
          "runEnd": "2026-09-17",
          "runLength": 3,
          "breakDate": "2026-09-18",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -8.60%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002338",
      "code": "002338",
      "name": "奥普光电",
      "price": 44.71,
      "changePercent": 9.988,
      "turnoverRate": 8.36346,
      "amount": 853973063.0,
      "floatMarketCapYi": 107.3,
      "totalMarketCapYi": 107.3,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-07",
          "runEnd": "2025-05-09",
          "runLength": 3,
          "breakDate": "2025-05-12",
          "evidence": [
            "断板后两日累计下跌 -12.03%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-08",
          "runEnd": "2026-12-09",
          "runLength": 2,
          "breakDate": "2026-12-10",
          "evidence": [
            "断板当日下跌 -5.04%",
            "断板后两日累计下跌 -10.26%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz002366",
      "code": "002366",
      "name": "融发核电",
      "price": 5.47,
      "changePercent": 10.06,
      "turnoverRate": 5.75931,
      "amount": 573054593.0,
      "floatMarketCapYi": 101.22,
      "totalMarketCapYi": 113.83,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-23",
          "runEnd": "2025-05-29",
          "runLength": 5,
          "breakDate": "2025-05-30",
          "evidence": [
            "断板当日下跌 -9.95%",
            "断板后两日累计下跌 -18.81%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002406",
      "code": "002406",
      "name": "远东传动",
      "price": 7.11,
      "changePercent": 10.062,
      "turnoverRate": 14.61062,
      "amount": 564787048.0,
      "floatMarketCapYi": 39.97,
      "totalMarketCapYi": 51.92,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-19",
          "runEnd": "2025-03-21",
          "runLength": 3,
          "breakDate": "2025-03-24",
          "evidence": [
            "断板当日下跌 -10.45%",
            "断板后两日累计下跌 -19.85%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603696",
      "code": "603696",
      "name": "安记食品",
      "price": 13.76,
      "changePercent": 9.992,
      "turnoverRate": 15.32379,
      "amount": 479611118.0,
      "floatMarketCapYi": 32.36,
      "totalMarketCapYi": 32.36,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-02",
          "runEnd": "2025-12-09",
          "runLength": 6,
          "breakDate": "2025-12-10",
          "evidence": [
            "断板日高开 9.11% 后盘中回落 -10.50%",
            "断板后两日累计下跌 -12.13%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-12-22",
          "runEnd": "2025-12-24",
          "runLength": 3,
          "breakDate": "2025-12-25",
          "evidence": [
            "断板日高开 8.06% 后盘中回落 -8.77%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-20",
          "runEnd": "2026-10-21",
          "runLength": 2,
          "breakDate": "2026-10-22",
          "evidence": [
            "断板当日下跌 -6.82%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603196",
      "code": "603196",
      "name": "璞源材料",
      "price": 16.39,
      "changePercent": 10.0,
      "turnoverRate": 4.74931,
      "amount": 175517617.0,
      "floatMarketCapYi": 38.84,
      "totalMarketCapYi": 68.62,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-05",
          "runEnd": "2024-11-07",
          "runLength": 3,
          "breakDate": "2024-11-08",
          "evidence": [
            "断板日高开 10.03% 后盘中回落 -11.06%",
            "断板后两日累计下跌 -11.90%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz002024",
      "code": "002024",
      "name": "ST易购",
      "price": 0.98,
      "changePercent": 6.522,
      "turnoverRate": 1.63722,
      "amount": 145521005.0,
      "floatMarketCapYi": 90.08,
      "totalMarketCapYi": 90.79,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-07",
          "runEnd": "2024-11-12",
          "runLength": 4,
          "breakDate": "2024-11-13",
          "evidence": [
            "断板日高开 3.10% 后盘中回落 -7.73%",
            "断板后两日累计下跌 -9.73%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh603178",
      "code": "603178",
      "name": "圣龙股份",
      "price": 16.62,
      "changePercent": 9.993,
      "turnoverRate": 3.6362,
      "amount": 141571699.0,
      "floatMarketCapYi": 39.29,
      "totalMarketCapYi": 39.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-04-22",
          "runEnd": "2025-04-23",
          "runLength": 2,
          "breakDate": "2025-04-24",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -12.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-04-17",
          "runEnd": "2026-04-21",
          "runLength": 3,
          "breakDate": "2026-04-22",
          "evidence": [
            "断板日高开 6.26% 后盘中回落 -5.54%",
            "断板后两日累计下跌 -9.49%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603719",
      "code": "603719",
      "name": "良品铺子",
      "price": 10.13,
      "changePercent": 9.989,
      "turnoverRate": 2.91241,
      "amount": 114118438.0,
      "floatMarketCapYi": 40.32,
      "totalMarketCapYi": 40.32,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-10",
          "runEnd": "2024-12-12",
          "runLength": 3,
          "breakDate": "2024-12-13",
          "evidence": [
            "断板当日下跌 -8.43%",
            "断板后两日累计下跌 -11.25%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600370",
      "code": "600370",
      "name": "*ST三房",
      "price": 1.8,
      "changePercent": 6.509,
      "turnoverRate": 1.50207,
      "amount": 106400366.0,
      "floatMarketCapYi": 72.41,
      "totalMarketCapYi": 72.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-05",
          "runEnd": "2026-01-06",
          "runLength": 2,
          "breakDate": "2026-01-07",
          "evidence": [
            "断板当日下跌 -6.20%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-03-12",
          "runEnd": "2026-03-18",
          "runLength": 5,
          "breakDate": "2026-03-19",
          "evidence": [
            "断板当日下跌 -9.37%",
            "断板后两日累计下跌 -18.46%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-06-29",
          "runEnd": "2026-06-30",
          "runLength": 2,
          "breakDate": "2026-07-01",
          "evidence": [
            "断板日高开 4.82% 后盘中回落 -6.32%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh600530",
      "code": "600530",
      "name": "ST交昂",
      "price": 4.73,
      "changePercent": 10.0,
      "turnoverRate": 1.73894,
      "amount": 62518268.0,
      "floatMarketCapYi": 36.65,
      "totalMarketCapYi": 36.65,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-09",
          "runEnd": "2025-05-15",
          "runLength": 5,
          "breakDate": "2025-05-16",
          "evidence": [
            "断板日高开 6.68% 后盘中回落 -10.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-09",
          "runEnd": "2025-07-10",
          "runLength": 2,
          "breakDate": "2025-07-11",
          "evidence": [
            "断板后两日累计下跌 -11.75%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-18",
          "runEnd": "2026-11-19",
          "runLength": 2,
          "breakDate": "2026-11-20",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -13.85%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    }
  ],
  "exceptions": [
    {
      "symbol": "sh603080",
      "code": "603080",
      "name": "新疆火炬",
      "price": 36.42,
      "changePercent": 9.997,
      "turnoverRate": 17.65807,
      "amount": 885614607.0,
      "floatMarketCapYi": 51.53,
      "totalMarketCapYi": 51.53,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-08-08",
          "runEnd": "2025-08-12",
          "runLength": 3,
          "breakDate": "2025-08-13",
          "evidence": [
            "断板日高开 8.20% 后盘中回落 -13.11%",
            "断板当日下跌 -5.99%",
            "断板后两日累计下跌 -14.49%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-07",
          "runEnd": "2026-12-08",
          "runLength": 2,
          "breakDate": "2026-12-09",
          "evidence": [
            "断板日高开 6.45% 后盘中回落 -7.08%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603712",
      "code": "603712",
      "name": "七一二",
      "price": 13.82,
      "changePercent": 10.032,
      "turnoverRate": 9.88179,
      "amount": 1034447140.0,
      "floatMarketCapYi": 106.69,
      "totalMarketCapYi": 106.69,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603777",
      "code": "603777",
      "name": "来伊份",
      "price": 14.51,
      "changePercent": 10.008,
      "turnoverRate": 7.88576,
      "amount": 372243788.0,
      "floatMarketCapYi": 48.52,
      "totalMarketCapYi": 48.52,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-20",
          "runEnd": "2024-12-25",
          "runLength": 4,
          "breakDate": "2024-12-26",
          "evidence": [
            "断板后两日累计下跌 -9.70%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-31",
          "runEnd": "2025-01-02",
          "runLength": 2,
          "breakDate": "2025-01-03",
          "evidence": [
            "断板日高开 2.59% 后盘中回落 -12.30%",
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -19.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-09",
          "runEnd": "2025-01-16",
          "runLength": 6,
          "breakDate": "2025-01-17",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -16.63%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh605118",
      "code": "605118",
      "name": "力鼎光电",
      "price": 29.29,
      "changePercent": 9.989,
      "turnoverRate": 6.0157,
      "amount": 711615008.0,
      "floatMarketCapYi": 119.76,
      "totalMarketCapYi": 120.45,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-08",
          "runEnd": "2025-01-09",
          "runLength": 2,
          "breakDate": "2025-01-10",
          "evidence": [
            "断板当日下跌 -10.48%",
            "断板后两日累计下跌 -19.92%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000525",
      "code": "000525",
      "name": "红太阳",
      "price": 6.06,
      "changePercent": 9.982,
      "turnoverRate": 22.25291,
      "amount": 1387059633.0,
      "floatMarketCapYi": 67.37,
      "totalMarketCapYi": 78.96,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-30",
          "runEnd": "2026-11-02",
          "runLength": 2,
          "breakDate": "2026-11-03",
          "evidence": [
            "断板日高开 7.29% 后盘中回落 -5.28%",
            "断板后两日累计下跌 -8.50%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-01",
          "runEnd": "2026-12-03",
          "runLength": 3,
          "breakDate": "2026-12-04",
          "evidence": [
            "断板当日下跌 -8.07%",
            "断板后两日累计下跌 -9.65%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 6.14,
      "changePercent": 10.036,
      "turnoverRate": 0.9594,
      "amount": 37262450.0,
      "floatMarketCapYi": 38.84,
      "totalMarketCapYi": 39.19,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-21",
          "runEnd": "2024-11-25",
          "runLength": 3,
          "breakDate": "2024-11-26",
          "evidence": [
            "断板当日下跌 -10.29%",
            "断板后两日累计下跌 -19.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-03",
          "runEnd": "2025-01-10",
          "runLength": 6,
          "breakDate": "2025-01-13",
          "evidence": [
            "断板当日下跌 -10.13%",
            "断板后两日累计下跌 -13.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-02-24",
          "runEnd": "2025-02-26",
          "runLength": 3,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板当日下跌 -10.25%",
            "断板后两日累计下跌 -8.73%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000736",
      "code": "000736",
      "name": "中交发展",
      "price": 4.38,
      "changePercent": 10.05,
      "turnoverRate": 4.6204,
      "amount": 151117952.0,
      "floatMarketCapYi": 32.72,
      "totalMarketCapYi": 32.72,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000796",
      "code": "000796",
      "name": "凯撒旅业",
      "price": 4.09,
      "changePercent": 9.946,
      "turnoverRate": 9.02263,
      "amount": 488654474.0,
      "floatMarketCapYi": 54.43,
      "totalMarketCapYi": 65.59,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002482",
      "code": "002482",
      "name": "广田集团",
      "price": 1.07,
      "changePercent": 10.309,
      "turnoverRate": 1.80545,
      "amount": 72313598.0,
      "floatMarketCapYi": 40.05,
      "totalMarketCapYi": 40.14,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-28",
          "runEnd": "2024-12-04",
          "runLength": 5,
          "breakDate": "2024-12-05",
          "evidence": [
            "断板当日下跌 -5.61%",
            "断板后两日累计下跌 -11.88%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600340",
      "code": "600340",
      "name": "*ST华幸",
      "price": 1.3,
      "changePercent": 5.691,
      "turnoverRate": 1.80847,
      "amount": 90327424.0,
      "floatMarketCapYi": 50.61,
      "totalMarketCapYi": 50.61,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-16",
          "runEnd": "2025-05-19",
          "runLength": 2,
          "breakDate": "2025-05-20",
          "evidence": [
            "断板后两日累计下跌 -14.47%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-28",
          "runEnd": "2026-09-29",
          "runLength": 2,
          "breakDate": "2026-09-30",
          "evidence": [
            "断板当日下跌 -5.11%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-20",
          "runEnd": "2026-11-23",
          "runLength": 2,
          "breakDate": "2026-11-24",
          "evidence": [
            "断板日高开 8.51% 后盘中回落 -7.84%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz002501",
      "code": "002501",
      "name": "*ST利源",
      "price": 0.96,
      "changePercent": 10.345,
      "turnoverRate": 4.00026,
      "amount": 133733577.0,
      "floatMarketCapYi": 34.03,
      "totalMarketCapYi": 34.08,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-05",
          "runEnd": "2024-11-11",
          "runLength": 5,
          "breakDate": "2024-11-12",
          "evidence": [
            "断板日高开 8.74% 后盘中回落 -16.96%",
            "断板当日下跌 -9.71%",
            "断板后两日累计下跌 -15.05%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-02-21",
          "runEnd": "2025-02-26",
          "runLength": 4,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板日高开 3.26% 后盘中回落 -12.98%",
            "断板当日下跌 -10.14%",
            "断板后两日累计下跌 -19.20%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-05-11",
          "runEnd": "2026-05-14",
          "runLength": 4,
          "breakDate": "2026-05-15",
          "evidence": [
            "断板当日下跌 -5.19%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    }
  ],
  "failures": []
};
