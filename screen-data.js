window.SCREEN_DATA = {
  "date": "2026-12-24",
  "capturedAt": "2026-12-25T01:44:31+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5583,
  "limitUpCount": 71,
  "capPassCount": 54,
  "hardExcludedCount": 24,
  "candidateCount": 30,
  "exceptionCount": 8,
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
      "price": 9.69,
      "changePercent": 9.989,
      "turnoverRate": 5.82474,
      "amount": 369669036.0,
      "floatMarketCapYi": 64.17,
      "totalMarketCapYi": 64.23,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002005",
      "code": "002005",
      "name": "德豪润达",
      "price": 2.4,
      "changePercent": 10.092,
      "turnoverRate": 5.90301,
      "amount": 244661765.0,
      "floatMarketCapYi": 42.05,
      "totalMarketCapYi": 42.06,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603122",
      "code": "603122",
      "name": "合富中国",
      "price": 12.06,
      "changePercent": 10.036,
      "turnoverRate": 7.78794,
      "amount": 364841685.0,
      "floatMarketCapYi": 48.01,
      "totalMarketCapYi": 48.01,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-05",
          "runEnd": "2025-12-08",
          "runLength": 2,
          "breakDate": "2025-12-09",
          "evidence": [
            "断板当日下跌 -6.85%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002017",
      "code": "002017",
      "name": "东信和平",
      "price": 20.88,
      "changePercent": 10.011,
      "turnoverRate": 18.66055,
      "amount": 2189919846.0,
      "floatMarketCapYi": 121.14,
      "totalMarketCapYi": 121.19,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz002104",
      "code": "002104",
      "name": "恒宝股份",
      "price": 12.21,
      "changePercent": 10.0,
      "turnoverRate": 2.12026,
      "amount": 157303152.0,
      "floatMarketCapYi": 74.19,
      "totalMarketCapYi": 86.49,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603221",
      "code": "603221",
      "name": "爱丽家居",
      "price": 17.06,
      "changePercent": 9.994,
      "turnoverRate": 1.99985,
      "amount": 82656280.0,
      "floatMarketCapYi": 41.33,
      "totalMarketCapYi": 41.33,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz002086",
      "code": "002086",
      "name": "东方海洋",
      "price": 7.61,
      "changePercent": 9.971,
      "turnoverRate": 43.01049,
      "amount": 5043086423.0,
      "floatMarketCapYi": 120.31,
      "totalMarketCapYi": 149.08,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-07",
          "runEnd": "2024-11-08",
          "runLength": 2,
          "breakDate": "2024-11-11",
          "evidence": [
            "断板后两日累计下跌 -10.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-03-13",
          "runEnd": "2025-03-18",
          "runLength": 4,
          "breakDate": "2025-03-19",
          "evidence": [
            "断板当日下跌 -9.22%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-10-29",
          "runEnd": "2026-11-03",
          "runLength": 4,
          "breakDate": "2026-11-04",
          "evidence": [
            "断板日高开 4.68% 后盘中回落 -8.38%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002969",
      "code": "002969",
      "name": "嘉美包装",
      "price": 10.49,
      "changePercent": 9.958,
      "turnoverRate": 1.3796,
      "amount": 158140526.0,
      "floatMarketCapYi": 114.63,
      "totalMarketCapYi": 115.23,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sh688265",
      "code": "688265",
      "name": "南模生物",
      "price": 47.56,
      "changePercent": 20.01,
      "turnoverRate": 6.34396,
      "amount": 221291570.0,
      "floatMarketCapYi": 37.08,
      "totalMarketCapYi": 37.08,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sz301261",
      "code": "301261",
      "name": "恒工精密",
      "price": 88.2,
      "changePercent": 20.0,
      "turnoverRate": 8.38637,
      "amount": 741671872.0,
      "floatMarketCapYi": 92.31,
      "totalMarketCapYi": 93.1,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz301160",
      "code": "301160",
      "name": "翔楼新材",
      "price": 36.42,
      "changePercent": 20.0,
      "turnoverRate": 14.55422,
      "amount": 573336078.0,
      "floatMarketCapYi": 41.11,
      "totalMarketCapYi": 61.49,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz301119",
      "code": "301119",
      "name": "正强股份",
      "price": 32.36,
      "changePercent": 19.985,
      "turnoverRate": 9.85418,
      "amount": 359418663.0,
      "floatMarketCapYi": 38.11,
      "totalMarketCapYi": 47.12,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh601005",
      "code": "601005",
      "name": "重庆钢铁",
      "price": 1.07,
      "changePercent": 10.309,
      "turnoverRate": 7.9829,
      "amount": 643912153.0,
      "floatMarketCapYi": 88.96,
      "totalMarketCapYi": 102.82,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sh603113",
      "code": "603113",
      "name": "金能科技",
      "price": 4.26,
      "changePercent": 10.078,
      "turnoverRate": 2.57349,
      "amount": 91183622.0,
      "floatMarketCapYi": 36.15,
      "totalMarketCapYi": 36.15,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002292",
      "code": "002292",
      "name": "奥飞娱乐",
      "price": 8.53,
      "changePercent": 10.065,
      "turnoverRate": 5.07802,
      "amount": 431623310.0,
      "floatMarketCapYi": 86.83,
      "totalMarketCapYi": 126.13,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603976",
      "code": "603976",
      "name": "正川股份",
      "price": 21.2,
      "changePercent": 10.016,
      "turnoverRate": 3.05352,
      "amount": 108065219.0,
      "floatMarketCapYi": 36.38,
      "totalMarketCapYi": 36.38,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000628",
      "code": "000628",
      "name": "高新发展",
      "price": 45.41,
      "changePercent": 10.005,
      "turnoverRate": 9.15272,
      "amount": 774979582.0,
      "floatMarketCapYi": 87.3,
      "totalMarketCapYi": 159.97,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600114",
      "code": "600114",
      "name": "东睦股份",
      "price": 23.09,
      "changePercent": 10.005,
      "turnoverRate": 3.43587,
      "amount": 482398573.0,
      "floatMarketCapYi": 143.69,
      "totalMarketCapYi": 158.94,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603926",
      "code": "603926",
      "name": "铁流股份",
      "price": 31.12,
      "changePercent": 10.004,
      "turnoverRate": 5.8676,
      "amount": 412338880.0,
      "floatMarketCapYi": 71.84,
      "totalMarketCapYi": 72.51,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002979",
      "code": "002979",
      "name": "雷赛智能",
      "price": 62.47,
      "changePercent": 10.002,
      "turnoverRate": 10.88385,
      "amount": 1509224344.0,
      "floatMarketCapYi": 141.37,
      "totalMarketCapYi": 197.45,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603662",
      "code": "603662",
      "name": "柯力传感",
      "price": 67.98,
      "changePercent": 10.0,
      "turnoverRate": 6.94081,
      "amount": 1285094226.0,
      "floatMarketCapYi": 190.91,
      "totalMarketCapYi": 191.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000837",
      "code": "000837",
      "name": "秦川机床",
      "price": 12.43,
      "changePercent": 10.0,
      "turnoverRate": 4.0388,
      "amount": 497977779.0,
      "floatMarketCapYi": 125.22,
      "totalMarketCapYi": 127.18,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603915",
      "code": "603915",
      "name": "国茂股份",
      "price": 18.81,
      "changePercent": 10.0,
      "turnoverRate": 2.94185,
      "amount": 352087960.0,
      "floatMarketCapYi": 123.51,
      "totalMarketCapYi": 125.63,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sh603755",
      "code": "603755",
      "name": "日辰股份",
      "price": 32.12,
      "changePercent": 10.0,
      "turnoverRate": 7.41465,
      "amount": 230072156.0,
      "floatMarketCapYi": 31.67,
      "totalMarketCapYi": 31.67,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh605288",
      "code": "605288",
      "name": "凯迪股份",
      "price": 66.45,
      "changePercent": 9.998,
      "turnoverRate": 3.16748,
      "amount": 200019747.0,
      "floatMarketCapYi": 65.31,
      "totalMarketCapYi": 65.7,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002126",
      "code": "002126",
      "name": "银轮股份",
      "price": 27.73,
      "changePercent": 9.996,
      "turnoverRate": 4.59829,
      "amount": 1004851661.0,
      "floatMarketCapYi": 222.57,
      "totalMarketCapYi": 237.65,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603337",
      "code": "603337",
      "name": "杰克科技",
      "price": 46.22,
      "changePercent": 9.995,
      "turnoverRate": 2.13616,
      "amount": 456396211.0,
      "floatMarketCapYi": 217.09,
      "totalMarketCapYi": 220.19,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002870",
      "code": "002870",
      "name": "香山股份",
      "price": 37.66,
      "changePercent": 9.988,
      "turnoverRate": 3.253,
      "amount": 155706300.0,
      "floatMarketCapYi": 48.86,
      "totalMarketCapYi": 57.53,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603112",
      "code": "603112",
      "name": "华翔股份",
      "price": 25.77,
      "changePercent": 9.987,
      "turnoverRate": 7.05167,
      "amount": 935393393.0,
      "floatMarketCapYi": 137.77,
      "totalMarketCapYi": 139.15,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603106",
      "code": "603106",
      "name": "恒银科技",
      "price": 7.39,
      "changePercent": 9.97,
      "turnoverRate": 10.7246,
      "amount": 401931267.0,
      "floatMarketCapYi": 38.47,
      "totalMarketCapYi": 38.47,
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
      "symbol": "sz000700",
      "code": "000700",
      "name": "模塑科技",
      "price": 21.45,
      "changePercent": 10.0,
      "turnoverRate": 8.93354,
      "amount": 1692802497.0,
      "floatMarketCapYi": 196.91,
      "totalMarketCapYi": 196.91,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-16",
          "runEnd": "2025-09-17",
          "runLength": 2,
          "breakDate": "2025-09-18",
          "evidence": [
            "断板日高开 4.53% 后盘中回落 -5.30%"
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
      "price": 13.86,
      "changePercent": 10.0,
      "turnoverRate": 22.80945,
      "amount": 1681971861.0,
      "floatMarketCapYi": 78.6,
      "totalMarketCapYi": 106.93,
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
      "symbol": "sz002164",
      "code": "002164",
      "name": "宁波东力",
      "price": 25.53,
      "changePercent": 9.996,
      "turnoverRate": 12.46114,
      "amount": 1492389598.0,
      "floatMarketCapYi": 122.49,
      "totalMarketCapYi": 135.86,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-17",
          "runEnd": "2025-03-20",
          "runLength": 4,
          "breakDate": "2025-03-21",
          "evidence": [
            "断板后两日累计下跌 -8.56%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-08",
          "runEnd": "2025-08-11",
          "runLength": 2,
          "breakDate": "2025-08-12",
          "evidence": [
            "断板当日下跌 -6.34%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-12-08",
          "runEnd": "2026-12-09",
          "runLength": 2,
          "breakDate": "2026-12-10",
          "evidence": [
            "断板日高开 3.55% 后盘中回落 -6.06%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002708",
      "code": "002708",
      "name": "光洋股份",
      "price": 29.52,
      "changePercent": 9.985,
      "turnoverRate": 7.10548,
      "amount": 1049594892.0,
      "floatMarketCapYi": 150.44,
      "totalMarketCapYi": 165.93,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-26",
          "runEnd": "2026-10-29",
          "runLength": 4,
          "breakDate": "2026-10-30",
          "evidence": [
            "断板当日下跌 -8.69%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-09",
          "runEnd": "2026-11-11",
          "runLength": 3,
          "breakDate": "2026-11-12",
          "evidence": [
            "断板日高开 3.42% 后盘中回落 -8.73%",
            "断板当日下跌 -5.60%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-23",
          "runEnd": "2026-11-24",
          "runLength": 2,
          "breakDate": "2026-11-25",
          "evidence": [
            "断板日高开 4.94% 后盘中回落 -5.90%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603626",
      "code": "603626",
      "name": "科森科技",
      "price": 31.34,
      "changePercent": 10.004,
      "turnoverRate": 5.50153,
      "amount": 945617449.0,
      "floatMarketCapYi": 173.9,
      "totalMarketCapYi": 173.9,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-16",
          "runEnd": "2025-09-18",
          "runLength": 3,
          "breakDate": "2025-09-19",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -13.45%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-07",
          "runEnd": "2026-09-08",
          "runLength": 2,
          "breakDate": "2026-09-09",
          "evidence": [
            "断板当日下跌 -7.38%",
            "断板后两日累计下跌 -11.89%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-23",
          "runEnd": "2026-11-24",
          "runLength": 2,
          "breakDate": "2026-11-25",
          "evidence": [
            "断板当日下跌 -5.68%",
            "断板后两日累计下跌 -10.26%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002681",
      "code": "002681",
      "name": "奋达科技",
      "price": 5.41,
      "changePercent": 9.959,
      "turnoverRate": 11.23518,
      "amount": 917487976.0,
      "floatMarketCapYi": 85.05,
      "totalMarketCapYi": 97.09,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-04",
          "runEnd": "2024-12-05",
          "runLength": 2,
          "breakDate": "2024-12-06",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -6.86%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-09",
          "runEnd": "2024-12-11",
          "runLength": 3,
          "breakDate": "2024-12-12",
          "evidence": [
            "断板当日下跌 -10.01%",
            "断板后两日累计下跌 -17.64%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600721",
      "code": "600721",
      "name": "百花医药",
      "price": 9.01,
      "changePercent": 10.012,
      "turnoverRate": 26.90714,
      "amount": 907065737.0,
      "floatMarketCapYi": 34.65,
      "totalMarketCapYi": 34.65,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-07-15",
          "runEnd": "2026-07-16",
          "runLength": 2,
          "breakDate": "2026-07-17",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -12.64%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-21",
          "runEnd": "2026-09-22",
          "runLength": 2,
          "breakDate": "2026-09-23",
          "evidence": [
            "断板当日下跌 -8.15%",
            "断板后两日累计下跌 -10.71%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002172",
      "code": "002172",
      "name": "澳洋健康",
      "price": 5.34,
      "changePercent": 10.103,
      "turnoverRate": 23.17683,
      "amount": 900683934.0,
      "floatMarketCapYi": 40.86,
      "totalMarketCapYi": 40.89,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-12",
          "runEnd": "2026-08-17",
          "runLength": 4,
          "breakDate": "2026-08-18",
          "evidence": [
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -19.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-07",
          "runEnd": "2026-09-08",
          "runLength": 2,
          "breakDate": "2026-09-09",
          "evidence": [
            "断板日高开 8.06% 后盘中回落 -11.27%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600571",
      "code": "600571",
      "name": "信雅达",
      "price": 12.69,
      "changePercent": 9.965,
      "turnoverRate": 15.57333,
      "amount": 845239008.0,
      "floatMarketCapYi": 58.09,
      "totalMarketCapYi": 59.18,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-05",
          "runEnd": "2024-12-06",
          "runLength": 2,
          "breakDate": "2024-12-09",
          "evidence": [
            "断板日高开 4.77% 后盘中回落 -10.22%",
            "断板当日下跌 -5.94%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-04-21",
          "runEnd": "2025-04-22",
          "runLength": 2,
          "breakDate": "2025-04-23",
          "evidence": [
            "断板后两日累计下跌 -8.94%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-04",
          "runEnd": "2025-07-07",
          "runLength": 2,
          "breakDate": "2025-07-08",
          "evidence": [
            "断板日高开 5.02% 后盘中回落 -7.60%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600376",
      "code": "600376",
      "name": "首开股份",
      "price": 3.22,
      "changePercent": 9.898,
      "turnoverRate": 10.71562,
      "amount": 825781106.0,
      "floatMarketCapYi": 83.06,
      "totalMarketCapYi": 83.06,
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
      "symbol": "sz000026",
      "code": "000026",
      "name": "飞亚达",
      "price": 31.0,
      "changePercent": 10.007,
      "turnoverRate": 6.32159,
      "amount": 699370060.0,
      "floatMarketCapYi": 112.98,
      "totalMarketCapYi": 125.79,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-06-26",
          "runEnd": "2025-06-30",
          "runLength": 3,
          "breakDate": "2025-07-01",
          "evidence": [
            "断板日高开 10.06% 后盘中回落 -5.15%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-11",
          "runEnd": "2025-08-12",
          "runLength": 2,
          "breakDate": "2025-08-13",
          "evidence": [
            "断板后两日累计下跌 -8.49%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz003040",
      "code": "003040",
      "name": "楚天龙",
      "price": 13.3,
      "changePercent": 10.008,
      "turnoverRate": 10.65128,
      "amount": 636026151.0,
      "floatMarketCapYi": 60.76,
      "totalMarketCapYi": 61.33,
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
            "断板当日下跌 -6.38%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2024-11-28",
          "runEnd": "2024-12-02",
          "runLength": 3,
          "breakDate": "2024-12-03",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -16.07%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-07-14",
          "runEnd": "2025-07-15",
          "runLength": 2,
          "breakDate": "2025-07-16",
          "evidence": [
            "断板当日下跌 -6.16%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz001339",
      "code": "001339",
      "name": "智微智能",
      "price": 60.83,
      "changePercent": 10.0,
      "turnoverRate": 5.34139,
      "amount": 513056155.0,
      "floatMarketCapYi": 98.48,
      "totalMarketCapYi": 198.93,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-10",
          "runEnd": "2026-11-11",
          "runLength": 2,
          "breakDate": "2026-11-12",
          "evidence": [
            "断板当日下跌 -9.19%",
            "断板后两日累计下跌 -13.05%"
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
      "price": 3.03,
      "changePercent": 10.182,
      "turnoverRate": 13.92233,
      "amount": 479724522.0,
      "floatMarketCapYi": 35.15,
      "totalMarketCapYi": 35.15,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sz002212",
      "code": "002212",
      "name": "天融信",
      "price": 7.7,
      "changePercent": 10.0,
      "turnoverRate": 4.37973,
      "amount": 393507692.0,
      "floatMarketCapYi": 89.85,
      "totalMarketCapYi": 90.82,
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
      "symbol": "sh603135",
      "code": "603135",
      "name": "中重科技",
      "price": 10.38,
      "changePercent": 9.958,
      "turnoverRate": 5.89405,
      "amount": 373398935.0,
      "floatMarketCapYi": 65.35,
      "totalMarketCapYi": 65.98,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-11",
          "runEnd": "2026-11-12",
          "runLength": 2,
          "breakDate": "2026-11-13",
          "evidence": [
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -14.05%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603580",
      "code": "603580",
      "name": "艾艾精工",
      "price": 45.07,
      "changePercent": 10.007,
      "turnoverRate": 5.27897,
      "amount": 296721251.0,
      "floatMarketCapYi": 58.89,
      "totalMarketCapYi": 58.89,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-07-14",
          "runEnd": "2026-07-17",
          "runLength": 4,
          "breakDate": "2026-07-20",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -18.20%",
            "断板当日下跌 -10.01%",
            "断板后两日累计下跌 -19.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-28",
          "runEnd": "2026-07-29",
          "runLength": 2,
          "breakDate": "2026-07-30",
          "evidence": [
            "断板后两日累计下跌 -8.76%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz003033",
      "code": "003033",
      "name": "征和工业",
      "price": 90.07,
      "changePercent": 10.002,
      "turnoverRate": 4.05022,
      "amount": 285099027.0,
      "floatMarketCapYi": 72.93,
      "totalMarketCapYi": 73.63,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-28",
          "runEnd": "2025-03-04",
          "runLength": 3,
          "breakDate": "2025-03-05",
          "evidence": [
            "断板日高开 4.80% 后盘中回落 -11.50%",
            "断板当日下跌 -7.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-10-27",
          "runEnd": "2025-10-28",
          "runLength": 2,
          "breakDate": "2025-10-29",
          "evidence": [
            "断板当日下跌 -6.63%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-04",
          "runEnd": "2026-11-05",
          "runLength": 2,
          "breakDate": "2026-11-06",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -8.57%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603270",
      "code": "603270",
      "name": "金帝股份",
      "price": 33.24,
      "changePercent": 9.993,
      "turnoverRate": 7.12244,
      "amount": 240517720.0,
      "floatMarketCapYi": 34.48,
      "totalMarketCapYi": 72.83,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-10",
          "runEnd": "2025-02-11",
          "runLength": 2,
          "breakDate": "2025-02-12",
          "evidence": [
            "断板日高开 4.93% 后盘中回落 -9.18%",
            "断板后两日累计下跌 -11.49%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-02",
          "runEnd": "2026-09-03",
          "runLength": 2,
          "breakDate": "2026-09-04",
          "evidence": [
            "断板日高开 3.96% 后盘中回落 -8.17%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-08",
          "runEnd": "2026-12-09",
          "runLength": 2,
          "breakDate": "2026-12-10",
          "evidence": [
            "断板当日下跌 -6.02%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002232",
      "code": "002232",
      "name": "启明信息",
      "price": 14.7,
      "changePercent": 10.03,
      "turnoverRate": 3.09171,
      "amount": 178668565.0,
      "floatMarketCapYi": 60.06,
      "totalMarketCapYi": 60.06,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-08-26",
          "runEnd": "2025-08-28",
          "runLength": 3,
          "breakDate": "2025-08-29",
          "evidence": [
            "断板当日下跌 -7.98%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-09-14",
          "runEnd": "2026-09-15",
          "runLength": 2,
          "breakDate": "2026-09-16",
          "evidence": [
            "断板当日下跌 -5.12%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600579",
      "code": "600579",
      "name": "中化装备",
      "price": 6.63,
      "changePercent": 9.95,
      "turnoverRate": 4.32962,
      "amount": 138630301.0,
      "floatMarketCapYi": 32.63,
      "totalMarketCapYi": 45.65,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sz002347",
      "code": "002347",
      "name": "泰尔股份",
      "price": 6.28,
      "changePercent": 9.982,
      "turnoverRate": 3.66381,
      "amount": 112159638.0,
      "floatMarketCapYi": 30.98,
      "totalMarketCapYi": 31.7,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-28",
          "runEnd": "2024-12-10",
          "runLength": 9,
          "breakDate": "2024-12-11",
          "evidence": [
            "断板当日下跌 -7.11%",
            "断板后两日累计下跌 -16.38%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-20",
          "runEnd": "2026-10-21",
          "runLength": 2,
          "breakDate": "2026-10-22",
          "evidence": [
            "断板当日下跌 -10.04%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-09",
          "runEnd": "2026-11-10",
          "runLength": 2,
          "breakDate": "2026-11-11",
          "evidence": [
            "断板日高开 7.01% 后盘中回落 -10.68%"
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
      "price": 1.88,
      "changePercent": 6.215,
      "turnoverRate": 1.17503,
      "amount": 85583428.0,
      "floatMarketCapYi": 75.63,
      "totalMarketCapYi": 75.63,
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
      "symbol": "sh603348",
      "code": "603348",
      "name": "文灿股份",
      "price": 15.04,
      "changePercent": 10.022,
      "turnoverRate": 1.21374,
      "amount": 56376592.0,
      "floatMarketCapYi": 47.3,
      "totalMarketCapYi": 47.3,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-16",
          "runEnd": "2026-10-19",
          "runLength": 2,
          "breakDate": "2026-10-20",
          "evidence": [
            "断板当日下跌 -6.00%"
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
      "symbol": "sh603122",
      "code": "603122",
      "name": "合富中国",
      "price": 12.06,
      "changePercent": 10.036,
      "turnoverRate": 7.78794,
      "amount": 364841685.0,
      "floatMarketCapYi": 48.01,
      "totalMarketCapYi": 48.01,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-05",
          "runEnd": "2025-12-08",
          "runLength": 2,
          "breakDate": "2025-12-09",
          "evidence": [
            "断板当日下跌 -6.85%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603221",
      "code": "603221",
      "name": "爱丽家居",
      "price": 17.06,
      "changePercent": 9.994,
      "turnoverRate": 1.99985,
      "amount": 82656280.0,
      "floatMarketCapYi": 41.33,
      "totalMarketCapYi": 41.33,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz002005",
      "code": "002005",
      "name": "德豪润达",
      "price": 2.4,
      "changePercent": 10.092,
      "turnoverRate": 5.90301,
      "amount": 244661765.0,
      "floatMarketCapYi": 42.05,
      "totalMarketCapYi": 42.06,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002017",
      "code": "002017",
      "name": "东信和平",
      "price": 20.88,
      "changePercent": 10.011,
      "turnoverRate": 18.66055,
      "amount": 2189919846.0,
      "floatMarketCapYi": 121.14,
      "totalMarketCapYi": 121.19,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz002086",
      "code": "002086",
      "name": "东方海洋",
      "price": 7.61,
      "changePercent": 9.971,
      "turnoverRate": 43.01049,
      "amount": 5043086423.0,
      "floatMarketCapYi": 120.31,
      "totalMarketCapYi": 149.08,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-07",
          "runEnd": "2024-11-08",
          "runLength": 2,
          "breakDate": "2024-11-11",
          "evidence": [
            "断板后两日累计下跌 -10.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-03-13",
          "runEnd": "2025-03-18",
          "runLength": 4,
          "breakDate": "2025-03-19",
          "evidence": [
            "断板当日下跌 -9.22%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-10-29",
          "runEnd": "2026-11-03",
          "runLength": 4,
          "breakDate": "2026-11-04",
          "evidence": [
            "断板日高开 4.68% 后盘中回落 -8.38%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002101",
      "code": "002101",
      "name": "广东鸿图",
      "price": 9.69,
      "changePercent": 9.989,
      "turnoverRate": 5.82474,
      "amount": 369669036.0,
      "floatMarketCapYi": 64.17,
      "totalMarketCapYi": 64.23,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002104",
      "code": "002104",
      "name": "恒宝股份",
      "price": 12.21,
      "changePercent": 10.0,
      "turnoverRate": 2.12026,
      "amount": 157303152.0,
      "floatMarketCapYi": 74.19,
      "totalMarketCapYi": 86.49,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002969",
      "code": "002969",
      "name": "嘉美包装",
      "price": 10.49,
      "changePercent": 9.958,
      "turnoverRate": 1.3796,
      "amount": 158140526.0,
      "floatMarketCapYi": 114.63,
      "totalMarketCapYi": 115.23,
      "lookbackDays": 520,
      "boardHeight": 2,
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
    }
  ],
  "failures": []
};
