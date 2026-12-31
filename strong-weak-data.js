window.STRONG_WEAK_DATA = {
  "version": 1,
  "asOf": "2026-12-31",
  "generatedAt": "2026-12-31T10:24:49.618Z",
  "source": "东方财富公开涨停池、炸板池与腾讯前复权日线",
  "methodology": {
    "sessions": 15,
    "rollingSessions": 5,
    "equalWeight": true,
    "minimumSampleCoverage": 0.7,
    "minimumSamples": 5,
    "limitUpPool": "东方财富涨停池（不含 ST）",
    "brokenPool": "东方财富炸板池（不含 ST）",
    "thresholds": {
      "rollingLimitUpPerformancePct": 2,
      "limitUpBrokenRatio": 2,
      "yesterdayBrokenPerformancePct": -1.5
    },
    "notes": [
      "昨日涨停表现、昨日炸板表现均按对应池内个股当日等权涨跌幅计算。",
      "单项样本至少 5 只且覆盖率不低于 70%；关键指标缺失时结论为“待核验”。",
      "“涨停表现长期维持两个点以内”暂以近 5 个交易日均值作为可验证口径。",
      "当日涨停数、当日炸板数采用同一数据源的非 ST 口径。"
    ]
  },
  "current": {
    "date": "2026-12-31",
    "priorDate": "2026-12-30",
    "yesterdayLimitUpPerformance": {
      "value": 2.14,
      "sampleCount": 41,
      "missingCount": 0,
      "expectedCount": 41,
      "coverage": 1,
      "ready": true,
      "upCount": 28,
      "flatCount": 1,
      "downCount": 12
    },
    "yesterdayBrokenPerformance": {
      "value": 0.09,
      "sampleCount": 18,
      "missingCount": 0,
      "expectedCount": 18,
      "coverage": 1,
      "ready": true,
      "upCount": 8,
      "flatCount": 0,
      "downCount": 10
    },
    "limitUpCount": 77,
    "brokenCount": 18,
    "limitUpBrokenRatio": 4.28,
    "dataQuality": {
      "limitUpReady": true,
      "ratioReady": true,
      "brokenReady": true,
      "rollingReady": true,
      "ready": true
    },
    "rollingLimitUpPerformance": 0.85,
    "checks": {
      "limitUpTrend": true,
      "limitUpBrokenRatio": false,
      "brokenPerformance": false
    },
    "riskCount": 1,
    "status": "leaning-strong"
  },
  "history": [
    {
      "date": "2026-12-11",
      "priorDate": "2026-12-10",
      "yesterdayLimitUpPerformance": {
        "value": 2.19,
        "sampleCount": 59,
        "missingCount": 0,
        "upCount": 36,
        "flatCount": 0,
        "downCount": 23,
        "expectedCount": 59,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -1.64,
        "sampleCount": 28,
        "missingCount": 2,
        "upCount": 8,
        "flatCount": 0,
        "downCount": 20,
        "expectedCount": 30,
        "coverage": 0.933,
        "ready": true
      },
      "limitUpCount": 57,
      "brokenCount": 15,
      "limitUpBrokenRatio": 3.8,
      "rollingLimitUpPerformance": null,
      "checks": {
        "limitUpTrend": false,
        "limitUpBrokenRatio": false,
        "brokenPerformance": true
      },
      "riskCount": 1,
      "status": "unknown",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": false,
        "ready": false
      }
    },
    {
      "date": "2026-12-14",
      "priorDate": "2026-12-11",
      "yesterdayLimitUpPerformance": {
        "value": 3.41,
        "sampleCount": 57,
        "missingCount": 0,
        "upCount": 41,
        "flatCount": 0,
        "downCount": 16,
        "expectedCount": 57,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -0.37,
        "sampleCount": 15,
        "missingCount": 0,
        "upCount": 6,
        "flatCount": 0,
        "downCount": 9,
        "expectedCount": 15,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 50,
      "brokenCount": 42,
      "limitUpBrokenRatio": 1.19,
      "rollingLimitUpPerformance": null,
      "checks": {
        "limitUpTrend": false,
        "limitUpBrokenRatio": true,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "unknown",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": false,
        "ready": false
      }
    },
    {
      "date": "2026-12-15",
      "priorDate": "2026-12-14",
      "yesterdayLimitUpPerformance": {
        "value": -0.29,
        "sampleCount": 50,
        "missingCount": 0,
        "upCount": 17,
        "flatCount": 1,
        "downCount": 32,
        "expectedCount": 50,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -1.61,
        "sampleCount": 41,
        "missingCount": 1,
        "upCount": 14,
        "flatCount": 0,
        "downCount": 27,
        "expectedCount": 42,
        "coverage": 0.976,
        "ready": true
      },
      "limitUpCount": 40,
      "brokenCount": 28,
      "limitUpBrokenRatio": 1.43,
      "rollingLimitUpPerformance": null,
      "checks": {
        "limitUpTrend": false,
        "limitUpBrokenRatio": true,
        "brokenPerformance": true
      },
      "riskCount": 2,
      "status": "unknown",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": false,
        "ready": false
      }
    },
    {
      "date": "2026-12-16",
      "priorDate": "2026-12-15",
      "yesterdayLimitUpPerformance": {
        "value": 0.44,
        "sampleCount": 40,
        "missingCount": 0,
        "upCount": 18,
        "flatCount": 0,
        "downCount": 22,
        "expectedCount": 40,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -4.03,
        "sampleCount": 28,
        "missingCount": 0,
        "upCount": 6,
        "flatCount": 0,
        "downCount": 22,
        "expectedCount": 28,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 32,
      "brokenCount": 21,
      "limitUpBrokenRatio": 1.52,
      "rollingLimitUpPerformance": null,
      "checks": {
        "limitUpTrend": false,
        "limitUpBrokenRatio": true,
        "brokenPerformance": true
      },
      "riskCount": 2,
      "status": "unknown",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": false,
        "ready": false
      }
    },
    {
      "date": "2026-12-17",
      "priorDate": "2026-12-16",
      "yesterdayLimitUpPerformance": {
        "value": 2.84,
        "sampleCount": 32,
        "missingCount": 0,
        "upCount": 19,
        "flatCount": 0,
        "downCount": 13,
        "expectedCount": 32,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -0.88,
        "sampleCount": 21,
        "missingCount": 0,
        "upCount": 5,
        "flatCount": 0,
        "downCount": 16,
        "expectedCount": 21,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 48,
      "brokenCount": 27,
      "limitUpBrokenRatio": 1.78,
      "rollingLimitUpPerformance": 1.72,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": true,
        "brokenPerformance": false
      },
      "riskCount": 2,
      "status": "leaning-weak",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-18",
      "priorDate": "2026-12-17",
      "yesterdayLimitUpPerformance": {
        "value": 1.95,
        "sampleCount": 47,
        "missingCount": 1,
        "upCount": 27,
        "flatCount": 0,
        "downCount": 20,
        "expectedCount": 48,
        "coverage": 0.979,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -0.87,
        "sampleCount": 27,
        "missingCount": 0,
        "upCount": 10,
        "flatCount": 0,
        "downCount": 17,
        "expectedCount": 27,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 50,
      "brokenCount": 17,
      "limitUpBrokenRatio": 2.94,
      "rollingLimitUpPerformance": 1.67,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-21",
      "priorDate": "2026-12-18",
      "yesterdayLimitUpPerformance": {
        "value": 3.01,
        "sampleCount": 50,
        "missingCount": 0,
        "upCount": 37,
        "flatCount": 1,
        "downCount": 12,
        "expectedCount": 50,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": 1.47,
        "sampleCount": 17,
        "missingCount": 0,
        "upCount": 10,
        "flatCount": 0,
        "downCount": 7,
        "expectedCount": 17,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 86,
      "brokenCount": 31,
      "limitUpBrokenRatio": 2.77,
      "rollingLimitUpPerformance": 1.59,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-22",
      "priorDate": "2026-12-21",
      "yesterdayLimitUpPerformance": {
        "value": -0.5,
        "sampleCount": 85,
        "missingCount": 1,
        "upCount": 36,
        "flatCount": 0,
        "downCount": 49,
        "expectedCount": 86,
        "coverage": 0.988,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -3.02,
        "sampleCount": 30,
        "missingCount": 1,
        "upCount": 5,
        "flatCount": 1,
        "downCount": 24,
        "expectedCount": 31,
        "coverage": 0.968,
        "ready": true
      },
      "limitUpCount": 32,
      "brokenCount": 28,
      "limitUpBrokenRatio": 1.14,
      "rollingLimitUpPerformance": 1.55,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": true,
        "brokenPerformance": true
      },
      "riskCount": 3,
      "status": "weak",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-23",
      "priorDate": "2026-12-22",
      "yesterdayLimitUpPerformance": {
        "value": 1.48,
        "sampleCount": 32,
        "missingCount": 0,
        "upCount": 19,
        "flatCount": 0,
        "downCount": 13,
        "expectedCount": 32,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -3.08,
        "sampleCount": 28,
        "missingCount": 0,
        "upCount": 4,
        "flatCount": 0,
        "downCount": 24,
        "expectedCount": 28,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 32,
      "brokenCount": 18,
      "limitUpBrokenRatio": 1.78,
      "rollingLimitUpPerformance": 1.76,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": true,
        "brokenPerformance": true
      },
      "riskCount": 3,
      "status": "weak",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-24",
      "priorDate": "2026-12-23",
      "yesterdayLimitUpPerformance": {
        "value": 1.58,
        "sampleCount": 32,
        "missingCount": 0,
        "upCount": 19,
        "flatCount": 0,
        "downCount": 13,
        "expectedCount": 32,
        "coverage": 1,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -0.25,
        "sampleCount": 18,
        "missingCount": 0,
        "upCount": 9,
        "flatCount": 0,
        "downCount": 9,
        "expectedCount": 18,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 62,
      "brokenCount": 23,
      "limitUpBrokenRatio": 2.7,
      "rollingLimitUpPerformance": 1.5,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-25",
      "priorDate": "2026-12-24",
      "yesterdayLimitUpPerformance": {
        "value": -1.38,
        "sampleCount": 59,
        "missingCount": 3,
        "upCount": 22,
        "flatCount": 0,
        "downCount": 37,
        "expectedCount": 62,
        "coverage": 0.952,
        "ready": true
      },
      "yesterdayBrokenPerformance": {
        "value": -4.36,
        "sampleCount": 23,
        "missingCount": 0,
        "upCount": 5,
        "flatCount": 0,
        "downCount": 18,
        "expectedCount": 23,
        "coverage": 1,
        "ready": true
      },
      "limitUpCount": 24,
      "brokenCount": 15,
      "limitUpBrokenRatio": 1.6,
      "rollingLimitUpPerformance": 0.84,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": true,
        "brokenPerformance": true
      },
      "riskCount": 3,
      "status": "weak",
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      }
    },
    {
      "date": "2026-12-28",
      "priorDate": "2026-12-25",
      "yesterdayLimitUpPerformance": {
        "value": 1.89,
        "sampleCount": 24,
        "missingCount": 0,
        "expectedCount": 24,
        "coverage": 1,
        "ready": true,
        "upCount": 16,
        "flatCount": 0,
        "downCount": 8
      },
      "yesterdayBrokenPerformance": {
        "value": -0.96,
        "sampleCount": 15,
        "missingCount": 0,
        "expectedCount": 15,
        "coverage": 1,
        "ready": true,
        "upCount": 6,
        "flatCount": 0,
        "downCount": 9
      },
      "limitUpCount": 44,
      "brokenCount": 16,
      "limitUpBrokenRatio": 2.75,
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      },
      "rollingLimitUpPerformance": 0.61,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong"
    },
    {
      "date": "2026-12-29",
      "priorDate": "2026-12-28",
      "yesterdayLimitUpPerformance": {
        "value": 2.85,
        "sampleCount": 44,
        "missingCount": 0,
        "expectedCount": 44,
        "coverage": 1,
        "ready": true,
        "upCount": 30,
        "flatCount": 1,
        "downCount": 13
      },
      "yesterdayBrokenPerformance": {
        "value": 2.06,
        "sampleCount": 16,
        "missingCount": 0,
        "expectedCount": 16,
        "coverage": 1,
        "ready": true,
        "upCount": 9,
        "flatCount": 0,
        "downCount": 7
      },
      "limitUpCount": 60,
      "brokenCount": 15,
      "limitUpBrokenRatio": 4,
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      },
      "rollingLimitUpPerformance": 1.28,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong"
    },
    {
      "date": "2026-12-30",
      "priorDate": "2026-12-29",
      "yesterdayLimitUpPerformance": {
        "value": -1.25,
        "sampleCount": 60,
        "missingCount": 0,
        "expectedCount": 60,
        "coverage": 1,
        "ready": true,
        "upCount": 20,
        "flatCount": 1,
        "downCount": 39
      },
      "yesterdayBrokenPerformance": {
        "value": -3.6,
        "sampleCount": 15,
        "missingCount": 0,
        "expectedCount": 15,
        "coverage": 1,
        "ready": true,
        "upCount": 4,
        "flatCount": 0,
        "downCount": 11
      },
      "limitUpCount": 41,
      "brokenCount": 18,
      "limitUpBrokenRatio": 2.28,
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      },
      "rollingLimitUpPerformance": 0.74,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": true
      },
      "riskCount": 2,
      "status": "leaning-weak"
    },
    {
      "date": "2026-12-31",
      "priorDate": "2026-12-30",
      "yesterdayLimitUpPerformance": {
        "value": 2.14,
        "sampleCount": 41,
        "missingCount": 0,
        "expectedCount": 41,
        "coverage": 1,
        "ready": true,
        "upCount": 28,
        "flatCount": 1,
        "downCount": 12
      },
      "yesterdayBrokenPerformance": {
        "value": 0.09,
        "sampleCount": 18,
        "missingCount": 0,
        "expectedCount": 18,
        "coverage": 1,
        "ready": true,
        "upCount": 8,
        "flatCount": 0,
        "downCount": 10
      },
      "limitUpCount": 77,
      "brokenCount": 18,
      "limitUpBrokenRatio": 4.28,
      "dataQuality": {
        "limitUpReady": true,
        "ratioReady": true,
        "brokenReady": true,
        "rollingReady": true,
        "ready": true
      },
      "rollingLimitUpPerformance": 0.85,
      "checks": {
        "limitUpTrend": true,
        "limitUpBrokenRatio": false,
        "brokenPerformance": false
      },
      "riskCount": 1,
      "status": "leaning-strong"
    }
  ]
};
