window.SCREEN_DATA = {
  "date": "2026-12-25",
  "capturedAt": "2026-12-26T00:51:19+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5584,
  "limitUpCount": 35,
  "capPassCount": 21,
  "hardExcludedCount": 12,
  "candidateCount": 9,
  "exceptionCount": 6,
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
      "symbol": "sz002101",
      "code": "002101",
      "name": "广东鸿图",
      "price": 10.66,
      "changePercent": 10.01,
      "turnoverRate": 2.2064,
      "amount": 155753814.0,
      "floatMarketCapYi": 70.59,
      "totalMarketCapYi": 70.66,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603221",
      "code": "603221",
      "name": "爱丽家居",
      "price": 18.77,
      "changePercent": 10.023,
      "turnoverRate": 11.55287,
      "amount": 507796008.0,
      "floatMarketCapYi": 45.47,
      "totalMarketCapYi": 45.47,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-04-03",
          "runEnd": "2025-04-09",
          "runLength": 4,
          "breakDate": "2025-04-10",
          "evidence": [
            "断板当日下跌 -9.39%",
            "断板后两日累计下跌 -18.63%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-13",
          "runEnd": "2025-08-18",
          "runLength": 4,
          "breakDate": "2025-08-19",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-10",
          "runEnd": "2026-08-18",
          "runLength": 2,
          "breakDate": "2026-08-19",
          "evidence": [
            "断板当日下跌 -10.00%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002104",
      "code": "002104",
      "name": "恒宝股份",
      "price": 13.43,
      "changePercent": 9.992,
      "turnoverRate": 25.6562,
      "amount": 2072679245.0,
      "floatMarketCapYi": 81.6,
      "totalMarketCapYi": 95.13,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002212",
      "code": "002212",
      "name": "天融信",
      "price": 8.47,
      "changePercent": 10.0,
      "turnoverRate": 9.48402,
      "amount": 936637880.0,
      "floatMarketCapYi": 98.83,
      "totalMarketCapYi": 99.9,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sh600579",
      "code": "600579",
      "name": "中化装备",
      "price": 7.29,
      "changePercent": 9.955,
      "turnoverRate": 7.40796,
      "amount": 250995289.0,
      "floatMarketCapYi": 35.88,
      "totalMarketCapYi": 50.2,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-31",
          "runEnd": "2025-01-02",
          "runLength": 2,
          "breakDate": "2025-01-03",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-21",
          "runEnd": "2025-01-22",
          "runLength": 2,
          "breakDate": "2025-01-23",
          "evidence": [
            "断板后两日累计下跌 -9.03%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-29",
          "runEnd": "2025-07-31",
          "runLength": 3,
          "breakDate": "2025-08-01",
          "evidence": [
            "断板当日下跌 -9.97%",
            "断板后两日累计下跌 -18.24%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600293",
      "code": "600293",
      "name": "三峡新材",
      "price": 3.33,
      "changePercent": 9.901,
      "turnoverRate": 8.79024,
      "amount": 335216665.0,
      "floatMarketCapYi": 38.63,
      "totalMarketCapYi": 38.63,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-10-21",
          "runEnd": "2025-10-22",
          "runLength": 2,
          "breakDate": "2025-10-23",
          "evidence": [
            "断板当日下跌 -6.95%",
            "断板后两日累计下跌 -11.50%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-20",
          "runEnd": "2026-10-22",
          "runLength": 3,
          "breakDate": "2026-10-23",
          "evidence": [
            "断板日高开 9.94% 后盘中回落 -14.61%",
            "断板当日下跌 -6.12%",
            "断板后两日累计下跌 -15.49%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002439",
      "code": "002439",
      "name": "启明星辰",
      "price": 17.41,
      "changePercent": 9.981,
      "turnoverRate": 18.4829,
      "amount": 2304310252.0,
      "floatMarketCapYi": 126.84,
      "totalMarketCapYi": 210.9,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002474",
      "code": "002474",
      "name": "榕基软件",
      "price": 6.31,
      "changePercent": 9.93,
      "turnoverRate": 19.57825,
      "amount": 648866876.0,
      "floatMarketCapYi": 33.9,
      "totalMarketCapYi": 39.26,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh688815",
      "code": "688815",
      "name": "N羲禾",
      "price": 263.5,
      "changePercent": 197.069,
      "turnoverRate": 75.68709,
      "amount": 5501062566.0,
      "floatMarketCapYi": 67.38,
      "totalMarketCapYi": 343.05,
      "lookbackDays": 1,
      "boardHeight": 0,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    }
  ],
  "hardExcluded": [
    {
      "symbol": "sh603232",
      "code": "603232",
      "name": "格尔软件",
      "price": 24.62,
      "changePercent": 10.009,
      "turnoverRate": 30.73606,
      "amount": 1658561340.0,
      "floatMarketCapYi": 56.95,
      "totalMarketCapYi": 57.25,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-11-17",
          "runEnd": "2025-11-18",
          "runLength": 2,
          "breakDate": "2025-11-19",
          "evidence": [
            "断板日高开 4.33% 后盘中回落 -7.14%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600120",
      "code": "600120",
      "name": "浙江东方",
      "price": 4.77,
      "changePercent": 9.908,
      "turnoverRate": 6.40238,
      "amount": 1018826891.0,
      "floatMarketCapYi": 162.91,
      "totalMarketCapYi": 162.91,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-27",
          "runEnd": "2025-02-12",
          "runLength": 7,
          "breakDate": "2025-02-13",
          "evidence": [
            "断板日高开 10.15% 后盘中回落 -12.70%",
            "断板后两日累计下跌 -13.65%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002645",
      "code": "002645",
      "name": "华宏科技",
      "price": 13.54,
      "changePercent": 9.992,
      "turnoverRate": 9.31988,
      "amount": 836751331.0,
      "floatMarketCapYi": 92.1,
      "totalMarketCapYi": 101.97,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-07-11",
          "runEnd": "2025-07-16",
          "runLength": 4,
          "breakDate": "2025-07-17",
          "evidence": [
            "断板当日下跌 -6.44%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-07-18",
          "runEnd": "2025-07-21",
          "runLength": 2,
          "breakDate": "2025-07-22",
          "evidence": [
            "断板当日下跌 -6.77%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-08-15",
          "runEnd": "2025-08-19",
          "runLength": 3,
          "breakDate": "2025-08-20",
          "evidence": [
            "断板当日下跌 -7.63%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603906",
      "code": "603906",
      "name": "龙蟠科技",
      "price": 14.91,
      "changePercent": 10.037,
      "turnoverRate": 8.21396,
      "amount": 781408863.0,
      "floatMarketCapYi": 97.83,
      "totalMarketCapYi": 117.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-06-03",
          "runEnd": "2025-06-04",
          "runLength": 2,
          "breakDate": "2025-06-05",
          "evidence": [
            "断板当日下跌 -5.03%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002889",
      "code": "002889",
      "name": "东方嘉盛",
      "price": 18.33,
      "changePercent": 10.024,
      "turnoverRate": 16.53346,
      "amount": 756785918.0,
      "floatMarketCapYi": 46.06,
      "totalMarketCapYi": 69.23,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-08",
          "runEnd": "2024-11-11",
          "runLength": 2,
          "breakDate": "2024-11-12",
          "evidence": [
            "断板当日下跌 -7.81%",
            "断板后两日累计下跌 -11.23%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-15",
          "runEnd": "2026-10-19",
          "runLength": 3,
          "breakDate": "2026-10-20",
          "evidence": [
            "断板当日下跌 -6.67%",
            "断板后两日累计下跌 -12.13%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-06",
          "runEnd": "2026-11-09",
          "runLength": 2,
          "breakDate": "2026-11-10",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -6.54%"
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
      "price": 7.26,
      "changePercent": 10.0,
      "turnoverRate": 15.78076,
      "amount": 611299799.0,
      "floatMarketCapYi": 40.19,
      "totalMarketCapYi": 42.08,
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
      "symbol": "sh600152",
      "code": "600152",
      "name": "维科技术",
      "price": 7.07,
      "changePercent": 9.953,
      "turnoverRate": 15.44668,
      "amount": 549319364.0,
      "floatMarketCapYi": 37.41,
      "totalMarketCapYi": 37.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-04-24",
          "runEnd": "2026-04-28",
          "runLength": 3,
          "breakDate": "2026-04-29",
          "evidence": [
            "断板当日下跌 -7.58%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002882",
      "code": "002882",
      "name": "金龙羽",
      "price": 21.02,
      "changePercent": 9.995,
      "turnoverRate": 6.76187,
      "amount": 340127559.0,
      "floatMarketCapYi": 51.92,
      "totalMarketCapYi": 91.0,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-20",
          "runEnd": "2025-05-21",
          "runLength": 2,
          "breakDate": "2025-05-22",
          "evidence": [
            "断板日高开 10.19% 后盘中回落 -7.92%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600868",
      "code": "600868",
      "name": "梅雁吉祥",
      "price": 2.63,
      "changePercent": 10.042,
      "turnoverRate": 6.65729,
      "amount": 332134948.0,
      "floatMarketCapYi": 49.92,
      "totalMarketCapYi": 49.92,
      "lookbackDays": 520,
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
      "symbol": "sh603138",
      "code": "603138",
      "name": "海量数据",
      "price": 14.33,
      "changePercent": 9.977,
      "turnoverRate": 6.29653,
      "amount": 261936077.0,
      "floatMarketCapYi": 42.05,
      "totalMarketCapYi": 42.07,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-21",
          "runEnd": "2026-10-22",
          "runLength": 2,
          "breakDate": "2026-10-23",
          "evidence": [
            "断板当日下跌 -8.69%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600058",
      "code": "600058",
      "name": "五矿发展",
      "price": 8.36,
      "changePercent": 10.0,
      "turnoverRate": 1.91343,
      "amount": 169581316.0,
      "floatMarketCapYi": 89.61,
      "totalMarketCapYi": 89.61,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-29",
          "runEnd": "2026-01-16",
          "runLength": 3,
          "breakDate": "2026-01-19",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -8.04%"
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
      "price": 1.36,
      "changePercent": 4.615,
      "turnoverRate": 2.45354,
      "amount": 128572311.0,
      "floatMarketCapYi": 52.95,
      "totalMarketCapYi": 52.95,
      "lookbackDays": 520,
      "boardHeight": 1,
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
    }
  ],
  "exceptions": [
    {
      "symbol": "sh600293",
      "code": "600293",
      "name": "三峡新材",
      "price": 3.33,
      "changePercent": 9.901,
      "turnoverRate": 8.79024,
      "amount": 335216665.0,
      "floatMarketCapYi": 38.63,
      "totalMarketCapYi": 38.63,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-10-21",
          "runEnd": "2025-10-22",
          "runLength": 2,
          "breakDate": "2025-10-23",
          "evidence": [
            "断板当日下跌 -6.95%",
            "断板后两日累计下跌 -11.50%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-20",
          "runEnd": "2026-10-22",
          "runLength": 3,
          "breakDate": "2026-10-23",
          "evidence": [
            "断板日高开 9.94% 后盘中回落 -14.61%",
            "断板当日下跌 -6.12%",
            "断板后两日累计下跌 -15.49%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600579",
      "code": "600579",
      "name": "中化装备",
      "price": 7.29,
      "changePercent": 9.955,
      "turnoverRate": 7.40796,
      "amount": 250995289.0,
      "floatMarketCapYi": 35.88,
      "totalMarketCapYi": 50.2,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-31",
          "runEnd": "2025-01-02",
          "runLength": 2,
          "breakDate": "2025-01-03",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-21",
          "runEnd": "2025-01-22",
          "runLength": 2,
          "breakDate": "2025-01-23",
          "evidence": [
            "断板后两日累计下跌 -9.03%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-29",
          "runEnd": "2025-07-31",
          "runLength": 3,
          "breakDate": "2025-08-01",
          "evidence": [
            "断板当日下跌 -9.97%",
            "断板后两日累计下跌 -18.24%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603221",
      "code": "603221",
      "name": "爱丽家居",
      "price": 18.77,
      "changePercent": 10.023,
      "turnoverRate": 11.55287,
      "amount": 507796008.0,
      "floatMarketCapYi": 45.47,
      "totalMarketCapYi": 45.47,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-04-03",
          "runEnd": "2025-04-09",
          "runLength": 4,
          "breakDate": "2025-04-10",
          "evidence": [
            "断板当日下跌 -9.39%",
            "断板后两日累计下跌 -18.63%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-13",
          "runEnd": "2025-08-18",
          "runLength": 4,
          "breakDate": "2025-08-19",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-10",
          "runEnd": "2026-08-18",
          "runLength": 2,
          "breakDate": "2026-08-19",
          "evidence": [
            "断板当日下跌 -10.00%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002101",
      "code": "002101",
      "name": "广东鸿图",
      "price": 10.66,
      "changePercent": 10.01,
      "turnoverRate": 2.2064,
      "amount": 155753814.0,
      "floatMarketCapYi": 70.59,
      "totalMarketCapYi": 70.66,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002104",
      "code": "002104",
      "name": "恒宝股份",
      "price": 13.43,
      "changePercent": 9.992,
      "turnoverRate": 25.6562,
      "amount": 2072679245.0,
      "floatMarketCapYi": 81.6,
      "totalMarketCapYi": 95.13,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002212",
      "code": "002212",
      "name": "天融信",
      "price": 8.47,
      "changePercent": 10.0,
      "turnoverRate": 9.48402,
      "amount": 936637880.0,
      "floatMarketCapYi": 98.83,
      "totalMarketCapYi": 99.9,
      "lookbackDays": 520,
      "boardHeight": 2,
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
    }
  ],
  "failures": []
};
