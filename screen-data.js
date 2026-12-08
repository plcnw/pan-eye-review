window.SCREEN_DATA = {
  "date": "2026-12-08",
  "capturedAt": "2026-12-09T05:35:53+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5582,
  "limitUpCount": 125,
  "capPassCount": 91,
  "hardExcludedCount": 53,
  "candidateCount": 38,
  "exceptionCount": 12,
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
      "symbol": "sz002268",
      "code": "002268",
      "name": "电科网安",
      "price": 20.46,
      "changePercent": 10.0,
      "turnoverRate": 19.25544,
      "amount": 3127411020.0,
      "floatMarketCapYi": 172.91,
      "totalMarketCapYi": 173.02,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603038",
      "code": "603038",
      "name": "华立股份",
      "price": 15.81,
      "changePercent": 10.021,
      "turnoverRate": 14.30026,
      "amount": 600159933.0,
      "floatMarketCapYi": 42.48,
      "totalMarketCapYi": 42.48,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-22",
          "runEnd": "2024-10-28",
          "runLength": 5,
          "breakDate": "2024-10-29",
          "evidence": [
            "断板日高开 10.03% 后盘中回落 -5.35%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-10-30",
          "runEnd": "2024-10-31",
          "runLength": 2,
          "breakDate": "2024-11-01",
          "evidence": [
            "断板当日下跌 -10.04%",
            "断板后两日累计下跌 -19.07%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-19",
          "runEnd": "2025-08-20",
          "runLength": 2,
          "breakDate": "2025-08-21",
          "evidence": [
            "断板日高开 5.79% 后盘中回落 -10.08%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002855",
      "code": "002855",
      "name": "捷荣技术",
      "price": 14.42,
      "changePercent": 9.992,
      "turnoverRate": 14.52325,
      "amount": 496880167.0,
      "floatMarketCapYi": 35.51,
      "totalMarketCapYi": 35.53,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000521",
      "code": "000521",
      "name": "长虹美菱",
      "price": 6.07,
      "changePercent": 9.964,
      "turnoverRate": 9.15612,
      "amount": 473641739.0,
      "floatMarketCapYi": 53.13,
      "totalMarketCapYi": 62.52,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-16",
          "runEnd": "2026-11-17",
          "runLength": 2,
          "breakDate": "2026-11-18",
          "evidence": [
            "断板日高开 9.92% 后盘中回落 -9.60%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600280",
      "code": "600280",
      "name": "中央商场",
      "price": 3.5,
      "changePercent": 10.063,
      "turnoverRate": 5.25991,
      "amount": 207188200.0,
      "floatMarketCapYi": 39.49,
      "totalMarketCapYi": 39.49,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-06",
          "runEnd": "2024-11-07",
          "runLength": 2,
          "breakDate": "2024-11-08",
          "evidence": [
            "断板日高开 10.02% 后盘中回落 -10.35%",
            "断板后两日累计下跌 -9.11%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-18",
          "runEnd": "2025-11-19",
          "runLength": 2,
          "breakDate": "2025-11-20",
          "evidence": [
            "断板日高开 9.98% 后盘中回落 -17.72%",
            "断板当日下跌 -9.51%",
            "断板后两日累计下跌 -18.56%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-12-09",
          "runEnd": "2025-12-10",
          "runLength": 2,
          "breakDate": "2025-12-11",
          "evidence": [
            "断板后两日累计下跌 -10.96%"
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
      "price": 43.8,
      "changePercent": 9.995,
      "turnoverRate": 5.89114,
      "amount": 479760089.0,
      "floatMarketCapYi": 86.44,
      "totalMarketCapYi": 86.44,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sh603080",
      "code": "603080",
      "name": "新疆火炬",
      "price": 23.88,
      "changePercent": 9.995,
      "turnoverRate": 11.3877,
      "amount": 365457312.0,
      "floatMarketCapYi": 33.79,
      "totalMarketCapYi": 33.79,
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz001306",
      "code": "001306",
      "name": "夏厦精密",
      "price": 63.07,
      "changePercent": 9.993,
      "turnoverRate": 5.87656,
      "amount": 216307498.0,
      "floatMarketCapYi": 39.3,
      "totalMarketCapYi": 39.66,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603273",
      "code": "603273",
      "name": "天元智能",
      "price": 14.53,
      "changePercent": 9.992,
      "turnoverRate": 2.95797,
      "amount": 87994413.0,
      "floatMarketCapYi": 31.14,
      "totalMarketCapYi": 31.3,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh601579",
      "code": "601579",
      "name": "会稽山",
      "price": 24.22,
      "changePercent": 9.991,
      "turnoverRate": 10.62735,
      "amount": 1213793785.0,
      "floatMarketCapYi": 116.13,
      "totalMarketCapYi": 116.13,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-21",
          "runEnd": "2025-05-22",
          "runLength": 2,
          "breakDate": "2025-05-23",
          "evidence": [
            "断板当日下跌 -5.46%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603112",
      "code": "603112",
      "name": "华翔股份",
      "price": 19.18,
      "changePercent": 9.977,
      "turnoverRate": 7.33837,
      "amount": 722893252.0,
      "floatMarketCapYi": 102.54,
      "totalMarketCapYi": 103.56,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000721",
      "code": "000721",
      "name": "西安饮食",
      "price": 6.86,
      "changePercent": 9.936,
      "turnoverRate": 1.69819,
      "amount": 59687687.0,
      "floatMarketCapYi": 35.15,
      "totalMarketCapYi": 39.37,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300809",
      "code": "300809",
      "name": "华辰装备",
      "price": 21.35,
      "changePercent": 20.011,
      "turnoverRate": 10.26888,
      "amount": 308762638.0,
      "floatMarketCapYi": 32.15,
      "totalMarketCapYi": 54.13,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh688787",
      "code": "688787",
      "name": "海天瑞声",
      "price": 111.52,
      "changePercent": 20.004,
      "turnoverRate": 10.57177,
      "amount": 653539942.0,
      "floatMarketCapYi": 67.27,
      "totalMarketCapYi": 67.27,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sh688449",
      "code": "688449",
      "name": "联芸科技",
      "price": 42.0,
      "changePercent": 20.0,
      "turnoverRate": 6.69031,
      "amount": 770834274.0,
      "floatMarketCapYi": 124.83,
      "totalMarketCapYi": 193.2,
      "lookbackDays": 491,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sz300695",
      "code": "300695",
      "name": "兆丰股份",
      "price": 68.46,
      "changePercent": 20.0,
      "turnoverRate": 6.19318,
      "amount": 410244056.0,
      "floatMarketCapYi": 70.01,
      "totalMarketCapYi": 70.01,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300696",
      "code": "300696",
      "name": "爱乐达",
      "price": 15.72,
      "changePercent": 20.0,
      "turnoverRate": 6.21499,
      "amount": 255973036.0,
      "floatMarketCapYi": 43.06,
      "totalMarketCapYi": 46.26,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh688669",
      "code": "688669",
      "name": "聚石化学",
      "price": 35.18,
      "changePercent": 19.986,
      "turnoverRate": 6.74419,
      "amount": 264624027.0,
      "floatMarketCapYi": 42.69,
      "totalMarketCapYi": 42.69,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sz301226",
      "code": "301226",
      "name": "祥明智能",
      "price": 30.8,
      "changePercent": 19.984,
      "turnoverRate": 4.85386,
      "amount": 151620772.0,
      "floatMarketCapYi": 33.51,
      "totalMarketCapYi": 33.51,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000788",
      "code": "000788",
      "name": "北大医药",
      "price": 5.69,
      "changePercent": 10.058,
      "turnoverRate": 8.08333,
      "amount": 264425674.0,
      "floatMarketCapYi": 33.91,
      "totalMarketCapYi": 33.91,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600510",
      "code": "600510",
      "name": "黑牡丹",
      "price": 8.21,
      "changePercent": 10.054,
      "turnoverRate": 1.67501,
      "amount": 137506947.0,
      "floatMarketCapYi": 84.73,
      "totalMarketCapYi": 84.73,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002849",
      "code": "002849",
      "name": "威星智能",
      "price": 14.36,
      "changePercent": 10.038,
      "turnoverRate": 3.46209,
      "amount": 104769131.0,
      "floatMarketCapYi": 31.4,
      "totalMarketCapYi": 31.68,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600838",
      "code": "600838",
      "name": "上海九百",
      "price": 9.32,
      "changePercent": 10.035,
      "turnoverRate": 12.35485,
      "amount": 443031157.0,
      "floatMarketCapYi": 37.36,
      "totalMarketCapYi": 37.36,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002531",
      "code": "002531",
      "name": "天顺风能",
      "price": 5.6,
      "changePercent": 10.02,
      "turnoverRate": 5.95945,
      "amount": 577657170.0,
      "floatMarketCapYi": 100.06,
      "totalMarketCapYi": 100.63,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603011",
      "code": "603011",
      "name": "合锻智能",
      "price": 18.34,
      "changePercent": 10.018,
      "turnoverRate": 8.02992,
      "amount": 702079895.0,
      "floatMarketCapYi": 90.68,
      "totalMarketCapYi": 90.68,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002955",
      "code": "002955",
      "name": "鸿合科技",
      "price": 30.55,
      "changePercent": 10.011,
      "turnoverRate": 4.67901,
      "amount": 281771901.0,
      "floatMarketCapYi": 62.83,
      "totalMarketCapYi": 72.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002997",
      "code": "002997",
      "name": "瑞鹄模具",
      "price": 23.09,
      "changePercent": 10.005,
      "turnoverRate": 3.04802,
      "amount": 144260946.0,
      "floatMarketCapYi": 48.33,
      "totalMarketCapYi": 48.33,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603009",
      "code": "603009",
      "name": "北特科技",
      "price": 67.65,
      "changePercent": 10.0,
      "turnoverRate": 4.79811,
      "amount": 1073391286.0,
      "floatMarketCapYi": 234.33,
      "totalMarketCapYi": 234.33,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603663",
      "code": "603663",
      "name": "三祥新材",
      "price": 29.59,
      "changePercent": 10.0,
      "turnoverRate": 2.71944,
      "amount": 461748059.0,
      "floatMarketCapYi": 175.52,
      "totalMarketCapYi": 175.64,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603169",
      "code": "603169",
      "name": "兰石重装",
      "price": 6.05,
      "changePercent": 10.0,
      "turnoverRate": 5.64713,
      "amount": 425646224.0,
      "floatMarketCapYi": 79.03,
      "totalMarketCapYi": 79.03,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603897",
      "code": "603897",
      "name": "长城科技",
      "price": 25.19,
      "changePercent": 10.0,
      "turnoverRate": 4.33866,
      "amount": 219944207.0,
      "floatMarketCapYi": 52.0,
      "totalMarketCapYi": 52.0,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603036",
      "code": "603036",
      "name": "如通股份",
      "price": 15.07,
      "changePercent": 10.0,
      "turnoverRate": 4.54256,
      "amount": 138132721.0,
      "floatMarketCapYi": 31.05,
      "totalMarketCapYi": 31.05,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002897",
      "code": "002897",
      "name": "意华股份",
      "price": 52.59,
      "changePercent": 9.998,
      "turnoverRate": 10.66479,
      "amount": 1006562776.0,
      "floatMarketCapYi": 96.95,
      "totalMarketCapYi": 101.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600835",
      "code": "600835",
      "name": "上海机电",
      "price": 16.84,
      "changePercent": 9.993,
      "turnoverRate": 1.77006,
      "amount": 233513487.0,
      "floatMarketCapYi": 135.82,
      "totalMarketCapYi": 168.78,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600360",
      "code": "600360",
      "name": "华微电子",
      "price": 9.58,
      "changePercent": 9.989,
      "turnoverRate": 10.30713,
      "amount": 929402419.0,
      "floatMarketCapYi": 92.0,
      "totalMarketCapYi": 92.0,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002786",
      "code": "002786",
      "name": "银宝山新",
      "price": 6.4,
      "changePercent": 9.966,
      "turnoverRate": 1.10919,
      "amount": 34074231.0,
      "floatMarketCapYi": 31.48,
      "totalMarketCapYi": 31.72,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh688270",
      "code": "688270",
      "name": "ST臻镭",
      "price": 49.3,
      "changePercent": 6.319,
      "turnoverRate": 2.06049,
      "amount": 296423953.0,
      "floatMarketCapYi": 147.66,
      "totalMarketCapYi": 147.66,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sz301661",
      "code": "301661",
      "name": "N猎奇",
      "price": 461.0,
      "changePercent": 372.675,
      "turnoverRate": 82.42489,
      "amount": 3554304550.0,
      "floatMarketCapYi": 42.14,
      "totalMarketCapYi": 253.55,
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
      "symbol": "sz002086",
      "code": "002086",
      "name": "东方海洋",
      "price": 5.84,
      "changePercent": 9.981,
      "turnoverRate": 32.93186,
      "amount": 2994033650.0,
      "floatMarketCapYi": 92.33,
      "totalMarketCapYi": 114.4,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-06",
          "runEnd": "2024-11-08",
          "runLength": 3,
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
      "symbol": "sz002164",
      "code": "002164",
      "name": "宁波东力",
      "price": 25.08,
      "changePercent": 10.0,
      "turnoverRate": 17.65572,
      "amount": 2027081956.0,
      "floatMarketCapYi": 120.33,
      "totalMarketCapYi": 133.47,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-13",
          "runEnd": "2025-01-16",
          "runLength": 4,
          "breakDate": "2025-01-17",
          "evidence": [
            "断板当日下跌 -9.96%",
            "断板后两日累计下跌 -16.07%"
          ],
          "confidence": "high"
        },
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002708",
      "code": "002708",
      "name": "光洋股份",
      "price": 29.61,
      "changePercent": 9.993,
      "turnoverRate": 12.90853,
      "amount": 1840530530.0,
      "floatMarketCapYi": 150.9,
      "totalMarketCapYi": 166.44,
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
      "symbol": "sh600664",
      "code": "600664",
      "name": "哈药股份",
      "price": 5.14,
      "changePercent": 10.064,
      "turnoverRate": 14.61494,
      "amount": 1838022989.0,
      "floatMarketCapYi": 129.45,
      "totalMarketCapYi": 129.45,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-03",
          "runEnd": "2025-01-06",
          "runLength": 2,
          "breakDate": "2025-01-07",
          "evidence": [
            "断板当日下跌 -6.77%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-04-14",
          "runEnd": "2026-04-15",
          "runLength": 2,
          "breakDate": "2026-04-16",
          "evidence": [
            "断板日高开 5.86% 后盘中回落 -6.38%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-21",
          "runEnd": "2026-09-22",
          "runLength": 2,
          "breakDate": "2026-09-23",
          "evidence": [
            "断板后两日累计下跌 -10.35%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603466",
      "code": "603466",
      "name": "风语筑",
      "price": 15.95,
      "changePercent": 10.0,
      "turnoverRate": 15.63737,
      "amount": 1436009383.0,
      "floatMarketCapYi": 94.88,
      "totalMarketCapYi": 94.88,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-12",
          "runEnd": "2026-08-13",
          "runLength": 2,
          "breakDate": "2026-08-14",
          "evidence": [
            "断板当日下跌 -8.38%",
            "断板后两日累计下跌 -8.53%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000547",
      "code": "000547",
      "name": "航天发展",
      "price": 11.33,
      "changePercent": 10.0,
      "turnoverRate": 7.5672,
      "amount": 1316379801.0,
      "floatMarketCapYi": 180.05,
      "totalMarketCapYi": 181.11,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-11-14",
          "runEnd": "2025-11-20",
          "runLength": 5,
          "breakDate": "2025-11-21",
          "evidence": [
            "断板当日下跌 -10.01%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-12-26",
          "runEnd": "2025-12-29",
          "runLength": 2,
          "breakDate": "2025-12-30",
          "evidence": [
            "断板日高开 3.32% 后盘中回落 -6.25%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000678",
      "code": "000678",
      "name": "襄阳轴承",
      "price": 17.47,
      "changePercent": 10.013,
      "turnoverRate": 16.33054,
      "amount": 1262322658.0,
      "floatMarketCapYi": 80.29,
      "totalMarketCapYi": 80.29,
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
      "symbol": "sz000506",
      "code": "000506",
      "name": "招金黄金",
      "price": 14.64,
      "changePercent": 9.992,
      "turnoverRate": 9.24898,
      "amount": 1219526056.0,
      "floatMarketCapYi": 135.96,
      "totalMarketCapYi": 136.01,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-26",
          "runEnd": "2026-01-29",
          "runLength": 4,
          "breakDate": "2026-01-30",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.00%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-07-02",
          "runEnd": "2026-07-03",
          "runLength": 2,
          "breakDate": "2026-07-06",
          "evidence": [
            "断板当日下跌 -5.48%",
            "断板后两日累计下跌 -12.04%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-07",
          "runEnd": "2026-08-10",
          "runLength": 2,
          "breakDate": "2026-08-11",
          "evidence": [
            "断板日高开 5.32% 后盘中回落 -10.05%",
            "断板当日下跌 -5.27%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002149",
      "code": "002149",
      "name": "西部材料",
      "price": 30.8,
      "changePercent": 10.0,
      "turnoverRate": 8.19677,
      "amount": 1191985761.0,
      "floatMarketCapYi": 150.35,
      "totalMarketCapYi": 150.37,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-18",
          "runEnd": "2025-12-19",
          "runLength": 2,
          "breakDate": "2025-12-22",
          "evidence": [
            "断板日高开 6.10% 后盘中回落 -6.80%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002272",
      "code": "002272",
      "name": "川润股份",
      "price": 14.33,
      "changePercent": 9.977,
      "turnoverRate": 18.59858,
      "amount": 1076049988.0,
      "floatMarketCapYi": 60.03,
      "totalMarketCapYi": 69.48,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-30",
          "runEnd": "2024-10-31",
          "runLength": 2,
          "breakDate": "2024-11-01",
          "evidence": [
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -19.02%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-04-30",
          "runEnd": "2025-05-06",
          "runLength": 2,
          "breakDate": "2025-05-07",
          "evidence": [
            "断板日高开 8.84% 后盘中回落 -7.26%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-05-18",
          "runEnd": "2026-05-20",
          "runLength": 3,
          "breakDate": "2026-05-21",
          "evidence": [
            "断板当日下跌 -9.98%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600467",
      "code": "600467",
      "name": "好当家",
      "price": 3.28,
      "changePercent": 10.067,
      "turnoverRate": 20.80391,
      "amount": 978472375.0,
      "floatMarketCapYi": 47.92,
      "totalMarketCapYi": 47.92,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-07",
          "runEnd": "2024-11-08",
          "runLength": 2,
          "breakDate": "2024-11-11",
          "evidence": [
            "断板当日下跌 -5.98%",
            "断板后两日累计下跌 -8.79%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-12",
          "runEnd": "2026-11-13",
          "runLength": 2,
          "breakDate": "2026-11-16",
          "evidence": [
            "断板当日下跌 -8.42%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-11-25",
          "runEnd": "2026-11-26",
          "runLength": 2,
          "breakDate": "2026-11-27",
          "evidence": [
            "断板日高开 2.27% 后盘中回落 -6.17%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002456",
      "code": "002456",
      "name": "欧菲光",
      "price": 5.78,
      "changePercent": 10.095,
      "turnoverRate": 4.15802,
      "amount": 770794988.0,
      "floatMarketCapYi": 191.72,
      "totalMarketCapYi": 201.34,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-29",
          "runEnd": "2024-10-31",
          "runLength": 3,
          "breakDate": "2024-11-01",
          "evidence": [
            "断板当日下跌 -9.98%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000525",
      "code": "000525",
      "name": "红太阳",
      "price": 5.67,
      "changePercent": 10.097,
      "turnoverRate": 12.36024,
      "amount": 760938877.0,
      "floatMarketCapYi": 63.04,
      "totalMarketCapYi": 73.88,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sz001337",
      "code": "001337",
      "name": "四川黄金",
      "price": 37.37,
      "changePercent": 10.009,
      "turnoverRate": 3.65756,
      "amount": 555908997.0,
      "floatMarketCapYi": 156.95,
      "totalMarketCapYi": 156.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-01-23",
          "runEnd": "2026-01-29",
          "runLength": 5,
          "breakDate": "2026-01-30",
          "evidence": [
            "断板当日下跌 -10.06%",
            "断板后两日累计下跌 -19.13%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600505",
      "code": "600505",
      "name": "西昌电力",
      "price": 11.06,
      "changePercent": 10.05,
      "turnoverRate": 13.85536,
      "amount": 546799296.0,
      "floatMarketCapYi": 40.32,
      "totalMarketCapYi": 40.32,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-30",
          "runEnd": "2024-10-31",
          "runLength": 2,
          "breakDate": "2024-11-01",
          "evidence": [
            "断板日高开 2.61% 后盘中回落 -10.73%",
            "断板当日下跌 -8.40%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-04-24",
          "runEnd": "2025-04-25",
          "runLength": 2,
          "breakDate": "2025-04-28",
          "evidence": [
            "断板日高开 6.00% 后盘中回落 -5.66%",
            "断板后两日累计下跌 -10.00%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600343",
      "code": "600343",
      "name": "航天动力",
      "price": 15.76,
      "changePercent": 9.979,
      "turnoverRate": 5.66815,
      "amount": 546585829.0,
      "floatMarketCapYi": 100.58,
      "totalMarketCapYi": 100.58,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-11",
          "runEnd": "2025-12-12",
          "runLength": 2,
          "breakDate": "2025-12-15",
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
      "symbol": "sz000889",
      "code": "000889",
      "name": "中嘉博创",
      "price": 4.09,
      "changePercent": 9.946,
      "turnoverRate": 14.65181,
      "amount": 503913046.0,
      "floatMarketCapYi": 35.57,
      "totalMarketCapYi": 38.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-04-08",
          "runEnd": "2026-04-10",
          "runLength": 3,
          "breakDate": "2026-04-13",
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
      "symbol": "sz000716",
      "code": "000716",
      "name": "黑芝麻",
      "price": 6.03,
      "changePercent": 10.036,
      "turnoverRate": 10.18905,
      "amount": 447530728.0,
      "floatMarketCapYi": 44.54,
      "totalMarketCapYi": 45.2,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-01",
          "runEnd": "2024-11-08",
          "runLength": 6,
          "breakDate": "2024-11-11",
          "evidence": [
            "断板当日下跌 -10.10%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2024-11-28",
          "runEnd": "2024-12-03",
          "runLength": 4,
          "breakDate": "2024-12-04",
          "evidence": [
            "断板当日下跌 -10.08%",
            "断板后两日累计下跌 -18.83%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-30",
          "runEnd": "2026-12-02",
          "runLength": 3,
          "breakDate": "2026-12-03",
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
      "symbol": "sh600162",
      "code": "600162",
      "name": "香江控股",
      "price": 3.56,
      "changePercent": 9.877,
      "turnoverRate": 3.91198,
      "amount": 440035739.0,
      "floatMarketCapYi": 116.36,
      "totalMarketCapYi": 116.36,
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
            "断板当日下跌 -10.15%",
            "断板后两日累计下跌 -14.73%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-11",
          "runEnd": "2026-08-12",
          "runLength": 2,
          "breakDate": "2026-08-13",
          "evidence": [
            "断板日高开 5.93% 后盘中回落 -8.60%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-27",
          "runEnd": "2026-08-28",
          "runLength": 2,
          "breakDate": "2026-08-31",
          "evidence": [
            "断板日高开 10.07% 后盘中回落 -15.76%",
            "断板当日下跌 -7.28%",
            "断板后两日累计下跌 -8.21%"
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
      "price": 19.68,
      "changePercent": 10.006,
      "turnoverRate": 5.55617,
      "amount": 430113967.0,
      "floatMarketCapYi": 78.92,
      "totalMarketCapYi": 78.92,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-16",
          "runEnd": "2025-01-17",
          "runLength": 2,
          "breakDate": "2025-01-20",
          "evidence": [
            "断板当日下跌 -6.83%"
          ],
          "confidence": "medium"
        },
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600391",
      "code": "600391",
      "name": "航发科技",
      "price": 34.69,
      "changePercent": 9.987,
      "turnoverRate": 3.50535,
      "amount": 392945830.0,
      "floatMarketCapYi": 114.52,
      "totalMarketCapYi": 114.52,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-26",
          "runEnd": "2024-12-27",
          "runLength": 2,
          "breakDate": "2024-12-30",
          "evidence": [
            "断板后两日累计下跌 -8.86%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-13",
          "runEnd": "2026-10-14",
          "runLength": 2,
          "breakDate": "2026-10-15",
          "evidence": [
            "断板当日下跌 -5.30%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002297",
      "code": "002297",
      "name": "博云新材",
      "price": 13.42,
      "changePercent": 10.0,
      "turnoverRate": 4.87226,
      "amount": 362116521.0,
      "floatMarketCapYi": 76.91,
      "totalMarketCapYi": 76.91,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-07-21",
          "runEnd": "2025-07-23",
          "runLength": 3,
          "breakDate": "2025-07-24",
          "evidence": [
            "断板当日下跌 -6.65%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-12-24",
          "runEnd": "2025-12-25",
          "runLength": 2,
          "breakDate": "2025-12-26",
          "evidence": [
            "断板日高开 10.01% 后盘中回落 -9.10%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-04-13",
          "runEnd": "2026-04-20",
          "runLength": 6,
          "breakDate": "2026-04-21",
          "evidence": [
            "断板日高开 6.32% 后盘中回落 -8.22%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002208",
      "code": "002208",
      "name": "合肥城建",
      "price": 7.67,
      "changePercent": 10.043,
      "turnoverRate": 5.97542,
      "amount": 354205701.0,
      "floatMarketCapYi": 61.59,
      "totalMarketCapYi": 61.61,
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
            "断板当日下跌 -6.82%",
            "断板后两日累计下跌 -13.01%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-10-10",
          "runEnd": "2025-10-14",
          "runLength": 3,
          "breakDate": "2025-10-15",
          "evidence": [
            "断板日高开 5.12% 后盘中回落 -8.28%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603990",
      "code": "603990",
      "name": "麦迪科技",
      "price": 19.84,
      "changePercent": 9.978,
      "turnoverRate": 5.922,
      "amount": 346435897.0,
      "floatMarketCapYi": 60.56,
      "totalMarketCapYi": 60.56,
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
            "断板日高开 10.00% 后盘中回落 -10.49%",
            "断板后两日累计下跌 -10.77%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-01-08",
          "runEnd": "2025-01-10",
          "runLength": 3,
          "breakDate": "2025-01-13",
          "evidence": [
            "断板当日下跌 -6.32%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-02-14",
          "runEnd": "2025-02-17",
          "runLength": 2,
          "breakDate": "2025-02-18",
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
      "symbol": "sh603051",
      "code": "603051",
      "name": "鹿山新材",
      "price": 26.82,
      "changePercent": 10.008,
      "turnoverRate": 7.96655,
      "amount": 331197531.0,
      "floatMarketCapYi": 43.35,
      "totalMarketCapYi": 43.75,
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
      "symbol": "sz002338",
      "code": "002338",
      "name": "奥普光电",
      "price": 40.77,
      "changePercent": 10.011,
      "turnoverRate": 3.4484,
      "amount": 325048738.0,
      "floatMarketCapYi": 97.85,
      "totalMarketCapYi": 97.85,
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002069",
      "code": "002069",
      "name": "獐子岛",
      "price": 4.26,
      "changePercent": 10.078,
      "turnoverRate": 11.0011,
      "amount": 313658915.0,
      "floatMarketCapYi": 30.26,
      "totalMarketCapYi": 30.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-25",
          "runEnd": "2024-11-26",
          "runLength": 2,
          "breakDate": "2024-11-27",
          "evidence": [
            "断板日高开 5.06% 后盘中回落 -9.64%",
            "断板当日下跌 -5.06%"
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
      "price": 9.19,
      "changePercent": 10.06,
      "turnoverRate": 6.05124,
      "amount": 302756805.0,
      "floatMarketCapYi": 51.63,
      "totalMarketCapYi": 51.69,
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
      "symbol": "sh603360",
      "code": "603360",
      "name": "百傲化学",
      "price": 10.32,
      "changePercent": 10.021,
      "turnoverRate": 4.23159,
      "amount": 299852692.0,
      "floatMarketCapYi": 72.88,
      "totalMarketCapYi": 72.88,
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
            "断板当日下跌 -6.07%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603270",
      "code": "603270",
      "name": "金帝股份",
      "price": 29.32,
      "changePercent": 10.019,
      "turnoverRate": 9.7817,
      "amount": 283147517.0,
      "floatMarketCapYi": 30.41,
      "totalMarketCapYi": 64.24,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-04",
          "runEnd": "2024-12-06",
          "runLength": 3,
          "breakDate": "2024-12-09",
          "evidence": [
            "断板后两日累计下跌 -10.87%"
          ],
          "confidence": "high"
        },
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002811",
      "code": "002811",
      "name": "郑中设计",
      "price": 13.38,
      "changePercent": 10.033,
      "turnoverRate": 7.28155,
      "amount": 262533581.0,
      "floatMarketCapYi": 37.87,
      "totalMarketCapYi": 41.21,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-09",
          "runEnd": "2025-01-10",
          "runLength": 2,
          "breakDate": "2025-01-13",
          "evidence": [
            "断板当日下跌 -9.86%",
            "断板后两日累计下跌 -8.43%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-05-15",
          "runEnd": "2025-05-21",
          "runLength": 5,
          "breakDate": "2025-05-22",
          "evidence": [
            "断板当日下跌 -5.34%",
            "断板后两日累计下跌 -8.15%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002819",
      "code": "002819",
      "name": "东方中科",
      "price": 21.53,
      "changePercent": 10.015,
      "turnoverRate": 5.30959,
      "amount": 258309993.0,
      "floatMarketCapYi": 50.85,
      "totalMarketCapYi": 64.17,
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
            "断板当日下跌 -5.27%",
            "断板后两日累计下跌 -10.89%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-23",
          "runEnd": "2026-09-24",
          "runLength": 2,
          "breakDate": "2026-09-28",
          "evidence": [
            "断板日高开 3.15% 后盘中回落 -9.20%",
            "断板当日下跌 -6.34%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002123",
      "code": "002123",
      "name": "梦网科技",
      "price": 7.61,
      "changePercent": 9.971,
      "turnoverRate": 4.81246,
      "amount": 251764863.0,
      "floatMarketCapYi": 54.83,
      "totalMarketCapYi": 61.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-08",
          "runEnd": "2024-10-09",
          "runLength": 2,
          "breakDate": "2024-10-10",
          "evidence": [
            "断板日高开 6.27% 后盘中回落 -13.55%",
            "断板当日下跌 -8.13%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-02-05",
          "runEnd": "2025-02-14",
          "runLength": 8,
          "breakDate": "2025-02-17",
          "evidence": [
            "断板日高开 10.02% 后盘中回落 -18.21%",
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -19.03%"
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
      "price": 4.61,
      "changePercent": 10.024,
      "turnoverRate": 3.97493,
      "amount": 248008222.0,
      "floatMarketCapYi": 63.06,
      "totalMarketCapYi": 63.87,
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002843",
      "code": "002843",
      "name": "泰嘉股份",
      "price": 16.94,
      "changePercent": 10.0,
      "turnoverRate": 5.74737,
      "amount": 236874765.0,
      "floatMarketCapYi": 42.42,
      "totalMarketCapYi": 43.33,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-17",
          "runEnd": "2026-11-18",
          "runLength": 2,
          "breakDate": "2026-11-19",
          "evidence": [
            "断板当日下跌 -9.98%",
            "断板后两日累计下跌 -18.97%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000526",
      "code": "000526",
      "name": "学大教育",
      "price": 32.33,
      "changePercent": 10.003,
      "turnoverRate": 5.44377,
      "amount": 208483794.0,
      "floatMarketCapYi": 39.24,
      "totalMarketCapYi": 39.31,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-18",
          "runEnd": "2026-08-19",
          "runLength": 2,
          "breakDate": "2026-08-20",
          "evidence": [
            "断板后两日累计下跌 -8.93%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603068",
      "code": "603068",
      "name": "博通集成",
      "price": 32.52,
      "changePercent": 10.014,
      "turnoverRate": 4.31452,
      "amount": 204464848.0,
      "floatMarketCapYi": 49.36,
      "totalMarketCapYi": 49.36,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-01-09",
          "runEnd": "2025-01-10",
          "runLength": 2,
          "breakDate": "2025-01-13",
          "evidence": [
            "断板当日下跌 -9.99%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-01-15",
          "runEnd": "2025-01-16",
          "runLength": 2,
          "breakDate": "2025-01-17",
          "evidence": [
            "断板当日下跌 -9.08%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-08-27",
          "runEnd": "2025-08-28",
          "runLength": 2,
          "breakDate": "2025-08-29",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -6.72%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603396",
      "code": "603396",
      "name": "金辰股份",
      "price": 26.13,
      "changePercent": 10.021,
      "turnoverRate": 5.75951,
      "amount": 200084983.0,
      "floatMarketCapYi": 36.2,
      "totalMarketCapYi": 36.2,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-11-10",
          "runEnd": "2025-11-11",
          "runLength": 2,
          "breakDate": "2025-11-12",
          "evidence": [
            "断板日高开 9.14% 后盘中回落 -10.84%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-23",
          "runEnd": "2026-09-28",
          "runLength": 3,
          "breakDate": "2026-09-29",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -14.54%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-11",
          "runEnd": "2026-11-13",
          "runLength": 3,
          "breakDate": "2026-11-16",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -19.00%"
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
      "price": 14.5,
      "changePercent": 10.015,
      "turnoverRate": 3.10931,
      "amount": 173933153.0,
      "floatMarketCapYi": 57.94,
      "totalMarketCapYi": 57.94,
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
      "symbol": "sz002331",
      "code": "002331",
      "name": "皖通科技",
      "price": 7.73,
      "changePercent": 9.957,
      "turnoverRate": 5.85205,
      "amount": 173135189.0,
      "floatMarketCapYi": 31.2,
      "totalMarketCapYi": 38.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-12",
          "runEnd": "2025-05-13",
          "runLength": 2,
          "breakDate": "2025-05-14",
          "evidence": [
            "断板后两日累计下跌 -9.15%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603803",
      "code": "603803",
      "name": "瑞斯康达",
      "price": 9.01,
      "changePercent": 10.012,
      "turnoverRate": 4.61433,
      "amount": 171864955.0,
      "floatMarketCapYi": 38.28,
      "totalMarketCapYi": 38.28,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-25",
          "runEnd": "2024-11-27",
          "runLength": 3,
          "breakDate": "2024-11-28",
          "evidence": [
            "断板日高开 10.04% 后盘中回落 -9.68%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-16",
          "runEnd": "2024-12-20",
          "runLength": 5,
          "breakDate": "2024-12-23",
          "evidence": [
            "断板日高开 5.93% 后盘中回落 -10.80%",
            "断板当日下跌 -5.51%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603001",
      "code": "603001",
      "name": "奥康国际",
      "price": 9.34,
      "changePercent": 10.012,
      "turnoverRate": 4.27758,
      "amount": 155817355.0,
      "floatMarketCapYi": 37.45,
      "totalMarketCapYi": 37.45,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-14",
          "runEnd": "2025-03-17",
          "runLength": 2,
          "breakDate": "2025-03-18",
          "evidence": [
            "断板当日下跌 -5.91%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603178",
      "code": "603178",
      "name": "圣龙股份",
      "price": 14.16,
      "changePercent": 10.023,
      "turnoverRate": 4.20631,
      "amount": 136654771.0,
      "floatMarketCapYi": 33.48,
      "totalMarketCapYi": 33.48,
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
      "symbol": "sh600990",
      "code": "600990",
      "name": "四创电子",
      "price": 15.94,
      "changePercent": 10.007,
      "turnoverRate": 3.1386,
      "amount": 131587132.0,
      "floatMarketCapYi": 42.88,
      "totalMarketCapYi": 42.88,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-06-30",
          "runEnd": "2025-07-01",
          "runLength": 2,
          "breakDate": "2025-07-02",
          "evidence": [
            "断板当日下跌 -6.71%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603978",
      "code": "603978",
      "name": "深圳新星",
      "price": 19.49,
      "changePercent": 9.989,
      "turnoverRate": 2.95839,
      "amount": 116783789.0,
      "floatMarketCapYi": 41.14,
      "totalMarketCapYi": 41.14,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-11-06",
          "runEnd": "2025-11-07",
          "runLength": 2,
          "breakDate": "2025-11-10",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -9.84%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600255",
      "code": "600255",
      "name": "鑫科材料",
      "price": 2.84,
      "changePercent": 10.078,
      "turnoverRate": 2.08069,
      "amount": 106727865.0,
      "floatMarketCapYi": 51.29,
      "totalMarketCapYi": 51.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-16",
          "runEnd": "2024-12-19",
          "runLength": 4,
          "breakDate": "2024-12-20",
          "evidence": [
            "断板后两日累计下跌 -9.29%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-06-02",
          "runEnd": "2026-06-04",
          "runLength": 3,
          "breakDate": "2026-06-05",
          "evidence": [
            "断板当日下跌 -7.04%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600173",
      "code": "600173",
      "name": "卧龙新能",
      "price": 4.86,
      "changePercent": 9.955,
      "turnoverRate": 2.9649,
      "amount": 98362624.0,
      "floatMarketCapYi": 34.04,
      "totalMarketCapYi": 34.04,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-07-11",
          "runEnd": "2025-07-14",
          "runLength": 2,
          "breakDate": "2025-07-15",
          "evidence": [
            "断板当日下跌 -8.21%",
            "断板后两日累计下跌 -11.66%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600708",
      "code": "600708",
      "name": "光明地产",
      "price": 2.13,
      "changePercent": 9.794,
      "turnoverRate": 1.74557,
      "amount": 80070575.0,
      "floatMarketCapYi": 47.4,
      "totalMarketCapYi": 47.47,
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
            "断板当日下跌 -6.47%",
            "断板后两日累计下跌 -8.71%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603008",
      "code": "603008",
      "name": "ST喜临门",
      "price": 9.11,
      "changePercent": 6.301,
      "turnoverRate": 2.11232,
      "amount": 68190668.0,
      "floatMarketCapYi": 33.55,
      "totalMarketCapYi": 33.55,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2026-06-01",
          "runEnd": "2026-06-02",
          "runLength": 2,
          "breakDate": "2026-06-03",
          "evidence": [
            "断板当日下跌 -5.03%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh605388",
      "code": "605388",
      "name": "均瑶健康",
      "price": 5.65,
      "changePercent": 9.922,
      "turnoverRate": 1.40346,
      "amount": 46940395.0,
      "floatMarketCapYi": 33.93,
      "totalMarketCapYi": 33.93,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-26",
          "runEnd": "2025-05-29",
          "runLength": 4,
          "breakDate": "2025-05-30",
          "evidence": [
            "断板当日下跌 -5.52%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-04-15",
          "runEnd": "2026-04-17",
          "runLength": 3,
          "breakDate": "2026-04-20",
          "evidence": [
            "断板当日下跌 -6.31%",
            "断板后两日累计下跌 -10.37%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-29",
          "runEnd": "2026-09-30",
          "runLength": 2,
          "breakDate": "2026-10-08",
          "evidence": [
            "断板当日下跌 -6.22%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603098",
      "code": "603098",
      "name": "森特股份",
      "price": 10.14,
      "changePercent": 9.978,
      "turnoverRate": 0.63691,
      "amount": 34468006.0,
      "floatMarketCapYi": 54.63,
      "totalMarketCapYi": 54.71,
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
      "symbol": "sh600730",
      "code": "600730",
      "name": "*ST高科",
      "price": 6.81,
      "changePercent": 4.769,
      "turnoverRate": 0.83742,
      "amount": 32880271.0,
      "floatMarketCapYi": 39.95,
      "totalMarketCapYi": 39.95,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-10",
          "runEnd": "2025-12-12",
          "runLength": 3,
          "breakDate": "2025-12-22",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -18.98%"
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
      "price": 11.31,
      "changePercent": 5.701,
      "turnoverRate": 0.49562,
      "amount": 20196518.0,
      "floatMarketCapYi": 41.43,
      "totalMarketCapYi": 66.34,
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
    }
  ],
  "exceptions": [
    {
      "symbol": "sh600280",
      "code": "600280",
      "name": "中央商场",
      "price": 3.5,
      "changePercent": 10.063,
      "turnoverRate": 5.25991,
      "amount": 207188200.0,
      "floatMarketCapYi": 39.49,
      "totalMarketCapYi": 39.49,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-06",
          "runEnd": "2024-11-07",
          "runLength": 2,
          "breakDate": "2024-11-08",
          "evidence": [
            "断板日高开 10.02% 后盘中回落 -10.35%",
            "断板后两日累计下跌 -9.11%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-18",
          "runEnd": "2025-11-19",
          "runLength": 2,
          "breakDate": "2025-11-20",
          "evidence": [
            "断板日高开 9.98% 后盘中回落 -17.72%",
            "断板当日下跌 -9.51%",
            "断板后两日累计下跌 -18.56%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-12-09",
          "runEnd": "2025-12-10",
          "runLength": 2,
          "breakDate": "2025-12-11",
          "evidence": [
            "断板后两日累计下跌 -10.96%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh601579",
      "code": "601579",
      "name": "会稽山",
      "price": 24.22,
      "changePercent": 9.991,
      "turnoverRate": 10.62735,
      "amount": 1213793785.0,
      "floatMarketCapYi": 116.13,
      "totalMarketCapYi": 116.13,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-05-21",
          "runEnd": "2025-05-22",
          "runLength": 2,
          "breakDate": "2025-05-23",
          "evidence": [
            "断板当日下跌 -5.46%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603038",
      "code": "603038",
      "name": "华立股份",
      "price": 15.81,
      "changePercent": 10.021,
      "turnoverRate": 14.30026,
      "amount": 600159933.0,
      "floatMarketCapYi": 42.48,
      "totalMarketCapYi": 42.48,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-22",
          "runEnd": "2024-10-28",
          "runLength": 5,
          "breakDate": "2024-10-29",
          "evidence": [
            "断板日高开 10.03% 后盘中回落 -5.35%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-10-30",
          "runEnd": "2024-10-31",
          "runLength": 2,
          "breakDate": "2024-11-01",
          "evidence": [
            "断板当日下跌 -10.04%",
            "断板后两日累计下跌 -19.07%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-19",
          "runEnd": "2025-08-20",
          "runLength": 2,
          "breakDate": "2025-08-21",
          "evidence": [
            "断板日高开 5.79% 后盘中回落 -10.08%"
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
      "price": 43.8,
      "changePercent": 9.995,
      "turnoverRate": 5.89114,
      "amount": 479760089.0,
      "floatMarketCapYi": 86.44,
      "totalMarketCapYi": 86.44,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sh603080",
      "code": "603080",
      "name": "新疆火炬",
      "price": 23.88,
      "changePercent": 9.995,
      "turnoverRate": 11.3877,
      "amount": 365457312.0,
      "floatMarketCapYi": 33.79,
      "totalMarketCapYi": 33.79,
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
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603112",
      "code": "603112",
      "name": "华翔股份",
      "price": 19.18,
      "changePercent": 9.977,
      "turnoverRate": 7.33837,
      "amount": 722893252.0,
      "floatMarketCapYi": 102.54,
      "totalMarketCapYi": 103.56,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603273",
      "code": "603273",
      "name": "天元智能",
      "price": 14.53,
      "changePercent": 9.992,
      "turnoverRate": 2.95797,
      "amount": 87994413.0,
      "floatMarketCapYi": 31.14,
      "totalMarketCapYi": 31.3,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000521",
      "code": "000521",
      "name": "长虹美菱",
      "price": 6.07,
      "changePercent": 9.964,
      "turnoverRate": 9.15612,
      "amount": 473641739.0,
      "floatMarketCapYi": 53.13,
      "totalMarketCapYi": 62.52,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-16",
          "runEnd": "2026-11-17",
          "runLength": 2,
          "breakDate": "2026-11-18",
          "evidence": [
            "断板日高开 9.92% 后盘中回落 -9.60%"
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
      "price": 6.86,
      "changePercent": 9.936,
      "turnoverRate": 1.69819,
      "amount": 59687687.0,
      "floatMarketCapYi": 35.15,
      "totalMarketCapYi": 39.37,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz001306",
      "code": "001306",
      "name": "夏厦精密",
      "price": 63.07,
      "changePercent": 9.993,
      "turnoverRate": 5.87656,
      "amount": 216307498.0,
      "floatMarketCapYi": 39.3,
      "totalMarketCapYi": 39.66,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002268",
      "code": "002268",
      "name": "电科网安",
      "price": 20.46,
      "changePercent": 10.0,
      "turnoverRate": 19.25544,
      "amount": 3127411020.0,
      "floatMarketCapYi": 172.91,
      "totalMarketCapYi": 173.02,
      "lookbackDays": 520,
      "boardHeight": 4,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002855",
      "code": "002855",
      "name": "捷荣技术",
      "price": 14.42,
      "changePercent": 9.992,
      "turnoverRate": 14.52325,
      "amount": 496880167.0,
      "floatMarketCapYi": 35.51,
      "totalMarketCapYi": 35.53,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    }
  ],
  "failures": []
};
