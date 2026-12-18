window.SCREEN_DATA = {
  "date": "2026-12-18",
  "capturedAt": "2026-12-18T23:59:00+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5582,
  "limitUpCount": 69,
  "capPassCount": 43,
  "hardExcludedCount": 21,
  "candidateCount": 18,
  "exceptionCount": 7,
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
      "symbol": "sz002045",
      "code": "002045",
      "name": "国光电器",
      "price": 13.46,
      "changePercent": 9.967,
      "turnoverRate": 12.12022,
      "amount": 916563532.0,
      "floatMarketCapYi": 75.62,
      "totalMarketCapYi": 75.71,
      "lookbackDays": 521,
      "boardHeight": 3,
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
      "symbol": "sz000881",
      "code": "000881",
      "name": "中广核技",
      "price": 6.88,
      "changePercent": 10.08,
      "turnoverRate": 5.57281,
      "amount": 349625490.0,
      "floatMarketCapYi": 62.96,
      "totalMarketCapYi": 65.05,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz001317",
      "code": "001317",
      "name": "三羊马",
      "price": 44.96,
      "changePercent": 10.007,
      "turnoverRate": 13.48633,
      "amount": 502560700.0,
      "floatMarketCapYi": 38.44,
      "totalMarketCapYi": 38.47,
      "lookbackDays": 521,
      "boardHeight": 2,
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
      "symbol": "sz002368",
      "code": "002368",
      "name": "太极股份",
      "price": 14.32,
      "changePercent": 9.985,
      "turnoverRate": 10.94127,
      "amount": 932129375.0,
      "floatMarketCapYi": 89.01,
      "totalMarketCapYi": 89.25,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002583",
      "code": "002583",
      "name": "海能达",
      "price": 10.25,
      "changePercent": 9.979,
      "turnoverRate": 1.7001,
      "amount": 223599917.0,
      "floatMarketCapYi": 131.52,
      "totalMarketCapYi": 187.6,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 5.07,
      "changePercent": 9.978,
      "turnoverRate": 12.6323,
      "amount": 403919404.0,
      "floatMarketCapYi": 32.07,
      "totalMarketCapYi": 32.36,
      "lookbackDays": 521,
      "boardHeight": 2,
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
      "symbol": "sz002724",
      "code": "002724",
      "name": "海洋王",
      "price": 11.59,
      "changePercent": 9.962,
      "turnoverRate": 10.89645,
      "amount": 696734753.0,
      "floatMarketCapYi": 65.73,
      "totalMarketCapYi": 89.42,
      "lookbackDays": 521,
      "boardHeight": 2,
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
      "symbol": "sz300078",
      "code": "300078",
      "name": "思创智联",
      "price": 2.74,
      "changePercent": 20.175,
      "turnoverRate": 11.82719,
      "amount": 354960792.0,
      "floatMarketCapYi": 30.51,
      "totalMarketCapYi": 30.63,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300056",
      "code": "300056",
      "name": "中创环保",
      "price": 9.29,
      "changePercent": 20.026,
      "turnoverRate": 17.97236,
      "amount": 618353929.0,
      "floatMarketCapYi": 35.78,
      "totalMarketCapYi": 35.81,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000796",
      "code": "000796",
      "name": "凯撒旅业",
      "price": 3.38,
      "changePercent": 10.098,
      "turnoverRate": 3.60549,
      "amount": 160320027.0,
      "floatMarketCapYi": 44.98,
      "totalMarketCapYi": 54.21,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002609",
      "code": "002609",
      "name": "捷顺科技",
      "price": 8.2,
      "changePercent": 10.067,
      "turnoverRate": 7.02895,
      "amount": 259028895.0,
      "floatMarketCapYi": 37.69,
      "totalMarketCapYi": 52.76,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002320",
      "code": "002320",
      "name": "海峡股份",
      "price": 5.69,
      "changePercent": 10.058,
      "turnoverRate": 2.29986,
      "amount": 286839606.0,
      "floatMarketCapYi": 127.28,
      "totalMarketCapYi": 127.28,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002258",
      "code": "002258",
      "name": "利尔化学",
      "price": 13.52,
      "changePercent": 10.008,
      "turnoverRate": 6.1097,
      "amount": 653137119.0,
      "floatMarketCapYi": 108.04,
      "totalMarketCapYi": 108.22,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000888",
      "code": "000888",
      "name": "峨眉山Ａ",
      "price": 14.96,
      "changePercent": 10.0,
      "turnoverRate": 10.56784,
      "amount": 800058906.0,
      "floatMarketCapYi": 78.83,
      "totalMarketCapYi": 78.83,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603069",
      "code": "603069",
      "name": "海汽集团",
      "price": 11.78,
      "changePercent": 9.991,
      "turnoverRate": 1.36269,
      "amount": 50248475.0,
      "floatMarketCapYi": 37.22,
      "totalMarketCapYi": 37.22,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002248",
      "code": "002248",
      "name": "华东数控",
      "price": 10.37,
      "changePercent": 9.968,
      "turnoverRate": 17.60894,
      "amount": 551135338.0,
      "floatMarketCapYi": 31.89,
      "totalMarketCapYi": 31.89,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002163",
      "code": "002163",
      "name": "海南发展",
      "price": 6.75,
      "changePercent": 9.935,
      "turnoverRate": 4.38794,
      "amount": 233489897.0,
      "floatMarketCapYi": 54.24,
      "totalMarketCapYi": 57.03,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002005",
      "code": "002005",
      "name": "德豪润达",
      "price": 2.01,
      "changePercent": 9.836,
      "turnoverRate": 3.86724,
      "amount": 132121630.0,
      "floatMarketCapYi": 35.22,
      "totalMarketCapYi": 35.22,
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
      "price": 11.09,
      "changePercent": 10.02,
      "turnoverRate": 39.17113,
      "amount": 2744056328.0,
      "floatMarketCapYi": 73.37,
      "totalMarketCapYi": 73.37,
      "lookbackDays": 521,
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
      "symbol": "sh600396",
      "code": "600396",
      "name": "华电辽能",
      "price": 9.81,
      "changePercent": 9.978,
      "turnoverRate": 15.99641,
      "amount": 2209228813.0,
      "floatMarketCapYi": 144.47,
      "totalMarketCapYi": 144.47,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-05-11",
          "runEnd": "2026-05-13",
          "runLength": 3,
          "breakDate": "2026-05-14",
          "evidence": [
            "断板日高开 6.58% 后盘中回落 -5.72%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-22",
          "runEnd": "2026-07-23",
          "runLength": 2,
          "breakDate": "2026-07-24",
          "evidence": [
            "断板当日下跌 -9.99%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-12-11",
          "runEnd": "2026-12-14",
          "runLength": 2,
          "breakDate": "2026-12-15",
          "evidence": [
            "断板日高开 9.97% 后盘中回落 -9.69%",
            "断板后两日累计下跌 -10.66%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002119",
      "code": "002119",
      "name": "康强电子",
      "price": 21.92,
      "changePercent": 9.985,
      "turnoverRate": 21.70952,
      "amount": 1745201046.0,
      "floatMarketCapYi": 82.26,
      "totalMarketCapYi": 82.26,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-27",
          "runEnd": "2026-01-28",
          "runLength": 2,
          "breakDate": "2026-01-29",
          "evidence": [
            "断板当日下跌 -5.96%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-06-10",
          "runEnd": "2026-06-11",
          "runLength": 2,
          "breakDate": "2026-06-12",
          "evidence": [
            "断板日高开 9.94% 后盘中回落 -6.82%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000721",
      "code": "000721",
      "name": "西安饮食",
      "price": 10.43,
      "changePercent": 10.021,
      "turnoverRate": 30.99631,
      "amount": 1595893006.0,
      "floatMarketCapYi": 53.44,
      "totalMarketCapYi": 59.86,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-12-07",
          "runEnd": "2026-12-14",
          "runLength": 6,
          "breakDate": "2026-12-15",
          "evidence": [
            "断板日高开 5.47% 后盘中回落 -5.94%",
            "断板后两日累计下跌 -10.75%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002017",
      "code": "002017",
      "name": "东信和平",
      "price": 18.46,
      "changePercent": 10.012,
      "turnoverRate": 15.58148,
      "amount": 1563238991.0,
      "floatMarketCapYi": 107.1,
      "totalMarketCapYi": 107.15,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-09",
          "runEnd": "2026-01-12",
          "runLength": 2,
          "breakDate": "2026-01-13",
          "evidence": [
            "断板日高开 4.68% 后盘中回落 -5.41%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-09",
          "runEnd": "2026-12-11",
          "runLength": 3,
          "breakDate": "2026-12-14",
          "evidence": [
            "断板后两日累计下跌 -9.84%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002565",
      "code": "002565",
      "name": "顺灏股份",
      "price": 9.31,
      "changePercent": 10.047,
      "turnoverRate": 14.30884,
      "amount": 1359637446.0,
      "floatMarketCapYi": 98.68,
      "totalMarketCapYi": 98.68,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-04-21",
          "runEnd": "2025-04-22",
          "runLength": 2,
          "breakDate": "2025-04-23",
          "evidence": [
            "断板日高开 4.10% 后盘中回落 -7.61%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002031",
      "code": "002031",
      "name": "巨轮智能",
      "price": 5.57,
      "changePercent": 10.079,
      "turnoverRate": 11.22365,
      "amount": 1347461809.0,
      "floatMarketCapYi": 122.51,
      "totalMarketCapYi": 122.51,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-11",
          "runEnd": "2026-08-12",
          "runLength": 2,
          "breakDate": "2026-08-13",
          "evidence": [
            "断板日高开 3.27% 后盘中回落 -5.43%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600719",
      "code": "600719",
      "name": "大连热电",
      "price": 8.2,
      "changePercent": 10.067,
      "turnoverRate": 32.51281,
      "amount": 996043149.0,
      "floatMarketCapYi": 33.18,
      "totalMarketCapYi": 33.18,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-05-06",
          "runEnd": "2026-05-07",
          "runLength": 2,
          "breakDate": "2026-05-08",
          "evidence": [
            "断板日高开 2.24% 后盘中回落 -5.21%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603690",
      "code": "603690",
      "name": "至纯科技",
      "price": 21.25,
      "changePercent": 9.99,
      "turnoverRate": 12.19442,
      "amount": 944417281.0,
      "floatMarketCapYi": 81.38,
      "totalMarketCapYi": 81.38,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-10-13",
          "runEnd": "2025-10-14",
          "runLength": 2,
          "breakDate": "2025-10-15",
          "evidence": [
            "断板当日下跌 -8.48%",
            "断板后两日累计下跌 -14.49%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-24",
          "runEnd": "2026-07-27",
          "runLength": 2,
          "breakDate": "2026-07-28",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -5.01%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603316",
      "code": "603316",
      "name": "诚邦股份",
      "price": 14.41,
      "changePercent": 10.0,
      "turnoverRate": 21.29938,
      "amount": 760440451.0,
      "floatMarketCapYi": 38.08,
      "totalMarketCapYi": 40.07,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-06-26",
          "runEnd": "2025-07-03",
          "runLength": 6,
          "breakDate": "2025-07-04",
          "evidence": [
            "断板后两日累计下跌 -12.61%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-09-23",
          "runEnd": "2025-09-24",
          "runLength": 2,
          "breakDate": "2025-09-25",
          "evidence": [
            "断板当日下跌 -8.48%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-09-18",
          "runEnd": "2026-09-21",
          "runLength": 2,
          "breakDate": "2026-09-22",
          "evidence": [
            "断板日高开 5.12% 后盘中回落 -5.60%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002617",
      "code": "002617",
      "name": "露笑科技",
      "price": 5.7,
      "changePercent": 10.039,
      "turnoverRate": 5.96217,
      "amount": 631472586.0,
      "floatMarketCapYi": 107.02,
      "totalMarketCapYi": 108.82,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-20",
          "runEnd": "2024-12-23",
          "runLength": 2,
          "breakDate": "2024-12-24",
          "evidence": [
            "断板后两日累计下跌 -14.01%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000572",
      "code": "000572",
      "name": "海马汽车",
      "price": 3.5,
      "changePercent": 10.063,
      "turnoverRate": 10.77295,
      "amount": 604556779.0,
      "floatMarketCapYi": 57.48,
      "totalMarketCapYi": 57.56,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-10-31",
          "runEnd": "2025-11-05",
          "runLength": 4,
          "breakDate": "2025-11-06",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -6.93%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-14",
          "runEnd": "2026-12-15",
          "runLength": 2,
          "breakDate": "2026-12-16",
          "evidence": [
            "断板当日下跌 -5.57%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600658",
      "code": "600658",
      "name": "电子城",
      "price": 4.31,
      "changePercent": 9.949,
      "turnoverRate": 10.71128,
      "amount": 484677080.0,
      "floatMarketCapYi": 48.21,
      "totalMarketCapYi": 48.21,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-08-19",
          "runEnd": "2025-08-20",
          "runLength": 2,
          "breakDate": "2025-08-21",
          "evidence": [
            "断板后两日累计下跌 -10.50%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-10",
          "runEnd": "2026-12-11",
          "runLength": 2,
          "breakDate": "2026-12-14",
          "evidence": [
            "断板当日下跌 -5.25%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000566",
      "code": "000566",
      "name": "海南海药",
      "price": 3.78,
      "changePercent": 9.884,
      "turnoverRate": 9.72408,
      "amount": 471501610.0,
      "floatMarketCapYi": 49.01,
      "totalMarketCapYi": 49.04,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-06-23",
          "runEnd": "2026-06-24",
          "runLength": 2,
          "breakDate": "2026-06-25",
          "evidence": [
            "断板后两日累计下跌 -8.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-15",
          "runEnd": "2026-07-16",
          "runLength": 2,
          "breakDate": "2026-07-17",
          "evidence": [
            "断板当日下跌 -10.05%",
            "断板后两日累计下跌 -15.70%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-27",
          "runEnd": "2026-07-28",
          "runLength": 2,
          "breakDate": "2026-07-29",
          "evidence": [
            "断板当日下跌 -7.20%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600868",
      "code": "600868",
      "name": "梅雁吉祥",
      "price": 2.6,
      "changePercent": 10.169,
      "turnoverRate": 8.53232,
      "amount": 407738561.0,
      "floatMarketCapYi": 49.35,
      "totalMarketCapYi": 49.35,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-05",
          "runEnd": "2024-12-09",
          "runLength": 3,
          "breakDate": "2024-12-10",
          "evidence": [
            "断板日高开 9.31% 后盘中回落 -11.26%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002693",
      "code": "002693",
      "name": "双成药业",
      "price": 8.09,
      "changePercent": 10.068,
      "turnoverRate": 12.23921,
      "amount": 400492356.0,
      "floatMarketCapYi": 33.25,
      "totalMarketCapYi": 33.55,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-19",
          "runEnd": "2024-11-21",
          "runLength": 3,
          "breakDate": "2024-11-22",
          "evidence": [
            "断板当日下跌 -9.67%",
            "断板后两日累计下跌 -18.71%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603360",
      "code": "603360",
      "name": "百傲化学",
      "price": 11.94,
      "changePercent": 10.046,
      "turnoverRate": 3.8914,
      "amount": 318919189.0,
      "floatMarketCapYi": 84.32,
      "totalMarketCapYi": 84.32,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-08",
          "runEnd": "2024-11-11",
          "runLength": 2,
          "breakDate": "2024-11-12",
          "evidence": [
            "断板当日下跌 -6.07%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002255",
      "code": "002255",
      "name": "海陆重工",
      "price": 7.08,
      "changePercent": 9.938,
      "turnoverRate": 6.62334,
      "amount": 296398346.0,
      "floatMarketCapYi": 45.17,
      "totalMarketCapYi": 58.83,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-21",
          "runEnd": "2024-11-22",
          "runLength": 2,
          "breakDate": "2024-11-25",
          "evidence": [
            "断板后两日累计下跌 -14.13%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-03",
          "runEnd": "2025-11-07",
          "runLength": 5,
          "breakDate": "2025-11-10",
          "evidence": [
            "断板日高开 8.96% 后盘中回落 -5.14%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603109",
      "code": "603109",
      "name": "神驰机电",
      "price": 17.92,
      "changePercent": 10.006,
      "turnoverRate": 7.33982,
      "amount": 272965308.0,
      "floatMarketCapYi": 37.43,
      "totalMarketCapYi": 37.43,
      "lookbackDays": 521,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-25",
          "runEnd": "2025-02-26",
          "runLength": 2,
          "breakDate": "2025-02-27",
          "evidence": [
            "断板后两日累计下跌 -13.73%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh605188",
      "code": "605188",
      "name": "国光连锁",
      "price": 11.07,
      "changePercent": 10.04,
      "turnoverRate": 3.7584,
      "amount": 208842929.0,
      "floatMarketCapYi": 56.31,
      "totalMarketCapYi": 56.31,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-16",
          "runEnd": "2025-05-19",
          "runLength": 2,
          "breakDate": "2025-05-20",
          "evidence": [
            "断板后两日累计下跌 -8.14%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-11",
          "runEnd": "2025-08-13",
          "runLength": 3,
          "breakDate": "2025-08-14",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -16.63%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-10-13",
          "runEnd": "2025-10-15",
          "runLength": 3,
          "breakDate": "2025-10-16",
          "evidence": [
            "断板后两日累计下跌 -8.67%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603163",
      "code": "603163",
      "name": "圣晖集成",
      "price": 64.79,
      "changePercent": 10.0,
      "turnoverRate": 2.74354,
      "amount": 174866043.0,
      "floatMarketCapYi": 64.79,
      "totalMarketCapYi": 64.79,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-22",
          "runEnd": "2025-12-25",
          "runLength": 4,
          "breakDate": "2025-12-26",
          "evidence": [
            "断板后两日累计下跌 -13.19%"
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
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 5.07,
      "changePercent": 9.978,
      "turnoverRate": 12.6323,
      "amount": 403919404.0,
      "floatMarketCapYi": 32.07,
      "totalMarketCapYi": 32.36,
      "lookbackDays": 521,
      "boardHeight": 2,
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
      "symbol": "sz000881",
      "code": "000881",
      "name": "中广核技",
      "price": 6.88,
      "changePercent": 10.08,
      "turnoverRate": 5.57281,
      "amount": 349625490.0,
      "floatMarketCapYi": 62.96,
      "totalMarketCapYi": 65.05,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz001317",
      "code": "001317",
      "name": "三羊马",
      "price": 44.96,
      "changePercent": 10.007,
      "turnoverRate": 13.48633,
      "amount": 502560700.0,
      "floatMarketCapYi": 38.44,
      "totalMarketCapYi": 38.47,
      "lookbackDays": 521,
      "boardHeight": 2,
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
      "symbol": "sz002045",
      "code": "002045",
      "name": "国光电器",
      "price": 13.46,
      "changePercent": 9.967,
      "turnoverRate": 12.12022,
      "amount": 916563532.0,
      "floatMarketCapYi": 75.62,
      "totalMarketCapYi": 75.71,
      "lookbackDays": 521,
      "boardHeight": 3,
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
      "symbol": "sz002368",
      "code": "002368",
      "name": "太极股份",
      "price": 14.32,
      "changePercent": 9.985,
      "turnoverRate": 10.94127,
      "amount": 932129375.0,
      "floatMarketCapYi": 89.01,
      "totalMarketCapYi": 89.25,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002583",
      "code": "002583",
      "name": "海能达",
      "price": 10.25,
      "changePercent": 9.979,
      "turnoverRate": 1.7001,
      "amount": 223599917.0,
      "floatMarketCapYi": 131.52,
      "totalMarketCapYi": 187.6,
      "lookbackDays": 521,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002724",
      "code": "002724",
      "name": "海洋王",
      "price": 11.59,
      "changePercent": 9.962,
      "turnoverRate": 10.89645,
      "amount": 696734753.0,
      "floatMarketCapYi": 65.73,
      "totalMarketCapYi": 89.42,
      "lookbackDays": 521,
      "boardHeight": 2,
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
    }
  ],
  "failures": [
    "*ST三房: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh600370,day,,,520,qfq",
    "*ST京化: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh600889,day,,,520,qfq",
    "*ST威领: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sz002667,day,,,520,qfq",
    "新迅达: 请求失败：https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sz300518,day,,,520,qfq"
  ]
};
