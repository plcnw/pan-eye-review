window.SCREEN_DATA = {
  "date": "2026-12-21",
  "capturedAt": "2026-12-22T03:26:53+08:00",
  "source": "新浪 A 股行情与腾讯历史日线",
  "marketCount": 5582,
  "limitUpCount": 119,
  "capPassCount": 76,
  "hardExcludedCount": 39,
  "candidateCount": 37,
  "exceptionCount": 10,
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
      "price": 14.81,
      "changePercent": 10.03,
      "turnoverRate": 37.75371,
      "amount": 3108515369.0,
      "floatMarketCapYi": 83.21,
      "totalMarketCapYi": 83.3,
      "lookbackDays": 520,
      "boardHeight": 4,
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
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 5.58,
      "changePercent": 10.059,
      "turnoverRate": 1.44497,
      "amount": 51003019.0,
      "floatMarketCapYi": 35.3,
      "totalMarketCapYi": 35.62,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz002583",
      "code": "002583",
      "name": "海能达",
      "price": 11.28,
      "changePercent": 10.049,
      "turnoverRate": 1.28049,
      "amount": 185335138.0,
      "floatMarketCapYi": 144.74,
      "totalMarketCapYi": 206.45,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002724",
      "code": "002724",
      "name": "海洋王",
      "price": 12.75,
      "changePercent": 10.009,
      "turnoverRate": 18.93449,
      "amount": 1330458377.0,
      "floatMarketCapYi": 72.31,
      "totalMarketCapYi": 98.37,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz002368",
      "code": "002368",
      "name": "太极股份",
      "price": 15.75,
      "changePercent": 9.986,
      "turnoverRate": 3.62016,
      "amount": 350623661.0,
      "floatMarketCapYi": 97.9,
      "totalMarketCapYi": 98.16,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600889",
      "code": "600889",
      "name": "*ST京化",
      "price": 15.07,
      "changePercent": 5.754,
      "turnoverRate": 1.56618,
      "amount": 90085952.0,
      "floatMarketCapYi": 58.54,
      "totalMarketCapYi": 88.4,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz002501",
      "code": "002501",
      "name": "*ST利源",
      "price": 0.87,
      "changePercent": 10.127,
      "turnoverRate": 1.23629,
      "amount": 37948204.0,
      "floatMarketCapYi": 30.84,
      "totalMarketCapYi": 30.89,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "price": 3.72,
      "changePercent": 10.059,
      "turnoverRate": 1.58323,
      "amount": 78377268.0,
      "floatMarketCapYi": 49.5,
      "totalMarketCapYi": 59.66,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000888",
      "code": "000888",
      "name": "峨眉山Ａ",
      "price": 16.46,
      "changePercent": 10.027,
      "turnoverRate": 15.33506,
      "amount": 1316279810.0,
      "floatMarketCapYi": 86.73,
      "totalMarketCapYi": 86.73,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603360",
      "code": "603360",
      "name": "百傲化学",
      "price": 13.13,
      "changePercent": 9.966,
      "turnoverRate": 7.84854,
      "amount": 701409529.0,
      "floatMarketCapYi": 92.73,
      "totalMarketCapYi": 92.73,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz300465",
      "code": "300465",
      "name": "高伟达",
      "price": 11.8,
      "changePercent": 20.041,
      "turnoverRate": 11.73745,
      "amount": 573699027.0,
      "floatMarketCapYi": 52.36,
      "totalMarketCapYi": 52.36,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh688225",
      "code": "688225",
      "name": "亚信集团",
      "price": 17.86,
      "changePercent": 20.027,
      "turnoverRate": 5.48116,
      "amount": 376986505.0,
      "floatMarketCapYi": 71.44,
      "totalMarketCapYi": 71.44,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sh688023",
      "code": "688023",
      "name": "安恒信息",
      "price": 55.66,
      "changePercent": 20.009,
      "turnoverRate": 7.23312,
      "amount": 401182191.0,
      "floatMarketCapYi": 56.75,
      "totalMarketCapYi": 56.75,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sh688131",
      "code": "688131",
      "name": "皓元医药",
      "price": 108.6,
      "changePercent": 20.0,
      "turnoverRate": 6.88493,
      "amount": 1533966378.0,
      "floatMarketCapYi": 231.57,
      "totalMarketCapYi": 231.57,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "live"
    },
    {
      "symbol": "sz300229",
      "code": "300229",
      "name": "拓尔思",
      "price": 14.64,
      "changePercent": 20.0,
      "turnoverRate": 9.79402,
      "amount": 1190872447.0,
      "floatMarketCapYi": 127.81,
      "totalMarketCapYi": 127.9,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz301047",
      "code": "301047",
      "name": "义翘神州",
      "price": 103.57,
      "changePercent": 19.998,
      "turnoverRate": 6.77367,
      "amount": 784400052.0,
      "floatMarketCapYi": 123.85,
      "totalMarketCapYi": 125.98,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300473",
      "code": "300473",
      "name": "德尔股份",
      "price": 59.89,
      "changePercent": 19.996,
      "turnoverRate": 13.99647,
      "amount": 1230584610.0,
      "floatMarketCapYi": 91.71,
      "totalMarketCapYi": 103.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz301080",
      "code": "301080",
      "name": "百普赛斯",
      "price": 88.34,
      "changePercent": 19.995,
      "turnoverRate": 14.88472,
      "amount": 1559706223.0,
      "floatMarketCapYi": 112.05,
      "totalMarketCapYi": 148.13,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300674",
      "code": "300674",
      "name": "宇信科技",
      "price": 19.52,
      "changePercent": 19.975,
      "turnoverRate": 9.77477,
      "amount": 1288260913.0,
      "floatMarketCapYi": 137.27,
      "totalMarketCapYi": 137.43,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz300307",
      "code": "300307",
      "name": "慈星股份",
      "price": 9.92,
      "changePercent": 19.952,
      "turnoverRate": 9.70012,
      "amount": 738145618.0,
      "floatMarketCapYi": 78.14,
      "totalMarketCapYi": 79.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002506",
      "code": "002506",
      "name": "协鑫集成",
      "price": 1.62,
      "changePercent": 10.204,
      "turnoverRate": 9.46463,
      "amount": 849595981.0,
      "floatMarketCapYi": 94.67,
      "totalMarketCapYi": 94.78,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002099",
      "code": "002099",
      "name": "海翔药业",
      "price": 6.44,
      "changePercent": 10.085,
      "turnoverRate": 2.1124,
      "amount": 214370764.0,
      "floatMarketCapYi": 104.12,
      "totalMarketCapYi": 104.25,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002104",
      "code": "002104",
      "name": "恒宝股份",
      "price": 10.97,
      "changePercent": 10.03,
      "turnoverRate": 15.97639,
      "amount": 1029942420.0,
      "floatMarketCapYi": 66.66,
      "totalMarketCapYi": 77.71,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002987",
      "code": "002987",
      "name": "京北方",
      "price": 11.97,
      "changePercent": 10.018,
      "turnoverRate": 3.98979,
      "amount": 471036434.0,
      "floatMarketCapYi": 121.37,
      "totalMarketCapYi": 124.54,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz001311",
      "code": "001311",
      "name": "多利科技",
      "price": 16.7,
      "changePercent": 10.013,
      "turnoverRate": 6.11178,
      "amount": 179177185.0,
      "floatMarketCapYi": 30.37,
      "totalMarketCapYi": 67.41,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002439",
      "code": "002439",
      "name": "启明星辰",
      "price": 16.49,
      "changePercent": 10.007,
      "turnoverRate": 7.45083,
      "amount": 875583747.0,
      "floatMarketCapYi": 120.14,
      "totalMarketCapYi": 199.76,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh605289",
      "code": "605289",
      "name": "罗曼股份",
      "price": 67.84,
      "changePercent": 10.005,
      "turnoverRate": 2.90243,
      "amount": 295033104.0,
      "floatMarketCapYi": 103.45,
      "totalMarketCapYi": 103.45,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz003004",
      "code": "003004",
      "name": "声迅股份",
      "price": 44.32,
      "changePercent": 10.002,
      "turnoverRate": 6.43514,
      "amount": 188677415.0,
      "floatMarketCapYi": 30.0,
      "totalMarketCapYi": 36.28,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600234",
      "code": "600234",
      "name": "科新发展",
      "price": 16.17,
      "changePercent": 10.0,
      "turnoverRate": 0.39408,
      "amount": 16658959.0,
      "floatMarketCapYi": 42.45,
      "totalMarketCapYi": 42.45,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603171",
      "code": "603171",
      "name": "税友股份",
      "price": 41.59,
      "changePercent": 9.997,
      "turnoverRate": 1.33754,
      "amount": 221105672.0,
      "floatMarketCapYi": 168.81,
      "totalMarketCapYi": 168.81,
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
      "price": 27.2,
      "changePercent": 9.988,
      "turnoverRate": 7.22041,
      "amount": 437316454.0,
      "floatMarketCapYi": 62.79,
      "totalMarketCapYi": 63.37,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603712",
      "code": "603712",
      "name": "七一二",
      "price": 12.56,
      "changePercent": 9.982,
      "turnoverRate": 5.0879,
      "amount": 475829561.0,
      "floatMarketCapYi": 96.96,
      "totalMarketCapYi": 96.96,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002317",
      "code": "002317",
      "name": "众生药业",
      "price": 22.26,
      "changePercent": 9.98,
      "turnoverRate": 5.46345,
      "amount": 914113160.0,
      "floatMarketCapYi": 170.96,
      "totalMarketCapYi": 189.19,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh603108",
      "code": "603108",
      "name": "润达医疗",
      "price": 8.05,
      "changePercent": 9.973,
      "turnoverRate": 5.098,
      "amount": 242492780.0,
      "floatMarketCapYi": 48.67,
      "totalMarketCapYi": 48.67,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002139",
      "code": "002139",
      "name": "拓邦股份",
      "price": 11.91,
      "changePercent": 9.972,
      "turnoverRate": 10.94497,
      "amount": 1358112191.0,
      "floatMarketCapYi": 126.82,
      "totalMarketCapYi": 147.75,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sh600446",
      "code": "600446",
      "name": "金证股份",
      "price": 10.26,
      "changePercent": 9.968,
      "turnoverRate": 4.52456,
      "amount": 427690498.0,
      "floatMarketCapYi": 96.57,
      "totalMarketCapYi": 96.57,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000058",
      "code": "000058",
      "name": "深 赛 格",
      "price": 6.19,
      "changePercent": 9.947,
      "turnoverRate": 2.55804,
      "amount": 150042792.0,
      "floatMarketCapYi": 60.96,
      "totalMarketCapYi": 76.21,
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
      "symbol": "sh605488",
      "code": "605488",
      "name": "福莱新材",
      "price": 54.96,
      "changePercent": 10.008,
      "turnoverRate": 15.07559,
      "amount": 2413609832.0,
      "floatMarketCapYi": 164.04,
      "totalMarketCapYi": 164.88,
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
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -16.86%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz000555",
      "code": "000555",
      "name": "神州信息",
      "price": 14.54,
      "changePercent": 9.985,
      "turnoverRate": 14.24461,
      "amount": 1941809651.0,
      "floatMarketCapYi": 141.75,
      "totalMarketCapYi": 141.88,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-10-29",
          "runEnd": "2025-10-30",
          "runLength": 2,
          "breakDate": "2025-10-31",
          "evidence": [
            "断板日高开 8.70% 后盘中回落 -5.25%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600797",
      "code": "600797",
      "name": "浙大网新",
      "price": 9.45,
      "changePercent": 10.012,
      "turnoverRate": 20.02404,
      "amount": 1859172965.0,
      "floatMarketCapYi": 97.1,
      "totalMarketCapYi": 97.1,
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
            "断板后两日累计下跌 -10.19%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-12-10",
          "runEnd": "2026-12-14",
          "runLength": 3,
          "breakDate": "2026-12-15",
          "evidence": [
            "断板日高开 9.96% 后盘中回落 -7.02%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh688137",
      "code": "688137",
      "name": "近岸蛋白",
      "price": 126.24,
      "changePercent": 20.0,
      "turnoverRate": 14.19303,
      "amount": 1155332490.0,
      "floatMarketCapYi": 88.26,
      "totalMarketCapYi": 88.26,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [
        {
          "runStart": "2026-08-20",
          "runEnd": "2026-08-21",
          "runLength": 2,
          "breakDate": "2026-08-24",
          "evidence": [
            "断板当日下跌 -6.79%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz002212",
      "code": "002212",
      "name": "天融信",
      "price": 7.55,
      "changePercent": 10.058,
      "turnoverRate": 12.81473,
      "amount": 1099297211.0,
      "floatMarketCapYi": 88.1,
      "totalMarketCapYi": 89.05,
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
      "symbol": "sz002491",
      "code": "002491",
      "name": "通鼎互联",
      "price": 14.05,
      "changePercent": 10.023,
      "turnoverRate": 6.23789,
      "amount": 1005092503.0,
      "floatMarketCapYi": 165.29,
      "totalMarketCapYi": 172.81,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-11",
          "runEnd": "2025-09-12",
          "runLength": 2,
          "breakDate": "2025-09-15",
          "evidence": [
            "断板日高开 4.08% 后盘中回落 -6.68%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-08-20",
          "runEnd": "2026-08-21",
          "runLength": 2,
          "breakDate": "2026-08-24",
          "evidence": [
            "断板日高开 3.77% 后盘中回落 -5.41%"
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
      "price": 5.51,
      "changePercent": 9.98,
      "turnoverRate": 17.11319,
      "amount": 1002289838.0,
      "floatMarketCapYi": 61.26,
      "totalMarketCapYi": 71.79,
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
      "symbol": "sh603608",
      "code": "603608",
      "name": "天创股份",
      "price": 24.71,
      "changePercent": 9.676,
      "turnoverRate": 7.43389,
      "amount": 757018113.0,
      "floatMarketCapYi": 105.02,
      "totalMarketCapYi": 105.02,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-12-30",
          "runEnd": "2025-12-31",
          "runLength": 2,
          "breakDate": "2026-01-05",
          "evidence": [
            "断板日高开 10.00% 后盘中回落 -7.59%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh603039",
      "code": "603039",
      "name": "泛微网络",
      "price": 34.62,
      "changePercent": 10.01,
      "turnoverRate": 6.92444,
      "amount": 721543159.0,
      "floatMarketCapYi": 106.5,
      "totalMarketCapYi": 106.5,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-06",
          "runEnd": "2025-03-07",
          "runLength": 2,
          "breakDate": "2025-03-10",
          "evidence": [
            "断板当日下跌 -9.87%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603080",
      "code": "603080",
      "name": "新疆火炬",
      "price": 33.11,
      "changePercent": 10.0,
      "turnoverRate": 14.75228,
      "amount": 674836114.0,
      "floatMarketCapYi": 46.85,
      "totalMarketCapYi": 46.85,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh600391",
      "code": "600391",
      "name": "航发科技",
      "price": 36.75,
      "changePercent": 9.997,
      "turnoverRate": 5.07637,
      "amount": 600840647.0,
      "floatMarketCapYi": 121.32,
      "totalMarketCapYi": 121.32,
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
      "symbol": "sh605577",
      "code": "605577",
      "name": "龙版传媒",
      "price": 17.39,
      "changePercent": 9.994,
      "turnoverRate": 6.81154,
      "amount": 508947202.0,
      "floatMarketCapYi": 77.29,
      "totalMarketCapYi": 77.29,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-10-09",
          "runEnd": "2026-10-13",
          "runLength": 3,
          "breakDate": "2026-10-14",
          "evidence": [
            "断板后两日累计下跌 -12.45%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh601595",
      "code": "601595",
      "name": "上海电影",
      "price": 30.26,
      "changePercent": 9.996,
      "turnoverRate": 3.71299,
      "amount": 487487692.0,
      "floatMarketCapYi": 135.63,
      "totalMarketCapYi": 135.63,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-02-09",
          "runEnd": "2026-02-10",
          "runLength": 2,
          "breakDate": "2026-02-11",
          "evidence": [
            "断板日高开 2.63% 后盘中回落 -11.67%",
            "断板当日下跌 -9.35%",
            "断板后两日累计下跌 -12.18%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-11-10",
          "runEnd": "2026-11-11",
          "runLength": 2,
          "breakDate": "2026-11-12",
          "evidence": [
            "断板当日下跌 -9.99%",
            "断板后两日累计下跌 -12.02%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603232",
      "code": "603232",
      "name": "格尔软件",
      "price": 23.01,
      "changePercent": 9.99,
      "turnoverRate": 9.24085,
      "amount": 480725072.0,
      "floatMarketCapYi": 53.22,
      "totalMarketCapYi": 53.51,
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
      "symbol": "sz002530",
      "code": "002530",
      "name": "金财互联",
      "price": 7.17,
      "changePercent": 9.969,
      "turnoverRate": 9.55824,
      "amount": 475377179.0,
      "floatMarketCapYi": 50.67,
      "totalMarketCapYi": 55.87,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-15",
          "runEnd": "2024-11-18",
          "runLength": 2,
          "breakDate": "2024-11-19",
          "evidence": [
            "断板当日下跌 -10.00%",
            "断板后两日累计下跌 -8.35%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-05",
          "runEnd": "2024-12-10",
          "runLength": 4,
          "breakDate": "2024-12-11",
          "evidence": [
            "断板当日下跌 -10.04%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2025-01-24",
          "runEnd": "2025-01-27",
          "runLength": 2,
          "breakDate": "2025-02-05",
          "evidence": [
            "断板当日下跌 -5.14%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh688489",
      "code": "688489",
      "name": "三未信安",
      "price": 55.8,
      "changePercent": 20.0,
      "turnoverRate": 5.10469,
      "amount": 469922832.0,
      "floatMarketCapYi": 93.9,
      "totalMarketCapYi": 94.62,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 19.5,
      "aKillEvents": [
        {
          "runStart": "2026-12-03",
          "runEnd": "2026-12-04",
          "runLength": 2,
          "breakDate": "2026-12-07",
          "evidence": [
            "断板当日下跌 -5.06%",
            "断板后两日累计下跌 -11.85%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh603051",
      "code": "603051",
      "name": "鹿山新材",
      "price": 35.39,
      "changePercent": 10.009,
      "turnoverRate": 7.65684,
      "amount": 425476121.0,
      "floatMarketCapYi": 57.2,
      "totalMarketCapYi": 57.73,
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
      "symbol": "sh600611",
      "code": "600611",
      "name": "大众交通",
      "price": 4.18,
      "changePercent": 10.0,
      "turnoverRate": 4.68959,
      "amount": 306437102.0,
      "floatMarketCapYi": 65.35,
      "totalMarketCapYi": 98.82,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-05-20",
          "runEnd": "2026-05-22",
          "runLength": 3,
          "breakDate": "2026-05-25",
          "evidence": [
            "断板日高开 7.53% 后盘中回落 -6.85%",
            "断板后两日累计下跌 -9.66%"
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
      "price": 9.72,
      "changePercent": 9.955,
      "turnoverRate": 5.14637,
      "amount": 304090297.0,
      "floatMarketCapYi": 61.19,
      "totalMarketCapYi": 61.78,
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
      "symbol": "sh603777",
      "code": "603777",
      "name": "来伊份",
      "price": 13.19,
      "changePercent": 10.008,
      "turnoverRate": 5.62971,
      "amount": 242856059.0,
      "floatMarketCapYi": 44.11,
      "totalMarketCapYi": 44.11,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh603955",
      "code": "603955",
      "name": "灵动股份",
      "price": 32.52,
      "changePercent": 10.014,
      "turnoverRate": 5.40171,
      "amount": 233395039.0,
      "floatMarketCapYi": 44.14,
      "totalMarketCapYi": 53.3,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-05",
          "runEnd": "2024-11-21",
          "runLength": 13,
          "breakDate": "2024-11-22",
          "evidence": [
            "断板后两日累计下跌 -10.33%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-04-18",
          "runEnd": "2025-04-21",
          "runLength": 2,
          "breakDate": "2025-04-22",
          "evidence": [
            "断板当日下跌 -6.49%",
            "断板后两日累计下跌 -9.33%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz003029",
      "code": "003029",
      "name": "吉大正元",
      "price": 23.67,
      "changePercent": 9.991,
      "turnoverRate": 5.26343,
      "amount": 214900234.0,
      "floatMarketCapYi": 41.56,
      "totalMarketCapYi": 45.83,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-06-23",
          "runEnd": "2025-06-26",
          "runLength": 4,
          "breakDate": "2025-06-27",
          "evidence": [
            "断板当日下跌 -7.67%",
            "断板后两日累计下跌 -8.70%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-15",
          "runEnd": "2026-10-20",
          "runLength": 4,
          "breakDate": "2026-10-21",
          "evidence": [
            "断板日高开 8.12% 后盘中回落 -10.81%",
            "断板后两日累计下跌 -10.94%"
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
      "price": 11.14,
      "changePercent": 9.97,
      "turnoverRate": 3.72469,
      "amount": 185174299.0,
      "floatMarketCapYi": 50.99,
      "totalMarketCapYi": 51.95,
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
      "symbol": "sh600650",
      "code": "600650",
      "name": "锦江在线",
      "price": 10.13,
      "changePercent": 9.989,
      "turnoverRate": 4.13654,
      "amount": 162881504.0,
      "floatMarketCapYi": 39.56,
      "totalMarketCapYi": 55.88,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2024-11-19",
          "runEnd": "2024-11-22",
          "runLength": 4,
          "breakDate": "2024-11-25",
          "evidence": [
            "断板当日下跌 -10.13%",
            "断板后两日累计下跌 -19.23%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh600996",
      "code": "600996",
      "name": "贵广网络",
      "price": 5.63,
      "changePercent": 9.961,
      "turnoverRate": 2.18266,
      "amount": 148559012.0,
      "floatMarketCapYi": 70.19,
      "totalMarketCapYi": 70.19,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-19",
          "runEnd": "2025-09-23",
          "runLength": 3,
          "breakDate": "2025-09-24",
          "evidence": [
            "断板当日下跌 -10.02%",
            "断板后两日累计下跌 -8.09%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-11-20",
          "runEnd": "2025-11-21",
          "runLength": 2,
          "breakDate": "2025-11-24",
          "evidence": [
            "断板日高开 4.84% 后盘中回落 -7.83%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-03-27",
          "runEnd": "2026-03-30",
          "runLength": 2,
          "breakDate": "2026-03-31",
          "evidence": [
            "断板当日下跌 -6.17%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh603956",
      "code": "603956",
      "name": "威派格",
      "price": 7.66,
      "changePercent": 10.057,
      "turnoverRate": 3.42976,
      "amount": 143127732.0,
      "floatMarketCapYi": 43.65,
      "totalMarketCapYi": 43.65,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-02-11",
          "runEnd": "2025-02-18",
          "runLength": 6,
          "breakDate": "2025-02-19",
          "evidence": [
            "断板当日下跌 -9.95%",
            "断板后两日累计下跌 -9.85%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sz002912",
      "code": "002912",
      "name": "中新赛克",
      "price": 23.93,
      "changePercent": 10.023,
      "turnoverRate": 3.7627,
      "amount": 142582931.0,
      "floatMarketCapYi": 38.82,
      "totalMarketCapYi": 40.86,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-09-10",
          "runEnd": "2026-09-15",
          "runLength": 4,
          "breakDate": "2026-09-16",
          "evidence": [
            "断板当日下跌 -9.98%",
            "断板后两日累计下跌 -17.75%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-09-28",
          "runEnd": "2026-09-29",
          "runLength": 2,
          "breakDate": "2026-09-30",
          "evidence": [
            "断板当日下跌 -8.65%",
            "断板后两日累计下跌 -10.89%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "cached"
    },
    {
      "symbol": "sh688622",
      "code": "688622",
      "name": "*ST禾信",
      "price": 121.66,
      "changePercent": 5.097,
      "turnoverRate": 1.62328,
      "amount": 141126033.0,
      "floatMarketCapYi": 85.73,
      "totalMarketCapYi": 102.7,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-10-21",
          "runEnd": "2024-11-08",
          "runLength": 6,
          "breakDate": "2024-11-11",
          "evidence": [
            "断板当日下跌 -5.39%",
            "断板后两日累计下跌 -11.83%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2024-12-05",
          "runEnd": "2024-12-11",
          "runLength": 5,
          "breakDate": "2024-12-12",
          "evidence": [
            "断板当日下跌 -7.60%",
            "断板后两日累计下跌 -14.18%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh605118",
      "code": "605118",
      "name": "力鼎光电",
      "price": 26.63,
      "changePercent": 9.996,
      "turnoverRate": 1.09664,
      "amount": 117958246.0,
      "floatMarketCapYi": 108.88,
      "totalMarketCapYi": 109.51,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sz002482",
      "code": "002482",
      "name": "广田集团",
      "price": 0.97,
      "changePercent": 10.227,
      "turnoverRate": 3.20231,
      "amount": 116273782.0,
      "floatMarketCapYi": 36.31,
      "totalMarketCapYi": 36.38,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh605398",
      "code": "605398",
      "name": "新炬网络",
      "price": 23.03,
      "changePercent": 9.981,
      "turnoverRate": 2.95872,
      "amount": 108773388.0,
      "floatMarketCapYi": 37.47,
      "totalMarketCapYi": 37.47,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-09-10",
          "runEnd": "2025-09-12",
          "runLength": 3,
          "breakDate": "2025-09-15",
          "evidence": [
            "断板当日下跌 -10.01%",
            "断板后两日累计下跌 -11.76%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh600165",
      "code": "600165",
      "name": "宁科生物",
      "price": 2.6,
      "changePercent": 10.169,
      "turnoverRate": 2.89287,
      "amount": 91631819.0,
      "floatMarketCapYi": 32.73,
      "totalMarketCapYi": 42.01,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2026-11-30",
          "runEnd": "2026-12-01",
          "runLength": 2,
          "breakDate": "2026-12-02",
          "evidence": [
            "断板日高开 3.93% 后盘中回落 -5.36%"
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
      "price": 15.51,
      "changePercent": 10.0,
      "turnoverRate": 2.22599,
      "amount": 80987152.0,
      "floatMarketCapYi": 37.58,
      "totalMarketCapYi": 37.58,
      "lookbackDays": 520,
      "boardHeight": 1,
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
      "symbol": "sh603822",
      "code": "603822",
      "name": "ST嘉澳",
      "price": 40.7,
      "changePercent": 5.005,
      "turnoverRate": 2.33819,
      "amount": 71314028.0,
      "floatMarketCapYi": 31.07,
      "totalMarketCapYi": 31.27,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2026-02-24",
          "runEnd": "2026-02-25",
          "runLength": 2,
          "breakDate": "2026-02-26",
          "evidence": [
            "断板当日下跌 -5.01%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-05-19",
          "runEnd": "2026-05-20",
          "runLength": 2,
          "breakDate": "2026-05-21",
          "evidence": [
            "断板当日下跌 -5.01%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-07-02",
          "runEnd": "2026-07-03",
          "runLength": 2,
          "breakDate": "2026-07-06",
          "evidence": [
            "断板后两日累计下跌 -10.43%"
          ],
          "confidence": "high"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sh600340",
      "code": "600340",
      "name": "*ST华幸",
      "price": 1.23,
      "changePercent": 6.034,
      "turnoverRate": 1.46505,
      "amount": 69275189.0,
      "floatMarketCapYi": 47.89,
      "totalMarketCapYi": 47.89,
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
    },
    {
      "symbol": "sz002528",
      "code": "002528",
      "name": "*ST英飞",
      "price": 5.59,
      "changePercent": 4.878,
      "turnoverRate": 1.16745,
      "amount": 67880898.0,
      "floatMarketCapYi": 58.71,
      "totalMarketCapYi": 67.01,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2024-12-31",
          "runEnd": "2025-01-03",
          "runLength": 3,
          "breakDate": "2025-01-06",
          "evidence": [
            "断板日高开 5.08% 后盘中回落 -9.67%",
            "断板当日下跌 -5.08%",
            "断板后两日累计下跌 -8.25%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-04-07",
          "runEnd": "2026-04-13",
          "runLength": 5,
          "breakDate": "2026-04-14",
          "evidence": [
            "断板日高开 4.91% 后盘中回落 -6.93%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-10-13",
          "runEnd": "2026-10-14",
          "runLength": 2,
          "breakDate": "2026-10-15",
          "evidence": [
            "断板当日下跌 -5.17%"
          ],
          "confidence": "medium"
        }
      ],
      "hasSuspectedAKill": true,
      "historySource": "live"
    },
    {
      "symbol": "sz002238",
      "code": "002238",
      "name": "天威视讯",
      "price": 6.05,
      "changePercent": 10.0,
      "turnoverRate": 1.36254,
      "amount": 64415198.0,
      "floatMarketCapYi": 48.55,
      "totalMarketCapYi": 48.55,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 9.5,
      "aKillEvents": [
        {
          "runStart": "2025-03-11",
          "runEnd": "2025-03-12",
          "runLength": 2,
          "breakDate": "2025-03-13",
          "evidence": [
            "断板当日下跌 -9.99%"
          ],
          "confidence": "medium"
        },
        {
          "runStart": "2026-09-22",
          "runEnd": "2026-09-24",
          "runLength": 3,
          "breakDate": "2026-09-28",
          "evidence": [
            "断板当日下跌 -9.96%",
            "断板后两日累计下跌 -10.79%"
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
      "price": 7.09,
      "changePercent": 5.979,
      "turnoverRate": 0.96387,
      "amount": 38956432.0,
      "floatMarketCapYi": 41.59,
      "totalMarketCapYi": 41.59,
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
      "symbol": "sh600581",
      "code": "600581",
      "name": "*ST八钢",
      "price": 2.05,
      "changePercent": 5.67,
      "turnoverRate": 0.91368,
      "amount": 28078398.0,
      "floatMarketCapYi": 31.42,
      "totalMarketCapYi": 31.42,
      "lookbackDays": 520,
      "boardHeight": 1,
      "limitThreshold": 4.5,
      "aKillEvents": [
        {
          "runStart": "2025-07-29",
          "runEnd": "2025-07-30",
          "runLength": 2,
          "breakDate": "2025-07-31",
          "evidence": [
            "断板后两日累计下跌 -9.60%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2025-08-08",
          "runEnd": "2025-08-12",
          "runLength": 3,
          "breakDate": "2025-08-13",
          "evidence": [
            "断板后两日累计下跌 -8.19%"
          ],
          "confidence": "high"
        },
        {
          "runStart": "2026-03-31",
          "runEnd": "2026-04-01",
          "runLength": 2,
          "breakDate": "2026-04-02",
          "evidence": [
            "断板当日下跌 -5.12%",
            "断板后两日累计下跌 -9.90%"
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
      "symbol": "sh603360",
      "code": "603360",
      "name": "百傲化学",
      "price": 13.13,
      "changePercent": 9.966,
      "turnoverRate": 7.84854,
      "amount": 701409529.0,
      "floatMarketCapYi": 92.73,
      "totalMarketCapYi": 92.73,
      "lookbackDays": 520,
      "boardHeight": 2,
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
      "symbol": "sz000573",
      "code": "000573",
      "name": "粤宏远Ａ",
      "price": 5.58,
      "changePercent": 10.059,
      "turnoverRate": 1.44497,
      "amount": 51003019.0,
      "floatMarketCapYi": 35.3,
      "totalMarketCapYi": 35.62,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz000796",
      "code": "000796",
      "name": "凯撒旅业",
      "price": 3.72,
      "changePercent": 10.059,
      "turnoverRate": 1.58323,
      "amount": 78377268.0,
      "floatMarketCapYi": 49.5,
      "totalMarketCapYi": 59.66,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz000888",
      "code": "000888",
      "name": "峨眉山Ａ",
      "price": 16.46,
      "changePercent": 10.027,
      "turnoverRate": 15.33506,
      "amount": 1316279810.0,
      "floatMarketCapYi": 86.73,
      "totalMarketCapYi": 86.73,
      "lookbackDays": 520,
      "boardHeight": 2,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002045",
      "code": "002045",
      "name": "国光电器",
      "price": 14.81,
      "changePercent": 10.03,
      "turnoverRate": 37.75371,
      "amount": 3108515369.0,
      "floatMarketCapYi": 83.21,
      "totalMarketCapYi": 83.3,
      "lookbackDays": 520,
      "boardHeight": 4,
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
      "price": 15.75,
      "changePercent": 9.986,
      "turnoverRate": 3.62016,
      "amount": 350623661.0,
      "floatMarketCapYi": 97.9,
      "totalMarketCapYi": 98.16,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002583",
      "code": "002583",
      "name": "海能达",
      "price": 11.28,
      "changePercent": 10.049,
      "turnoverRate": 1.28049,
      "amount": 185335138.0,
      "floatMarketCapYi": 144.74,
      "totalMarketCapYi": 206.45,
      "lookbackDays": 520,
      "boardHeight": 3,
      "limitThreshold": 9.5,
      "aKillEvents": [],
      "hasSuspectedAKill": false,
      "historySource": "cached"
    },
    {
      "symbol": "sz002724",
      "code": "002724",
      "name": "海洋王",
      "price": 12.75,
      "changePercent": 10.009,
      "turnoverRate": 18.93449,
      "amount": 1330458377.0,
      "floatMarketCapYi": 72.31,
      "totalMarketCapYi": 98.37,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sh600889",
      "code": "600889",
      "name": "*ST京化",
      "price": 15.07,
      "changePercent": 5.754,
      "turnoverRate": 1.56618,
      "amount": 90085952.0,
      "floatMarketCapYi": 58.54,
      "totalMarketCapYi": 88.4,
      "lookbackDays": 520,
      "boardHeight": 3,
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
      "symbol": "sz002501",
      "code": "002501",
      "name": "*ST利源",
      "price": 0.87,
      "changePercent": 10.127,
      "turnoverRate": 1.23629,
      "amount": 37948204.0,
      "floatMarketCapYi": 30.84,
      "totalMarketCapYi": 30.89,
      "lookbackDays": 520,
      "boardHeight": 2,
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
