export interface SpeechSeriesMeta {
  globalOrder: number;
  speechId: string;
  topicId: string;
  topicOrder: number;
  partNumber: number;
  totalParts: number;
  title: string;
  estimatedMinutes: number;
  wordCount: number;
  counts: {
    ayat: number;
    ahadith: number;
    aqaid: number;
    masail: number;
    waqiat: number;
  };
}

export const TOTAL_SPEECHES_COUNT = 666;

export const TOPIC_SPEECH_COUNTS: Record<string, number> = {
  "t-001": 3,
  "t-002": 4,
  "t-003": 1,
  "t-004": 1,
  "t-005": 2,
  "t-006": 4,
  "t-007": 3,
  "t-008": 6,
  "t-009": 2,
  "t-010": 2,
  "t-011": 3,
  "t-012": 3,
  "t-013": 1,
  "t-014": 4,
  "t-015": 1,
  "t-016": 3,
  "t-017": 2,
  "t-018": 3,
  "t-019": 3,
  "t-020": 2,
  "t-021": 2,
  "t-022": 2,
  "t-023": 3,
  "t-024": 11,
  "t-025": 3,
  "t-026": 3,
  "t-027": 4,
  "t-028": 2,
  "t-029": 6,
  "t-030": 2,
  "t-031": 2,
  "t-032": 3,
  "t-033": 3,
  "t-034": 3,
  "t-035": 4,
  "t-036": 19,
  "t-037": 3,
  "t-038": 1,
  "t-039": 2,
  "t-040": 2,
  "t-041": 3,
  "t-042": 3,
  "t-043": 2,
  "t-044": 9,
  "t-045": 6,
  "t-046": 2,
  "t-047": 7,
  "t-048": 2,
  "t-049": 4,
  "t-050": 3,
  "t-051": 3,
  "t-052": 1,
  "t-053": 2,
  "t-054": 2,
  "t-055": 3,
  "t-056": 2,
  "t-057": 3,
  "t-058": 3,
  "t-059": 1,
  "t-060": 5,
  "t-061": 6,
  "t-062": 3,
  "t-063": 2,
  "t-064": 3,
  "t-065": 3,
  "t-066": 2,
  "t-067": 8,
  "t-068": 9,
  "t-069": 5,
  "t-070": 10,
  "t-071": 2,
  "t-072": 4,
  "t-073": 4,
  "t-074": 6,
  "t-075": 8,
  "t-076": 9,
  "t-077": 13,
  "t-078": 12,
  "t-079": 9,
  "t-080": 11,
  "t-081": 5,
  "t-082": 13,
  "t-083": 9,
  "t-084": 3,
  "t-085": 9,
  "t-086": 6,
  "t-087": 13,
  "t-088": 16,
  "t-089": 11,
  "t-090": 5,
  "t-091": 9,
  "t-092": 11,
  "t-093": 6,
  "t-094": 10,
  "t-095": 11,
  "t-096": 7,
  "t-097": 9,
  "t-098": 5,
  "t-099": 9,
  "t-100": 2,
  "t-101": 8,
  "t-102": 7,
  "t-103": 8,
  "t-104": 4,
  "t-105": 7,
  "t-106": 3,
  "t-107": 7,
  "t-108": 4,
  "t-109": 4,
  "t-110": 9,
  "t-111": 3,
  "t-112": 12,
  "t-113": 13,
  "t-114": 12,
  "t-115": 7,
  "t-116": 7,
  "t-117": 12,
  "t-118": 13,
  "t-119": 4,
  "t-120": 9,
  "t-121": 5,
  "t-122": 1,
  "t-123": 4,
  "t-124": 3,
  "t-125": 3
};

export const ALL_SPEECHES_META: SpeechSeriesMeta[] = [
  {
    "globalOrder": 1,
    "speechId": "t-001-sp-1",
    "topicId": "t-001",
    "topicOrder": 1,
    "partNumber": 1,
    "totalParts": 3,
    "title": "توحید — ذات و صفاتِ الٰہی — حصہ 1 از 3",
    "estimatedMinutes": 59,
    "wordCount": 3531,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 12,
      "masail": 40,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 2,
    "speechId": "t-001-sp-2",
    "topicId": "t-001",
    "topicOrder": 1,
    "partNumber": 2,
    "totalParts": 3,
    "title": "توحید — ذات و صفاتِ الٰہی — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 3009,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 11,
      "masail": 40,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 3,
    "speechId": "t-001-sp-3",
    "topicId": "t-001",
    "topicOrder": 1,
    "partNumber": 3,
    "totalParts": 3,
    "title": "توحید — ذات و صفاتِ الٰہی — حصہ 3 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4088,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 11,
      "masail": 14,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 4,
    "speechId": "t-002-sp-1",
    "topicId": "t-002",
    "topicOrder": 2,
    "partNumber": 1,
    "totalParts": 4,
    "title": "رسالت و نبوت اور کتبِ سماویہ — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3756,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 15,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 5,
    "speechId": "t-002-sp-2",
    "topicId": "t-002",
    "topicOrder": 2,
    "partNumber": 2,
    "totalParts": 4,
    "title": "رسالت و نبوت اور کتبِ سماویہ — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3703,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 15,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 6,
    "speechId": "t-002-sp-3",
    "topicId": "t-002",
    "topicOrder": 2,
    "partNumber": 3,
    "totalParts": 4,
    "title": "رسالت و نبوت اور کتبِ سماویہ — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3666,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 15,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 7,
    "speechId": "t-002-sp-4",
    "topicId": "t-002",
    "topicOrder": 2,
    "partNumber": 4,
    "totalParts": 4,
    "title": "رسالت و نبوت اور کتبِ سماویہ — حصہ 4 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3934,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 14,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 8,
    "speechId": "t-003-sp-1",
    "topicId": "t-003",
    "topicOrder": 3,
    "partNumber": 1,
    "totalParts": 1,
    "title": "ملائکہ (فرشتے)",
    "estimatedMinutes": 59,
    "wordCount": 3527,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 8,
      "masail": 32,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 9,
    "speechId": "t-004-sp-1",
    "topicId": "t-004",
    "topicOrder": 4,
    "partNumber": 1,
    "totalParts": 1,
    "title": "جن و شیاطین",
    "estimatedMinutes": 39,
    "wordCount": 2329,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 10,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 10,
    "speechId": "t-005-sp-1",
    "topicId": "t-005",
    "topicOrder": 5,
    "partNumber": 1,
    "totalParts": 2,
    "title": "عالمِ برزخ و عذابِ قبر — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3606,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 8,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 11,
    "speechId": "t-005-sp-2",
    "topicId": "t-005",
    "topicOrder": 5,
    "partNumber": 2,
    "totalParts": 2,
    "title": "عالمِ برزخ و عذابِ قبر — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4128,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 8,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 12,
    "speechId": "t-006-sp-1",
    "topicId": "t-006",
    "topicOrder": 6,
    "partNumber": 1,
    "totalParts": 4,
    "title": "حشر و نشر اور علاماتِ قیامت — حصہ 1 از 4",
    "estimatedMinutes": 54,
    "wordCount": 3264,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 5,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 13,
    "speechId": "t-006-sp-2",
    "topicId": "t-006",
    "topicOrder": 6,
    "partNumber": 2,
    "totalParts": 4,
    "title": "حشر و نشر اور علاماتِ قیامت — حصہ 2 از 4",
    "estimatedMinutes": 50,
    "wordCount": 2752,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 4,
      "masail": 17,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 14,
    "speechId": "t-006-sp-3",
    "topicId": "t-006",
    "topicOrder": 6,
    "partNumber": 3,
    "totalParts": 4,
    "title": "حشر و نشر اور علاماتِ قیامت — حصہ 3 از 4",
    "estimatedMinutes": 59,
    "wordCount": 3519,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 5,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 15,
    "speechId": "t-006-sp-4",
    "topicId": "t-006",
    "topicOrder": 6,
    "partNumber": 4,
    "totalParts": 4,
    "title": "حشر و نشر اور علاماتِ قیامت — حصہ 4 از 4",
    "estimatedMinutes": 59,
    "wordCount": 3521,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 4,
      "masail": 26,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 16,
    "speechId": "t-007-sp-1",
    "topicId": "t-007",
    "topicOrder": 7,
    "partNumber": 1,
    "totalParts": 3,
    "title": "جنت و دوزخ — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 5666,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 3,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 17,
    "speechId": "t-007-sp-2",
    "topicId": "t-007",
    "topicOrder": 7,
    "partNumber": 2,
    "totalParts": 3,
    "title": "جنت و دوزخ — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 1901,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 2,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 18,
    "speechId": "t-007-sp-3",
    "topicId": "t-007",
    "topicOrder": 7,
    "partNumber": 3,
    "totalParts": 3,
    "title": "جنت و دوزخ — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2922,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 19,
    "speechId": "t-008-sp-1",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 1,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 1 از 6",
    "estimatedMinutes": 53,
    "wordCount": 3165,
    "counts": {
      "ayat": 2,
      "ahadith": 5,
      "aqaid": 4,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 20,
    "speechId": "t-008-sp-2",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 2,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3650,
    "counts": {
      "ayat": 2,
      "ahadith": 2,
      "aqaid": 3,
      "masail": 3,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 21,
    "speechId": "t-008-sp-3",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 3,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 3 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2838,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 3,
      "masail": 11,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 22,
    "speechId": "t-008-sp-4",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 4,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 4 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3693,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 4,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 23,
    "speechId": "t-008-sp-5",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 5,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 5 از 6",
    "estimatedMinutes": 55,
    "wordCount": 3311,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 3,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 24,
    "speechId": "t-008-sp-6",
    "topicId": "t-008",
    "topicOrder": 8,
    "partNumber": 6,
    "totalParts": 6,
    "title": "ایمان و کفر اور باطل فرقے — حصہ 6 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3789,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 3,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 25,
    "speechId": "t-009-sp-1",
    "topicId": "t-009",
    "topicOrder": 9,
    "partNumber": 1,
    "totalParts": 2,
    "title": "امامت، خلافت اور فضائلِ صحابہ و اہلِ بیت — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3603,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 10,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 26,
    "speechId": "t-009-sp-2",
    "topicId": "t-009",
    "topicOrder": 9,
    "partNumber": 2,
    "totalParts": 2,
    "title": "امامت، خلافت اور فضائلِ صحابہ و اہلِ بیت — حصہ 2 از 2",
    "estimatedMinutes": 51,
    "wordCount": 3035,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 9,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 27,
    "speechId": "t-010-sp-1",
    "topicId": "t-010",
    "topicOrder": 10,
    "partNumber": 1,
    "totalParts": 2,
    "title": "ولایت اور کراماتِ اولیاء — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3612,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 3,
      "masail": 37,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 28,
    "speechId": "t-010-sp-2",
    "topicId": "t-010",
    "topicOrder": 10,
    "partNumber": 2,
    "totalParts": 2,
    "title": "ولایت اور کراماتِ اولیاء — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 3019,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 2,
      "masail": 42,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 29,
    "speechId": "t-011-sp-1",
    "topicId": "t-011",
    "topicOrder": 11,
    "partNumber": 1,
    "totalParts": 3,
    "title": "احکامِ شرعیہ اور مقدمہ طہارت — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4064,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 2,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 30,
    "speechId": "t-011-sp-2",
    "topicId": "t-011",
    "topicOrder": 11,
    "partNumber": 2,
    "totalParts": 3,
    "title": "احکامِ شرعیہ اور مقدمہ طہارت — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2704,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 31,
    "speechId": "t-011-sp-3",
    "topicId": "t-011",
    "topicOrder": 11,
    "partNumber": 3,
    "totalParts": 3,
    "title": "احکامِ شرعیہ اور مقدمہ طہارت — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2428,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 32,
    "speechId": "t-012-sp-1",
    "topicId": "t-012",
    "topicOrder": 12,
    "partNumber": 1,
    "totalParts": 3,
    "title": "وضو کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4292,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 33,
    "speechId": "t-012-sp-2",
    "topicId": "t-012",
    "topicOrder": 12,
    "partNumber": 2,
    "totalParts": 3,
    "title": "وضو کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3848,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 5,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 34,
    "speechId": "t-012-sp-3",
    "topicId": "t-012",
    "topicOrder": 12,
    "partNumber": 3,
    "totalParts": 3,
    "title": "وضو کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2698,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 35,
    "speechId": "t-013-sp-1",
    "topicId": "t-013",
    "topicOrder": 13,
    "partNumber": 1,
    "totalParts": 1,
    "title": "وضو توڑنے والی چیزیں (نواقضِ وضو)",
    "estimatedMinutes": 60,
    "wordCount": 5042,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 77,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 36,
    "speechId": "t-014-sp-1",
    "topicId": "t-014",
    "topicOrder": 14,
    "partNumber": 1,
    "totalParts": 4,
    "title": "غسل کا بیان — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4122,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 37,
    "speechId": "t-014-sp-2",
    "topicId": "t-014",
    "topicOrder": 14,
    "partNumber": 2,
    "totalParts": 4,
    "title": "غسل کا بیان — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4137,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 38,
    "speechId": "t-014-sp-3",
    "topicId": "t-014",
    "topicOrder": 14,
    "partNumber": 3,
    "totalParts": 4,
    "title": "غسل کا بیان — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4308,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 39,
    "speechId": "t-014-sp-4",
    "topicId": "t-014",
    "topicOrder": 14,
    "partNumber": 4,
    "totalParts": 4,
    "title": "غسل کا بیان — حصہ 4 از 4",
    "estimatedMinutes": 50,
    "wordCount": 2402,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 40,
    "speechId": "t-015-sp-1",
    "topicId": "t-015",
    "topicOrder": 15,
    "partNumber": 1,
    "totalParts": 1,
    "title": "پانی، کنویں اور جھوٹے کے احکام",
    "estimatedMinutes": 60,
    "wordCount": 3682,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 46,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 41,
    "speechId": "t-016-sp-1",
    "topicId": "t-016",
    "topicOrder": 16,
    "partNumber": 1,
    "totalParts": 3,
    "title": "تیمم کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3492,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 9,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 42,
    "speechId": "t-016-sp-2",
    "topicId": "t-016",
    "topicOrder": 16,
    "partNumber": 2,
    "totalParts": 3,
    "title": "تیمم کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4099,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 43,
    "speechId": "t-016-sp-3",
    "topicId": "t-016",
    "topicOrder": 16,
    "partNumber": 3,
    "totalParts": 3,
    "title": "تیمم کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 55,
    "wordCount": 3304,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 44,
    "speechId": "t-017-sp-1",
    "topicId": "t-017",
    "topicOrder": 17,
    "partNumber": 1,
    "totalParts": 2,
    "title": "موزوں اور پٹی (جبیرہ) پر مسح — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3952,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 45,
    "speechId": "t-017-sp-2",
    "topicId": "t-017",
    "topicOrder": 17,
    "partNumber": 2,
    "totalParts": 2,
    "title": "موزوں اور پٹی (جبیرہ) پر مسح — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2213,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 46,
    "speechId": "t-018-sp-1",
    "topicId": "t-018",
    "topicOrder": 18,
    "partNumber": 1,
    "totalParts": 3,
    "title": "حیض، نفاس، استحاضہ اور معذور — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3968,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 47,
    "speechId": "t-018-sp-2",
    "topicId": "t-018",
    "topicOrder": 18,
    "partNumber": 2,
    "totalParts": 3,
    "title": "حیض، نفاس، استحاضہ اور معذور — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2571,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 48,
    "speechId": "t-018-sp-3",
    "topicId": "t-018",
    "topicOrder": 18,
    "partNumber": 3,
    "totalParts": 3,
    "title": "حیض، نفاس، استحاضہ اور معذور — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2829,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 33,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 49,
    "speechId": "t-019-sp-1",
    "topicId": "t-019",
    "topicOrder": 19,
    "partNumber": 1,
    "totalParts": 3,
    "title": "نجاستوں اور اُن کو پاک کرنے کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4425,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 50,
    "speechId": "t-019-sp-2",
    "topicId": "t-019",
    "topicOrder": 19,
    "partNumber": 2,
    "totalParts": 3,
    "title": "نجاستوں اور اُن کو پاک کرنے کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3841,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 51,
    "speechId": "t-019-sp-3",
    "topicId": "t-019",
    "topicOrder": 19,
    "partNumber": 3,
    "totalParts": 3,
    "title": "نجاستوں اور اُن کو پاک کرنے کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2615,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 52,
    "speechId": "t-020-sp-1",
    "topicId": "t-020",
    "topicOrder": 20,
    "partNumber": 1,
    "totalParts": 2,
    "title": "استنجا اور قضائے حاجت کے آداب — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4936,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 8,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 53,
    "speechId": "t-020-sp-2",
    "topicId": "t-020",
    "topicOrder": 20,
    "partNumber": 2,
    "totalParts": 2,
    "title": "استنجا اور قضائے حاجت کے آداب — حصہ 2 از 2",
    "estimatedMinutes": 59,
    "wordCount": 3510,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 54,
    "speechId": "t-021-sp-1",
    "topicId": "t-021",
    "topicOrder": 21,
    "partNumber": 1,
    "totalParts": 2,
    "title": "نماز کی فرضیت و فضیلت — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4664,
    "counts": {
      "ayat": 4,
      "ahadith": 27,
      "aqaid": 5,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 55,
    "speechId": "t-021-sp-2",
    "topicId": "t-021",
    "topicOrder": 21,
    "partNumber": 2,
    "totalParts": 2,
    "title": "نماز کی فرضیت و فضیلت — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4051,
    "counts": {
      "ayat": 3,
      "ahadith": 21,
      "aqaid": 4,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 56,
    "speechId": "t-022-sp-1",
    "topicId": "t-022",
    "topicOrder": 22,
    "partNumber": 1,
    "totalParts": 2,
    "title": "نماز کے اوقات اور مکروہ اوقات — حصہ 1 از 2",
    "estimatedMinutes": 53,
    "wordCount": 3202,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 2,
      "masail": 18,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 57,
    "speechId": "t-022-sp-2",
    "topicId": "t-022",
    "topicOrder": 22,
    "partNumber": 2,
    "totalParts": 2,
    "title": "نماز کے اوقات اور مکروہ اوقات — حصہ 2 از 2",
    "estimatedMinutes": 55,
    "wordCount": 3304,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 58,
    "speechId": "t-023-sp-1",
    "topicId": "t-023",
    "topicOrder": 23,
    "partNumber": 1,
    "totalParts": 3,
    "title": "اذان و اقامت کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3632,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 59,
    "speechId": "t-023-sp-2",
    "topicId": "t-023",
    "topicOrder": 23,
    "partNumber": 2,
    "totalParts": 3,
    "title": "اذان و اقامت کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 56,
    "wordCount": 3367,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 1,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 60,
    "speechId": "t-023-sp-3",
    "topicId": "t-023",
    "topicOrder": 23,
    "partNumber": 3,
    "totalParts": 3,
    "title": "اذان و اقامت کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 52,
    "wordCount": 3105,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 61,
    "speechId": "t-024-sp-1",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 1,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 1 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4319,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 62,
    "speechId": "t-024-sp-2",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 2,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 2 از 11",
    "estimatedMinutes": 54,
    "wordCount": 3266,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 63,
    "speechId": "t-024-sp-3",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 3,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 3 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3665,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 64,
    "speechId": "t-024-sp-4",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 4,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 4 از 11",
    "estimatedMinutes": 51,
    "wordCount": 3066,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 65,
    "speechId": "t-024-sp-5",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 5,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 5 از 11",
    "estimatedMinutes": 55,
    "wordCount": 3319,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 66,
    "speechId": "t-024-sp-6",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 6,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 6 از 11",
    "estimatedMinutes": 58,
    "wordCount": 3492,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 67,
    "speechId": "t-024-sp-7",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 7,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 7 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3707,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 68,
    "speechId": "t-024-sp-8",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 8,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 8 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2965,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 69,
    "speechId": "t-024-sp-9",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 9,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 9 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3781,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 70,
    "speechId": "t-024-sp-10",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 10,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 10 از 11",
    "estimatedMinutes": 51,
    "wordCount": 3053,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 27,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 71,
    "speechId": "t-024-sp-11",
    "topicId": "t-024",
    "topicOrder": 24,
    "partNumber": 11,
    "totalParts": 11,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ — حصہ 11 از 11",
    "estimatedMinutes": 51,
    "wordCount": 3087,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 72,
    "speechId": "t-025-sp-1",
    "topicId": "t-025",
    "topicOrder": 25,
    "partNumber": 1,
    "totalParts": 3,
    "title": "قرآنِ مجید پڑھنے اور قراءت میں غلطی — حصہ 1 از 3",
    "estimatedMinutes": 53,
    "wordCount": 3205,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 73,
    "speechId": "t-025-sp-2",
    "topicId": "t-025",
    "topicOrder": 25,
    "partNumber": 2,
    "totalParts": 3,
    "title": "قرآنِ مجید پڑھنے اور قراءت میں غلطی — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3580,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 74,
    "speechId": "t-025-sp-3",
    "topicId": "t-025",
    "topicOrder": 25,
    "partNumber": 3,
    "totalParts": 3,
    "title": "قرآنِ مجید پڑھنے اور قراءت میں غلطی — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2549,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 75,
    "speechId": "t-026-sp-1",
    "topicId": "t-026",
    "topicOrder": 26,
    "partNumber": 1,
    "totalParts": 3,
    "title": "امامت کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 59,
    "wordCount": 3519,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 76,
    "speechId": "t-026-sp-2",
    "topicId": "t-026",
    "topicOrder": 26,
    "partNumber": 2,
    "totalParts": 3,
    "title": "امامت کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 55,
    "wordCount": 3301,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 77,
    "speechId": "t-026-sp-3",
    "topicId": "t-026",
    "topicOrder": 26,
    "partNumber": 3,
    "totalParts": 3,
    "title": "امامت کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 51,
    "wordCount": 3054,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 78,
    "speechId": "t-027-sp-1",
    "topicId": "t-027",
    "topicOrder": 27,
    "partNumber": 1,
    "totalParts": 4,
    "title": "جماعت کا بیان — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3969,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 2,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 79,
    "speechId": "t-027-sp-2",
    "topicId": "t-027",
    "topicOrder": 27,
    "partNumber": 2,
    "totalParts": 4,
    "title": "جماعت کا بیان — حصہ 2 از 4",
    "estimatedMinutes": 55,
    "wordCount": 3316,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 80,
    "speechId": "t-027-sp-3",
    "topicId": "t-027",
    "topicOrder": 27,
    "partNumber": 3,
    "totalParts": 4,
    "title": "جماعت کا بیان — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3616,
    "counts": {
      "ayat": 0,
      "ahadith": 13,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 81,
    "speechId": "t-027-sp-4",
    "topicId": "t-027",
    "topicOrder": 27,
    "partNumber": 4,
    "totalParts": 4,
    "title": "جماعت کا بیان — حصہ 4 از 4",
    "estimatedMinutes": 55,
    "wordCount": 3277,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 82,
    "speechId": "t-028-sp-1",
    "topicId": "t-028",
    "topicOrder": 28,
    "partNumber": 1,
    "totalParts": 2,
    "title": "نماز میں بے وضو ہونا اور خلیفہ بنانا — حصہ 1 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2939,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 83,
    "speechId": "t-028-sp-2",
    "topicId": "t-028",
    "topicOrder": 28,
    "partNumber": 2,
    "totalParts": 2,
    "title": "نماز میں بے وضو ہونا اور خلیفہ بنانا — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2689,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 84,
    "speechId": "t-029-sp-1",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 1,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3777,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 85,
    "speechId": "t-029-sp-2",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 2,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3773,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 86,
    "speechId": "t-029-sp-3",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 3,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 3 از 6",
    "estimatedMinutes": 57,
    "wordCount": 3439,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 87,
    "speechId": "t-029-sp-4",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 4,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 4 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3872,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 88,
    "speechId": "t-029-sp-5",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 5,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 5 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3932,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 89,
    "speechId": "t-029-sp-6",
    "topicId": "t-029",
    "topicOrder": 29,
    "partNumber": 6,
    "totalParts": 6,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات — حصہ 6 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3594,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 90,
    "speechId": "t-030-sp-1",
    "topicId": "t-030",
    "topicOrder": 30,
    "partNumber": 1,
    "totalParts": 2,
    "title": "احکامِ مسجد — حصہ 1 از 2",
    "estimatedMinutes": 56,
    "wordCount": 3354,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 3,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 91,
    "speechId": "t-030-sp-2",
    "topicId": "t-030",
    "topicOrder": 30,
    "partNumber": 2,
    "totalParts": 2,
    "title": "احکامِ مسجد — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2945,
    "counts": {
      "ayat": 1,
      "ahadith": 14,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 92,
    "speechId": "t-031-sp-1",
    "topicId": "t-031",
    "topicOrder": 31,
    "partNumber": 1,
    "totalParts": 2,
    "title": "وتر، سنن، نوافل اور تراویح — حصہ 1 از 2",
    "estimatedMinutes": 51,
    "wordCount": 3041,
    "counts": {
      "ayat": 2,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 93,
    "speechId": "t-031-sp-2",
    "topicId": "t-031",
    "topicOrder": 31,
    "partNumber": 2,
    "totalParts": 2,
    "title": "وتر، سنن، نوافل اور تراویح — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2842,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 43,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 94,
    "speechId": "t-032-sp-1",
    "topicId": "t-032",
    "topicOrder": 32,
    "partNumber": 1,
    "totalParts": 3,
    "title": "سجدۂ سہو، سجدۂ تلاوت اور قضا نمازیں — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3844,
    "counts": {
      "ayat": 5,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 95,
    "speechId": "t-032-sp-2",
    "topicId": "t-032",
    "topicOrder": 32,
    "partNumber": 2,
    "totalParts": 3,
    "title": "سجدۂ سہو، سجدۂ تلاوت اور قضا نمازیں — حصہ 2 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3504,
    "counts": {
      "ayat": 5,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 96,
    "speechId": "t-032-sp-3",
    "topicId": "t-032",
    "topicOrder": 32,
    "partNumber": 3,
    "totalParts": 3,
    "title": "سجدۂ سہو، سجدۂ تلاوت اور قضا نمازیں — حصہ 3 از 3",
    "estimatedMinutes": 51,
    "wordCount": 3066,
    "counts": {
      "ayat": 4,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 97,
    "speechId": "t-033-sp-1",
    "topicId": "t-033",
    "topicOrder": 33,
    "partNumber": 1,
    "totalParts": 3,
    "title": "مسافر اور مریض کی نماز — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3873,
    "counts": {
      "ayat": 1,
      "ahadith": 15,
      "aqaid": 3,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 98,
    "speechId": "t-033-sp-2",
    "topicId": "t-033",
    "topicOrder": 33,
    "partNumber": 2,
    "totalParts": 3,
    "title": "مسافر اور مریض کی نماز — حصہ 2 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3405,
    "counts": {
      "ayat": 1,
      "ahadith": 12,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 99,
    "speechId": "t-033-sp-3",
    "topicId": "t-033",
    "topicOrder": 33,
    "partNumber": 3,
    "totalParts": 3,
    "title": "مسافر اور مریض کی نماز — حصہ 3 از 3",
    "estimatedMinutes": 59,
    "wordCount": 3564,
    "counts": {
      "ayat": 0,
      "ahadith": 12,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 100,
    "speechId": "t-034-sp-1",
    "topicId": "t-034",
    "topicOrder": 34,
    "partNumber": 1,
    "totalParts": 3,
    "title": "جمعہ، عیدین، نمازِ خوف و استسقاء — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3971,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 5,
      "masail": 13,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 101,
    "speechId": "t-034-sp-2",
    "topicId": "t-034",
    "topicOrder": 34,
    "partNumber": 2,
    "totalParts": 3,
    "title": "جمعہ، عیدین، نمازِ خوف و استسقاء — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3926,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 5,
      "masail": 34,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 102,
    "speechId": "t-034-sp-3",
    "topicId": "t-034",
    "topicOrder": 34,
    "partNumber": 3,
    "totalParts": 3,
    "title": "جمعہ، عیدین، نمازِ خوف و استسقاء — حصہ 3 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3396,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 5,
      "masail": 44,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 103,
    "speechId": "t-035-sp-1",
    "topicId": "t-035",
    "topicOrder": 35,
    "partNumber": 1,
    "totalParts": 4,
    "title": "بیماری، عیادت، جنازہ، کفن اور تدفین — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3625,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 9,
      "waqiat": 6
    }
  },
  {
    "globalOrder": 104,
    "speechId": "t-035-sp-2",
    "topicId": "t-035",
    "topicOrder": 35,
    "partNumber": 2,
    "totalParts": 4,
    "title": "بیماری، عیادت، جنازہ، کفن اور تدفین — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3659,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 24,
      "waqiat": 5
    }
  },
  {
    "globalOrder": 105,
    "speechId": "t-035-sp-3",
    "topicId": "t-035",
    "topicOrder": 35,
    "partNumber": 3,
    "totalParts": 4,
    "title": "بیماری، عیادت، جنازہ، کفن اور تدفین — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3673,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 5
    }
  },
  {
    "globalOrder": 106,
    "speechId": "t-035-sp-4",
    "topicId": "t-035",
    "topicOrder": 35,
    "partNumber": 4,
    "totalParts": 4,
    "title": "بیماری، عیادت، جنازہ، کفن اور تدفین — حصہ 4 از 4",
    "estimatedMinutes": 57,
    "wordCount": 3390,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 32,
      "waqiat": 5
    }
  },
  {
    "globalOrder": 107,
    "speechId": "t-036-sp-1",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 1,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 1 از 19",
    "estimatedMinutes": 60,
    "wordCount": 3647,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 108,
    "speechId": "t-036-sp-2",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 2,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 2 از 19",
    "estimatedMinutes": 57,
    "wordCount": 3404,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 109,
    "speechId": "t-036-sp-3",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 3,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 3 از 19",
    "estimatedMinutes": 60,
    "wordCount": 3950,
    "counts": {
      "ayat": 1,
      "ahadith": 12,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 110,
    "speechId": "t-036-sp-4",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 4,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 4 از 19",
    "estimatedMinutes": 60,
    "wordCount": 3604,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 111,
    "speechId": "t-036-sp-5",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 5,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 5 از 19",
    "estimatedMinutes": 55,
    "wordCount": 3311,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 112,
    "speechId": "t-036-sp-6",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 6,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 6 از 19",
    "estimatedMinutes": 58,
    "wordCount": 3484,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 113,
    "speechId": "t-036-sp-7",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 7,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 7 از 19",
    "estimatedMinutes": 59,
    "wordCount": 3532,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 114,
    "speechId": "t-036-sp-8",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 8,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 8 از 19",
    "estimatedMinutes": 59,
    "wordCount": 3516,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 115,
    "speechId": "t-036-sp-9",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 9,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 9 از 19",
    "estimatedMinutes": 59,
    "wordCount": 3560,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 2,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 116,
    "speechId": "t-036-sp-10",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 10,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 10 از 19",
    "estimatedMinutes": 60,
    "wordCount": 3865,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 6,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 117,
    "speechId": "t-036-sp-11",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 11,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 11 از 19",
    "estimatedMinutes": 56,
    "wordCount": 3354,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 118,
    "speechId": "t-036-sp-12",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 12,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 12 از 19",
    "estimatedMinutes": 55,
    "wordCount": 3315,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 2,
      "masail": 13,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 119,
    "speechId": "t-036-sp-13",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 13,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 13 از 19",
    "estimatedMinutes": 58,
    "wordCount": 3493,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 120,
    "speechId": "t-036-sp-14",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 14,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 14 از 19",
    "estimatedMinutes": 60,
    "wordCount": 4190,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 121,
    "speechId": "t-036-sp-15",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 15,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 15 از 19",
    "estimatedMinutes": 59,
    "wordCount": 3534,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 122,
    "speechId": "t-036-sp-16",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 16,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 16 از 19",
    "estimatedMinutes": 58,
    "wordCount": 3492,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 123,
    "speechId": "t-036-sp-17",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 17,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 17 از 19",
    "estimatedMinutes": 54,
    "wordCount": 3257,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 2,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 124,
    "speechId": "t-036-sp-18",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 18,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 18 از 19",
    "estimatedMinutes": 59,
    "wordCount": 3558,
    "counts": {
      "ayat": 1,
      "ahadith": 12,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 125,
    "speechId": "t-036-sp-19",
    "topicId": "t-036",
    "topicOrder": 36,
    "partNumber": 19,
    "totalParts": 19,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ — حصہ 19 از 19",
    "estimatedMinutes": 53,
    "wordCount": 3205,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 126,
    "speechId": "t-037-sp-1",
    "topicId": "t-037",
    "topicOrder": 37,
    "partNumber": 1,
    "totalParts": 3,
    "title": "مصارفِ زکوٰۃ — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3827,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 127,
    "speechId": "t-037-sp-2",
    "topicId": "t-037",
    "topicOrder": 37,
    "partNumber": 2,
    "totalParts": 3,
    "title": "مصارفِ زکوٰۃ — حصہ 2 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3483,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 128,
    "speechId": "t-037-sp-3",
    "topicId": "t-037",
    "topicOrder": 37,
    "partNumber": 3,
    "totalParts": 3,
    "title": "مصارفِ زکوٰۃ — حصہ 3 از 3",
    "estimatedMinutes": 56,
    "wordCount": 3347,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 34,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 129,
    "speechId": "t-038-sp-1",
    "topicId": "t-038",
    "topicOrder": 38,
    "partNumber": 1,
    "totalParts": 1,
    "title": "صدقۂ فطر اور عشر",
    "estimatedMinutes": 57,
    "wordCount": 3424,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 34,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 130,
    "speechId": "t-039-sp-1",
    "topicId": "t-039",
    "topicOrder": 39,
    "partNumber": 1,
    "totalParts": 2,
    "title": "روزہ کی فرضیت، اقسام اور نیت — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4182,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 131,
    "speechId": "t-039-sp-2",
    "topicId": "t-039",
    "topicOrder": 39,
    "partNumber": 2,
    "totalParts": 2,
    "title": "روزہ کی فرضیت، اقسام اور نیت — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3856,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 41,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 132,
    "speechId": "t-040-sp-1",
    "topicId": "t-040",
    "topicOrder": 40,
    "partNumber": 1,
    "totalParts": 2,
    "title": "رویتِ ہلال کا بیان — حصہ 1 از 2",
    "estimatedMinutes": 54,
    "wordCount": 3231,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 133,
    "speechId": "t-040-sp-2",
    "topicId": "t-040",
    "topicOrder": 40,
    "partNumber": 2,
    "totalParts": 2,
    "title": "رویتِ ہلال کا بیان — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2864,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 134,
    "speechId": "t-041-sp-1",
    "topicId": "t-041",
    "topicOrder": 41,
    "partNumber": 1,
    "totalParts": 3,
    "title": "مفسداتِ روزہ، کفارہ اور اعتکاف — حصہ 1 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3499,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 32,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 135,
    "speechId": "t-041-sp-2",
    "topicId": "t-041",
    "topicOrder": 41,
    "partNumber": 2,
    "totalParts": 3,
    "title": "مفسداتِ روزہ، کفارہ اور اعتکاف — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2945,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 136,
    "speechId": "t-041-sp-3",
    "topicId": "t-041",
    "topicOrder": 41,
    "partNumber": 3,
    "totalParts": 3,
    "title": "مفسداتِ روزہ، کفارہ اور اعتکاف — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2943,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 137,
    "speechId": "t-042-sp-1",
    "topicId": "t-042",
    "topicOrder": 42,
    "partNumber": 1,
    "totalParts": 3,
    "title": "حج کی فرضیت اور شرائط — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3912,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 138,
    "speechId": "t-042-sp-2",
    "topicId": "t-042",
    "topicOrder": 42,
    "partNumber": 2,
    "totalParts": 3,
    "title": "حج کی فرضیت اور شرائط — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4840,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 139,
    "speechId": "t-042-sp-3",
    "topicId": "t-042",
    "topicOrder": 42,
    "partNumber": 3,
    "totalParts": 3,
    "title": "حج کی فرضیت اور شرائط — حصہ 3 از 3",
    "estimatedMinutes": 51,
    "wordCount": 3088,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 13,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 140,
    "speechId": "t-043-sp-1",
    "topicId": "t-043",
    "topicOrder": 43,
    "partNumber": 1,
    "totalParts": 2,
    "title": "آدابِ سفر اور مقدماتِ حج — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 5761,
    "counts": {
      "ayat": 2,
      "ahadith": 2,
      "aqaid": 2,
      "masail": 2,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 141,
    "speechId": "t-043-sp-2",
    "topicId": "t-043",
    "topicOrder": 43,
    "partNumber": 2,
    "totalParts": 2,
    "title": "آدابِ سفر اور مقدماتِ حج — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2279,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 142,
    "speechId": "t-044-sp-1",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 1,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4542,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 143,
    "speechId": "t-044-sp-2",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 2,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 2 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3380,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 144,
    "speechId": "t-044-sp-3",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 3,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 3 از 9",
    "estimatedMinutes": 51,
    "wordCount": 3034,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 145,
    "speechId": "t-044-sp-4",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 4,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4077,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 146,
    "speechId": "t-044-sp-5",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 5,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 5 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3716,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 9,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 147,
    "speechId": "t-044-sp-6",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 6,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 6 از 9",
    "estimatedMinutes": 58,
    "wordCount": 3472,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 148,
    "speechId": "t-044-sp-7",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 7,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4272,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 2,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 149,
    "speechId": "t-044-sp-8",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 8,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 8 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3760,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 150,
    "speechId": "t-044-sp-9",
    "topicId": "t-044",
    "topicOrder": 44,
    "partNumber": 9,
    "totalParts": 9,
    "title": "میقات اور احرام کا بیان — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2113,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 9,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 151,
    "speechId": "t-045-sp-1",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 1,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3778,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 152,
    "speechId": "t-045-sp-2",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 2,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3664,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 153,
    "speechId": "t-045-sp-3",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 3,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 3 از 6",
    "estimatedMinutes": 59,
    "wordCount": 3536,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 154,
    "speechId": "t-045-sp-4",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 4,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 4 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3872,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 155,
    "speechId": "t-045-sp-5",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 5,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 5 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2571,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 156,
    "speechId": "t-045-sp-6",
    "topicId": "t-045",
    "topicOrder": 45,
    "partNumber": 6,
    "totalParts": 6,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ — حصہ 6 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2868,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 157,
    "speechId": "t-046-sp-1",
    "topicId": "t-046",
    "topicOrder": 46,
    "partNumber": 1,
    "totalParts": 2,
    "title": "قِران اور تمتع کا بیان — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3877,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 158,
    "speechId": "t-046-sp-2",
    "topicId": "t-046",
    "topicOrder": 46,
    "partNumber": 2,
    "totalParts": 2,
    "title": "قِران اور تمتع کا بیان — حصہ 2 از 2",
    "estimatedMinutes": 50,
    "wordCount": 2445,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 159,
    "speechId": "t-047-sp-1",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 1,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 1 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4391,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 160,
    "speechId": "t-047-sp-2",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 2,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 2 از 7",
    "estimatedMinutes": 52,
    "wordCount": 3131,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 161,
    "speechId": "t-047-sp-3",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 3,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 3 از 7",
    "estimatedMinutes": 54,
    "wordCount": 3250,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 162,
    "speechId": "t-047-sp-4",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 4,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 4 از 7",
    "estimatedMinutes": 58,
    "wordCount": 3490,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 163,
    "speechId": "t-047-sp-5",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 5,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 5 از 7",
    "estimatedMinutes": 53,
    "wordCount": 3176,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 32,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 164,
    "speechId": "t-047-sp-6",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 6,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 6 از 7",
    "estimatedMinutes": 55,
    "wordCount": 3286,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 35,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 165,
    "speechId": "t-047-sp-7",
    "topicId": "t-047",
    "topicOrder": 47,
    "partNumber": 7,
    "totalParts": 7,
    "title": "جنایاتِ احرام اور اُن کے کفارے — حصہ 7 از 7",
    "estimatedMinutes": 51,
    "wordCount": 3084,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 166,
    "speechId": "t-048-sp-1",
    "topicId": "t-048",
    "topicOrder": 48,
    "partNumber": 1,
    "totalParts": 2,
    "title": "حج فوت ہونا اور حجِ بدل — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4145,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 167,
    "speechId": "t-048-sp-2",
    "topicId": "t-048",
    "topicOrder": 48,
    "partNumber": 2,
    "totalParts": 2,
    "title": "حج فوت ہونا اور حجِ بدل — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3990,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 33,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 168,
    "speechId": "t-049-sp-1",
    "topicId": "t-049",
    "topicOrder": 49,
    "partNumber": 1,
    "totalParts": 4,
    "title": "ہدی، منتِ حج اور حاضریِ مدینہ منورہ — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3915,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 4,
      "masail": 9,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 169,
    "speechId": "t-049-sp-2",
    "topicId": "t-049",
    "topicOrder": 49,
    "partNumber": 2,
    "totalParts": 4,
    "title": "ہدی، منتِ حج اور حاضریِ مدینہ منورہ — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3676,
    "counts": {
      "ayat": 0,
      "ahadith": 13,
      "aqaid": 3,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 170,
    "speechId": "t-049-sp-3",
    "topicId": "t-049",
    "topicOrder": 49,
    "partNumber": 3,
    "totalParts": 4,
    "title": "ہدی، منتِ حج اور حاضریِ مدینہ منورہ — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4206,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 3,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 171,
    "speechId": "t-049-sp-4",
    "topicId": "t-049",
    "topicOrder": 49,
    "partNumber": 4,
    "totalParts": 4,
    "title": "ہدی، منتِ حج اور حاضریِ مدینہ منورہ — حصہ 4 از 4",
    "estimatedMinutes": 53,
    "wordCount": 3157,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 3,
      "masail": 4,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 172,
    "speechId": "t-050-sp-1",
    "topicId": "t-050",
    "topicOrder": 50,
    "partNumber": 1,
    "totalParts": 3,
    "title": "نکاح کی فضیلت اور ایجاب و قبول — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3960,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 25,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 173,
    "speechId": "t-050-sp-2",
    "topicId": "t-050",
    "topicOrder": 50,
    "partNumber": 2,
    "totalParts": 3,
    "title": "نکاح کی فضیلت اور ایجاب و قبول — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3819,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 174,
    "speechId": "t-050-sp-3",
    "topicId": "t-050",
    "topicOrder": 50,
    "partNumber": 3,
    "totalParts": 3,
    "title": "نکاح کی فضیلت اور ایجاب و قبول — حصہ 3 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3439,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 175,
    "speechId": "t-051-sp-1",
    "topicId": "t-051",
    "topicOrder": 51,
    "partNumber": 1,
    "totalParts": 3,
    "title": "محرمات کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3494,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 176,
    "speechId": "t-051-sp-2",
    "topicId": "t-051",
    "topicOrder": 51,
    "partNumber": 2,
    "totalParts": 3,
    "title": "محرمات کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 56,
    "wordCount": 3366,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 177,
    "speechId": "t-051-sp-3",
    "topicId": "t-051",
    "topicOrder": 51,
    "partNumber": 3,
    "totalParts": 3,
    "title": "محرمات کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2892,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 42,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 178,
    "speechId": "t-052-sp-1",
    "topicId": "t-052",
    "topicOrder": 52,
    "partNumber": 1,
    "totalParts": 1,
    "title": "رضاعت (دودھ کا رشتہ)",
    "estimatedMinutes": 60,
    "wordCount": 4027,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 53,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 179,
    "speechId": "t-053-sp-1",
    "topicId": "t-053",
    "topicOrder": 53,
    "partNumber": 1,
    "totalParts": 2,
    "title": "ولی کا بیان — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4059,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 180,
    "speechId": "t-053-sp-2",
    "topicId": "t-053",
    "topicOrder": 53,
    "partNumber": 2,
    "totalParts": 2,
    "title": "ولی کا بیان — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3933,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 35,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 181,
    "speechId": "t-054-sp-1",
    "topicId": "t-054",
    "topicOrder": 54,
    "partNumber": 1,
    "totalParts": 2,
    "title": "کفو اور نکاح کی وکالت — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3858,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 182,
    "speechId": "t-054-sp-2",
    "topicId": "t-054",
    "topicOrder": 54,
    "partNumber": 2,
    "totalParts": 2,
    "title": "کفو اور نکاح کی وکالت — حصہ 2 از 2",
    "estimatedMinutes": 55,
    "wordCount": 3297,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 183,
    "speechId": "t-055-sp-1",
    "topicId": "t-055",
    "topicOrder": 55,
    "partNumber": 1,
    "totalParts": 3,
    "title": "مہر کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4369,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 184,
    "speechId": "t-055-sp-2",
    "topicId": "t-055",
    "topicOrder": 55,
    "partNumber": 2,
    "totalParts": 3,
    "title": "مہر کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4257,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 185,
    "speechId": "t-055-sp-3",
    "topicId": "t-055",
    "topicOrder": 55,
    "partNumber": 3,
    "totalParts": 3,
    "title": "مہر کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 55,
    "wordCount": 3272,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 186,
    "speechId": "t-056-sp-1",
    "topicId": "t-056",
    "topicOrder": 56,
    "partNumber": 1,
    "totalParts": 2,
    "title": "لونڈی غلام اور کافر کا نکاح — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4185,
    "counts": {
      "ayat": 2,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 36,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 187,
    "speechId": "t-056-sp-2",
    "topicId": "t-056",
    "topicOrder": 56,
    "partNumber": 2,
    "totalParts": 2,
    "title": "لونڈی غلام اور کافر کا نکاح — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3954,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 39,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 188,
    "speechId": "t-057-sp-1",
    "topicId": "t-057",
    "topicOrder": 57,
    "partNumber": 1,
    "totalParts": 3,
    "title": "باری مقرر کرنا اور حقوقِ زوجین — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4162,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 2,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 189,
    "speechId": "t-057-sp-2",
    "topicId": "t-057",
    "topicOrder": 57,
    "partNumber": 2,
    "totalParts": 3,
    "title": "باری مقرر کرنا اور حقوقِ زوجین — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4378,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 190,
    "speechId": "t-057-sp-3",
    "topicId": "t-057",
    "topicOrder": 57,
    "partNumber": 3,
    "totalParts": 3,
    "title": "باری مقرر کرنا اور حقوقِ زوجین — حصہ 3 از 3",
    "estimatedMinutes": 56,
    "wordCount": 3365,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 191,
    "speechId": "t-058-sp-1",
    "topicId": "t-058",
    "topicOrder": 58,
    "partNumber": 1,
    "totalParts": 3,
    "title": "طلاقِ صریح و اضافت اور اقسامِ طلاق — حصہ 1 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3414,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 192,
    "speechId": "t-058-sp-2",
    "topicId": "t-058",
    "topicOrder": 58,
    "partNumber": 2,
    "totalParts": 3,
    "title": "طلاقِ صریح و اضافت اور اقسامِ طلاق — حصہ 2 از 3",
    "estimatedMinutes": 56,
    "wordCount": 3357,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 193,
    "speechId": "t-058-sp-3",
    "topicId": "t-058",
    "topicOrder": 58,
    "partNumber": 3,
    "totalParts": 3,
    "title": "طلاقِ صریح و اضافت اور اقسامِ طلاق — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2817,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 194,
    "speechId": "t-059-sp-1",
    "topicId": "t-059",
    "topicOrder": 59,
    "partNumber": 1,
    "totalParts": 1,
    "title": "غیر مدخولہ اور کنایہ کی طلاق",
    "estimatedMinutes": 60,
    "wordCount": 4547,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 37,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 195,
    "speechId": "t-060-sp-1",
    "topicId": "t-060",
    "topicOrder": 60,
    "partNumber": 1,
    "totalParts": 5,
    "title": "تفویضِ طلاق، تعلیق اور استثناء — حصہ 1 از 5",
    "estimatedMinutes": 60,
    "wordCount": 4318,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 196,
    "speechId": "t-060-sp-2",
    "topicId": "t-060",
    "topicOrder": 60,
    "partNumber": 2,
    "totalParts": 5,
    "title": "تفویضِ طلاق، تعلیق اور استثناء — حصہ 2 از 5",
    "estimatedMinutes": 55,
    "wordCount": 3311,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 197,
    "speechId": "t-060-sp-3",
    "topicId": "t-060",
    "topicOrder": 60,
    "partNumber": 3,
    "totalParts": 5,
    "title": "تفویضِ طلاق، تعلیق اور استثناء — حصہ 3 از 5",
    "estimatedMinutes": 56,
    "wordCount": 3362,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 198,
    "speechId": "t-060-sp-4",
    "topicId": "t-060",
    "topicOrder": 60,
    "partNumber": 4,
    "totalParts": 5,
    "title": "تفویضِ طلاق، تعلیق اور استثناء — حصہ 4 از 5",
    "estimatedMinutes": 60,
    "wordCount": 3601,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 199,
    "speechId": "t-060-sp-5",
    "topicId": "t-060",
    "topicOrder": 60,
    "partNumber": 5,
    "totalParts": 5,
    "title": "تفویضِ طلاق، تعلیق اور استثناء — حصہ 5 از 5",
    "estimatedMinutes": 53,
    "wordCount": 3206,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 200,
    "speechId": "t-061-sp-1",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 1,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3809,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 201,
    "speechId": "t-061-sp-2",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 2,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 2 از 6",
    "estimatedMinutes": 54,
    "wordCount": 3269,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 202,
    "speechId": "t-061-sp-3",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 3,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 3 از 6",
    "estimatedMinutes": 57,
    "wordCount": 3400,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 203,
    "speechId": "t-061-sp-4",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 4,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 4 از 6",
    "estimatedMinutes": 57,
    "wordCount": 3438,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 204,
    "speechId": "t-061-sp-5",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 5,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 5 از 6",
    "estimatedMinutes": 55,
    "wordCount": 3298,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 205,
    "speechId": "t-061-sp-6",
    "topicId": "t-061",
    "topicOrder": 61,
    "partNumber": 6,
    "totalParts": 6,
    "title": "طلاقِ مریض اور رجعت کا بیان — حصہ 6 از 6",
    "estimatedMinutes": 54,
    "wordCount": 3265,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 206,
    "speechId": "t-062-sp-1",
    "topicId": "t-062",
    "topicOrder": 62,
    "partNumber": 1,
    "totalParts": 3,
    "title": "خلع کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3805,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 207,
    "speechId": "t-062-sp-2",
    "topicId": "t-062",
    "topicOrder": 62,
    "partNumber": 2,
    "totalParts": 3,
    "title": "خلع کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2903,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 208,
    "speechId": "t-062-sp-3",
    "topicId": "t-062",
    "topicOrder": 62,
    "partNumber": 3,
    "totalParts": 3,
    "title": "خلع کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2966,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 209,
    "speechId": "t-063-sp-1",
    "topicId": "t-063",
    "topicOrder": 63,
    "partNumber": 1,
    "totalParts": 2,
    "title": "ظہار، ایلاء اور کفارہ — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4392,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 26,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 210,
    "speechId": "t-063-sp-2",
    "topicId": "t-063",
    "topicOrder": 63,
    "partNumber": 2,
    "totalParts": 2,
    "title": "ظہار، ایلاء اور کفارہ — حصہ 2 از 2",
    "estimatedMinutes": 60,
    "wordCount": 3667,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 211,
    "speechId": "t-064-sp-1",
    "topicId": "t-064",
    "topicOrder": 64,
    "partNumber": 1,
    "totalParts": 3,
    "title": "لعان اور عنین کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3730,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 212,
    "speechId": "t-064-sp-2",
    "topicId": "t-064",
    "topicOrder": 64,
    "partNumber": 2,
    "totalParts": 3,
    "title": "لعان اور عنین کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 59,
    "wordCount": 3535,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 213,
    "speechId": "t-064-sp-3",
    "topicId": "t-064",
    "topicOrder": 64,
    "partNumber": 3,
    "totalParts": 3,
    "title": "لعان اور عنین کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2859,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 214,
    "speechId": "t-065-sp-1",
    "topicId": "t-065",
    "topicOrder": 65,
    "partNumber": 1,
    "totalParts": 3,
    "title": "عدت اور سوگ کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4153,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 215,
    "speechId": "t-065-sp-2",
    "topicId": "t-065",
    "topicOrder": 65,
    "partNumber": 2,
    "totalParts": 3,
    "title": "عدت اور سوگ کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4126,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 216,
    "speechId": "t-065-sp-3",
    "topicId": "t-065",
    "topicOrder": 65,
    "partNumber": 3,
    "totalParts": 3,
    "title": "عدت اور سوگ کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3630,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 217,
    "speechId": "t-066-sp-1",
    "topicId": "t-066",
    "topicOrder": 66,
    "partNumber": 1,
    "totalParts": 2,
    "title": "ثبوتِ نسب اور بچے کی پرورش (حضانت) — حصہ 1 از 2",
    "estimatedMinutes": 59,
    "wordCount": 3554,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 218,
    "speechId": "t-066-sp-2",
    "topicId": "t-066",
    "topicOrder": 66,
    "partNumber": 2,
    "totalParts": 2,
    "title": "ثبوتِ نسب اور بچے کی پرورش (حضانت) — حصہ 2 از 2",
    "estimatedMinutes": 53,
    "wordCount": 3151,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 219,
    "speechId": "t-067-sp-1",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 1,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 1 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3962,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 220,
    "speechId": "t-067-sp-2",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 2,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 2 از 8",
    "estimatedMinutes": 56,
    "wordCount": 3337,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 221,
    "speechId": "t-067-sp-3",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 3,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 3 از 8",
    "estimatedMinutes": 60,
    "wordCount": 4356,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 222,
    "speechId": "t-067-sp-4",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 4,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 4 از 8",
    "estimatedMinutes": 52,
    "wordCount": 3146,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 223,
    "speechId": "t-067-sp-5",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 5,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 5 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3720,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 224,
    "speechId": "t-067-sp-6",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 6,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 6 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3934,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 225,
    "speechId": "t-067-sp-7",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 7,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 7 از 8",
    "estimatedMinutes": 50,
    "wordCount": 2904,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 226,
    "speechId": "t-067-sp-8",
    "topicId": "t-067",
    "topicOrder": 67,
    "partNumber": 8,
    "totalParts": 8,
    "title": "نفقہ (نان و نفقہ) کا بیان — حصہ 8 از 8",
    "estimatedMinutes": 50,
    "wordCount": 2882,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 227,
    "speechId": "t-068-sp-1",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 1,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4253,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 228,
    "speechId": "t-068-sp-2",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 2,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3833,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 229,
    "speechId": "t-068-sp-3",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 3,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 3 از 9",
    "estimatedMinutes": 55,
    "wordCount": 3325,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 230,
    "speechId": "t-068-sp-4",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 4,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3893,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 231,
    "speechId": "t-068-sp-5",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 5,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 5 از 9",
    "estimatedMinutes": 52,
    "wordCount": 3101,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 232,
    "speechId": "t-068-sp-6",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 6,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 6 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4003,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 233,
    "speechId": "t-068-sp-7",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 7,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 7 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3423,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 234,
    "speechId": "t-068-sp-8",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 8,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 8 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4732,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 235,
    "speechId": "t-068-sp-9",
    "topicId": "t-068",
    "topicOrder": 68,
    "partNumber": 9,
    "totalParts": 9,
    "title": "قسم، نذر (منت) اور کفارۂ قسم — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2334,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 236,
    "speechId": "t-069-sp-1",
    "topicId": "t-069",
    "topicOrder": 69,
    "partNumber": 1,
    "totalParts": 5,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں — حصہ 1 از 5",
    "estimatedMinutes": 59,
    "wordCount": 3520,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 34,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 237,
    "speechId": "t-069-sp-2",
    "topicId": "t-069",
    "topicOrder": 69,
    "partNumber": 2,
    "totalParts": 5,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں — حصہ 2 از 5",
    "estimatedMinutes": 56,
    "wordCount": 3361,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 238,
    "speechId": "t-069-sp-3",
    "topicId": "t-069",
    "topicOrder": 69,
    "partNumber": 3,
    "totalParts": 5,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں — حصہ 3 از 5",
    "estimatedMinutes": 56,
    "wordCount": 3387,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 239,
    "speechId": "t-069-sp-4",
    "topicId": "t-069",
    "topicOrder": 69,
    "partNumber": 4,
    "totalParts": 5,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں — حصہ 4 از 5",
    "estimatedMinutes": 57,
    "wordCount": 3391,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 35,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 240,
    "speechId": "t-069-sp-5",
    "topicId": "t-069",
    "topicOrder": 69,
    "partNumber": 5,
    "totalParts": 5,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں — حصہ 5 از 5",
    "estimatedMinutes": 56,
    "wordCount": 3374,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 241,
    "speechId": "t-070-sp-1",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 1,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 1 از 10",
    "estimatedMinutes": 60,
    "wordCount": 4237,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 2,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 242,
    "speechId": "t-070-sp-2",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 2,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 2 از 10",
    "estimatedMinutes": 51,
    "wordCount": 3037,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 243,
    "speechId": "t-070-sp-3",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 3,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 3 از 10",
    "estimatedMinutes": 57,
    "wordCount": 3433,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 244,
    "speechId": "t-070-sp-4",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 4,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 4 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3720,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 245,
    "speechId": "t-070-sp-5",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 5,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 5 از 10",
    "estimatedMinutes": 56,
    "wordCount": 3356,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 246,
    "speechId": "t-070-sp-6",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 6,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 6 از 10",
    "estimatedMinutes": 60,
    "wordCount": 4091,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 247,
    "speechId": "t-070-sp-7",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 7,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 7 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3800,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 248,
    "speechId": "t-070-sp-8",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 8,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 8 از 10",
    "estimatedMinutes": 55,
    "wordCount": 3293,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 249,
    "speechId": "t-070-sp-9",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 9,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 9 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3654,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 250,
    "speechId": "t-070-sp-10",
    "topicId": "t-070",
    "topicOrder": 70,
    "partNumber": 10,
    "totalParts": 10,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر) — حصہ 10 از 10",
    "estimatedMinutes": 50,
    "wordCount": 2660,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 251,
    "speechId": "t-071-sp-1",
    "topicId": "t-071",
    "topicOrder": 71,
    "partNumber": 1,
    "totalParts": 2,
    "title": "چوری (سرقہ) اور راہزنی کی حد — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4021,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 252,
    "speechId": "t-071-sp-2",
    "topicId": "t-071",
    "topicOrder": 71,
    "partNumber": 2,
    "totalParts": 2,
    "title": "چوری (سرقہ) اور راہزنی کی حد — حصہ 2 از 2",
    "estimatedMinutes": 52,
    "wordCount": 3099,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 253,
    "speechId": "t-072-sp-1",
    "topicId": "t-072",
    "topicOrder": 72,
    "partNumber": 1,
    "totalParts": 4,
    "title": "کتاب السیر (جہاد، امان اور غنیمت) — حصہ 1 از 4",
    "estimatedMinutes": 59,
    "wordCount": 3553,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 254,
    "speechId": "t-072-sp-2",
    "topicId": "t-072",
    "topicOrder": 72,
    "partNumber": 2,
    "totalParts": 4,
    "title": "کتاب السیر (جہاد، امان اور غنیمت) — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3782,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 255,
    "speechId": "t-072-sp-3",
    "topicId": "t-072",
    "topicOrder": 72,
    "partNumber": 3,
    "totalParts": 4,
    "title": "کتاب السیر (جہاد، امان اور غنیمت) — حصہ 3 از 4",
    "estimatedMinutes": 55,
    "wordCount": 3307,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 256,
    "speechId": "t-072-sp-4",
    "topicId": "t-072",
    "topicOrder": 72,
    "partNumber": 4,
    "totalParts": 4,
    "title": "کتاب السیر (جہاد، امان اور غنیمت) — حصہ 4 از 4",
    "estimatedMinutes": 50,
    "wordCount": 2930,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 257,
    "speechId": "t-073-sp-1",
    "topicId": "t-073",
    "topicOrder": 73,
    "partNumber": 1,
    "totalParts": 4,
    "title": "عشر، خراج، جزیہ اور مرتد کے احکام — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3883,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 258,
    "speechId": "t-073-sp-2",
    "topicId": "t-073",
    "topicOrder": 73,
    "partNumber": 2,
    "totalParts": 4,
    "title": "عشر، خراج، جزیہ اور مرتد کے احکام — حصہ 2 از 4",
    "estimatedMinutes": 54,
    "wordCount": 3267,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 13,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 259,
    "speechId": "t-073-sp-3",
    "topicId": "t-073",
    "topicOrder": 73,
    "partNumber": 3,
    "totalParts": 4,
    "title": "عشر، خراج، جزیہ اور مرتد کے احکام — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3600,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 260,
    "speechId": "t-073-sp-4",
    "topicId": "t-073",
    "topicOrder": 73,
    "partNumber": 4,
    "totalParts": 4,
    "title": "عشر، خراج، جزیہ اور مرتد کے احکام — حصہ 4 از 4",
    "estimatedMinutes": 58,
    "wordCount": 3465,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 261,
    "speechId": "t-074-sp-1",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 1,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 5182,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 262,
    "speechId": "t-074-sp-2",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 2,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3797,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 263,
    "speechId": "t-074-sp-3",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 3,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 3 از 6",
    "estimatedMinutes": 56,
    "wordCount": 3383,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 264,
    "speechId": "t-074-sp-4",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 4,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 4 از 6",
    "estimatedMinutes": 59,
    "wordCount": 3543,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 265,
    "speechId": "t-074-sp-5",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 5,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 5 از 6",
    "estimatedMinutes": 60,
    "wordCount": 4682,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 266,
    "speechId": "t-074-sp-6",
    "topicId": "t-074",
    "topicOrder": 74,
    "partNumber": 6,
    "totalParts": 6,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ) — حصہ 6 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2247,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 1,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 267,
    "speechId": "t-075-sp-1",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 1,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 1 از 8",
    "estimatedMinutes": 60,
    "wordCount": 4234,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 268,
    "speechId": "t-075-sp-2",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 2,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 2 از 8",
    "estimatedMinutes": 60,
    "wordCount": 4312,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 269,
    "speechId": "t-075-sp-3",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 3,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 3 از 8",
    "estimatedMinutes": 55,
    "wordCount": 3317,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 270,
    "speechId": "t-075-sp-4",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 4,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 4 از 8",
    "estimatedMinutes": 53,
    "wordCount": 3208,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 271,
    "speechId": "t-075-sp-5",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 5,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 5 از 8",
    "estimatedMinutes": 60,
    "wordCount": 4474,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 272,
    "speechId": "t-075-sp-6",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 6,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 6 از 8",
    "estimatedMinutes": 50,
    "wordCount": 3027,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 273,
    "speechId": "t-075-sp-7",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 7,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 7 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3720,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 274,
    "speechId": "t-075-sp-8",
    "topicId": "t-075",
    "topicOrder": 75,
    "partNumber": 8,
    "totalParts": 8,
    "title": "شرکت (شراکت داری) کا بیان — حصہ 8 از 8",
    "estimatedMinutes": 50,
    "wordCount": 2912,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 275,
    "speechId": "t-076-sp-1",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 1,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4254,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 276,
    "speechId": "t-076-sp-2",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 2,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 2 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3225,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 277,
    "speechId": "t-076-sp-3",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 3,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 3 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4500,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 278,
    "speechId": "t-076-sp-4",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 4,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 4 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3387,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 279,
    "speechId": "t-076-sp-5",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 5,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 5 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3423,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 280,
    "speechId": "t-076-sp-6",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 6,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 6 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2891,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 281,
    "speechId": "t-076-sp-7",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 7,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3629,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 282,
    "speechId": "t-076-sp-8",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 8,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 8 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2719,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 283,
    "speechId": "t-076-sp-9",
    "topicId": "t-076",
    "topicOrder": 76,
    "partNumber": 9,
    "totalParts": 9,
    "title": "وقف اور مصارفِ وقف کا بیان — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2844,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 284,
    "speechId": "t-077-sp-1",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 1,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 1 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4091,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 285,
    "speechId": "t-077-sp-2",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 2,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 2 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3862,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 286,
    "speechId": "t-077-sp-3",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 3,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 3 از 13",
    "estimatedMinutes": 54,
    "wordCount": 3269,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 287,
    "speechId": "t-077-sp-4",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 4,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 4 از 13",
    "estimatedMinutes": 50,
    "wordCount": 3015,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 288,
    "speechId": "t-077-sp-5",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 5,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 5 از 13",
    "estimatedMinutes": 52,
    "wordCount": 3109,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 289,
    "speechId": "t-077-sp-6",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 6,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 6 از 13",
    "estimatedMinutes": 59,
    "wordCount": 3548,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 290,
    "speechId": "t-077-sp-7",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 7,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 7 از 13",
    "estimatedMinutes": 58,
    "wordCount": 3506,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 291,
    "speechId": "t-077-sp-8",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 8,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 8 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4085,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 292,
    "speechId": "t-077-sp-9",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 9,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 9 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3418,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 293,
    "speechId": "t-077-sp-10",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 10,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 10 از 13",
    "estimatedMinutes": 56,
    "wordCount": 3378,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 294,
    "speechId": "t-077-sp-11",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 11,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 11 از 13",
    "estimatedMinutes": 52,
    "wordCount": 3127,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 295,
    "speechId": "t-077-sp-12",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 12,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 12 از 13",
    "estimatedMinutes": 51,
    "wordCount": 3050,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 296,
    "speechId": "t-077-sp-13",
    "topicId": "t-077",
    "topicOrder": 77,
    "partNumber": 13,
    "totalParts": 13,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ — حصہ 13 از 13",
    "estimatedMinutes": 50,
    "wordCount": 3003,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 297,
    "speechId": "t-078-sp-1",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 1,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 1 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4444,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 298,
    "speechId": "t-078-sp-2",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 2,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 2 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2846,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 299,
    "speechId": "t-078-sp-3",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 3,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 3 از 12",
    "estimatedMinutes": 51,
    "wordCount": 3086,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 300,
    "speechId": "t-078-sp-4",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 4,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 4 از 12",
    "estimatedMinutes": 60,
    "wordCount": 6961,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 301,
    "speechId": "t-078-sp-5",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 5,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 5 از 12",
    "estimatedMinutes": 56,
    "wordCount": 3375,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 302,
    "speechId": "t-078-sp-6",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 6,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 6 از 12",
    "estimatedMinutes": 56,
    "wordCount": 3347,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 303,
    "speechId": "t-078-sp-7",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 7,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 7 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4861,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 6,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 304,
    "speechId": "t-078-sp-8",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 8,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 8 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2457,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 305,
    "speechId": "t-078-sp-9",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 9,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 9 از 12",
    "estimatedMinutes": 50,
    "wordCount": 1545,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 306,
    "speechId": "t-078-sp-10",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 10,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 10 از 12",
    "estimatedMinutes": 55,
    "wordCount": 3303,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 3,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 307,
    "speechId": "t-078-sp-11",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 11,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 11 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2350,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 308,
    "speechId": "t-078-sp-12",
    "topicId": "t-078",
    "topicOrder": 78,
    "partNumber": 12,
    "totalParts": 12,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان — حصہ 12 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2463,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 309,
    "speechId": "t-079-sp-1",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 1,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4018,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 310,
    "speechId": "t-079-sp-2",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 2,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3605,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 311,
    "speechId": "t-079-sp-3",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 3,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 3 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4819,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 312,
    "speechId": "t-079-sp-4",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 4,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 4 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3238,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 313,
    "speechId": "t-079-sp-5",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 5,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 5 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2946,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 314,
    "speechId": "t-079-sp-6",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 6,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 6 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3573,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 34,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 315,
    "speechId": "t-079-sp-7",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 7,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 7 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3269,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 316,
    "speechId": "t-079-sp-8",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 8,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 8 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4051,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 317,
    "speechId": "t-079-sp-9",
    "topicId": "t-079",
    "topicOrder": 79,
    "partNumber": 9,
    "totalParts": 9,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2522,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 8,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 318,
    "speechId": "t-080-sp-1",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 1,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 1 از 11",
    "estimatedMinutes": 54,
    "wordCount": 3244,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 319,
    "speechId": "t-080-sp-2",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 2,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 2 از 11",
    "estimatedMinutes": 53,
    "wordCount": 3165,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 320,
    "speechId": "t-080-sp-3",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 3,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 3 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4128,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 321,
    "speechId": "t-080-sp-4",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 4,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 4 از 11",
    "estimatedMinutes": 54,
    "wordCount": 3247,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 322,
    "speechId": "t-080-sp-5",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 5,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 5 از 11",
    "estimatedMinutes": 51,
    "wordCount": 3072,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 323,
    "speechId": "t-080-sp-6",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 6,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 6 از 11",
    "estimatedMinutes": 59,
    "wordCount": 3559,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 324,
    "speechId": "t-080-sp-7",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 7,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 7 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4996,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 325,
    "speechId": "t-080-sp-8",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 8,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 8 از 11",
    "estimatedMinutes": 54,
    "wordCount": 3226,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 326,
    "speechId": "t-080-sp-9",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 9,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 9 از 11",
    "estimatedMinutes": 57,
    "wordCount": 3430,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 327,
    "speechId": "t-080-sp-10",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 10,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 10 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4170,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 328,
    "speechId": "t-080-sp-11",
    "topicId": "t-080",
    "topicOrder": 80,
    "partNumber": 11,
    "totalParts": 11,
    "title": "بیعِ فاسد، مکروہ اور فضولی — حصہ 11 از 11",
    "estimatedMinutes": 50,
    "wordCount": 1824,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 329,
    "speechId": "t-081-sp-1",
    "topicId": "t-081",
    "topicOrder": 81,
    "partNumber": 1,
    "totalParts": 5,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع — حصہ 1 از 5",
    "estimatedMinutes": 60,
    "wordCount": 6060,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 330,
    "speechId": "t-081-sp-2",
    "topicId": "t-081",
    "topicOrder": 81,
    "partNumber": 2,
    "totalParts": 5,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع — حصہ 2 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2917,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 331,
    "speechId": "t-081-sp-3",
    "topicId": "t-081",
    "topicOrder": 81,
    "partNumber": 3,
    "totalParts": 5,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع — حصہ 3 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2696,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 332,
    "speechId": "t-081-sp-4",
    "topicId": "t-081",
    "topicOrder": 81,
    "partNumber": 4,
    "totalParts": 5,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع — حصہ 4 از 5",
    "estimatedMinutes": 57,
    "wordCount": 3394,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 333,
    "speechId": "t-081-sp-5",
    "topicId": "t-081",
    "topicOrder": 81,
    "partNumber": 5,
    "totalParts": 5,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع — حصہ 5 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2344,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 8,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 334,
    "speechId": "t-082-sp-1",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 1,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 1 از 13",
    "estimatedMinutes": 58,
    "wordCount": 3458,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 335,
    "speechId": "t-082-sp-2",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 2,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 2 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2686,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 336,
    "speechId": "t-082-sp-3",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 3,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 3 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4592,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 337,
    "speechId": "t-082-sp-4",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 4,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 4 از 13",
    "estimatedMinutes": 58,
    "wordCount": 3472,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 338,
    "speechId": "t-082-sp-5",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 5,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 5 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3637,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 339,
    "speechId": "t-082-sp-6",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 6,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 6 از 13",
    "estimatedMinutes": 52,
    "wordCount": 3140,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 340,
    "speechId": "t-082-sp-7",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 7,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 7 از 13",
    "estimatedMinutes": 60,
    "wordCount": 7783,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 341,
    "speechId": "t-082-sp-8",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 8,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 8 از 13",
    "estimatedMinutes": 56,
    "wordCount": 3347,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 342,
    "speechId": "t-082-sp-9",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 9,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 9 از 13",
    "estimatedMinutes": 55,
    "wordCount": 3289,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 343,
    "speechId": "t-082-sp-10",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 10,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 10 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2846,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 344,
    "speechId": "t-082-sp-11",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 11,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 11 از 13",
    "estimatedMinutes": 60,
    "wordCount": 5151,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 345,
    "speechId": "t-082-sp-12",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 12,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 12 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2270,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 346,
    "speechId": "t-082-sp-13",
    "topicId": "t-082",
    "topicOrder": 82,
    "partNumber": 13,
    "totalParts": 13,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان — حصہ 13 از 13",
    "estimatedMinutes": 50,
    "wordCount": 1812,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 347,
    "speechId": "t-083-sp-1",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 1,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 6331,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 348,
    "speechId": "t-083-sp-2",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 2,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 2 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2952,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 349,
    "speechId": "t-083-sp-3",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 3,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 3 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3449,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 350,
    "speechId": "t-083-sp-4",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 4,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 4 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3337,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 351,
    "speechId": "t-083-sp-5",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 5,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 5 از 9",
    "estimatedMinutes": 51,
    "wordCount": 3036,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 352,
    "speechId": "t-083-sp-6",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 6,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 6 از 9",
    "estimatedMinutes": 55,
    "wordCount": 3285,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 353,
    "speechId": "t-083-sp-7",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 7,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3773,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 354,
    "speechId": "t-083-sp-8",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 8,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 8 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3433,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 355,
    "speechId": "t-083-sp-9",
    "topicId": "t-083",
    "topicOrder": 83,
    "partNumber": 9,
    "totalParts": 9,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2273,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 356,
    "speechId": "t-084-sp-1",
    "topicId": "t-084",
    "topicOrder": 84,
    "partNumber": 1,
    "totalParts": 3,
    "title": "کفالت (ضمانت) اور حوالہ — حصہ 1 از 3",
    "estimatedMinutes": 59,
    "wordCount": 3530,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 357,
    "speechId": "t-084-sp-2",
    "topicId": "t-084",
    "topicOrder": 84,
    "partNumber": 2,
    "totalParts": 3,
    "title": "کفالت (ضمانت) اور حوالہ — حصہ 2 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3476,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 358,
    "speechId": "t-084-sp-3",
    "topicId": "t-084",
    "topicOrder": 84,
    "partNumber": 3,
    "totalParts": 3,
    "title": "کفالت (ضمانت) اور حوالہ — حصہ 3 از 3",
    "estimatedMinutes": 54,
    "wordCount": 3237,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 359,
    "speechId": "t-085-sp-1",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 1,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 1 از 9",
    "estimatedMinutes": 52,
    "wordCount": 3105,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 360,
    "speechId": "t-085-sp-2",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 2,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 2 از 9",
    "estimatedMinutes": 58,
    "wordCount": 3485,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 361,
    "speechId": "t-085-sp-3",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 3,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 3 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4630,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 362,
    "speechId": "t-085-sp-4",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 4,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4034,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 363,
    "speechId": "t-085-sp-5",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 5,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 5 از 9",
    "estimatedMinutes": 60,
    "wordCount": 6338,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 364,
    "speechId": "t-085-sp-6",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 6,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 6 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2145,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 365,
    "speechId": "t-085-sp-7",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 7,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3831,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 366,
    "speechId": "t-085-sp-8",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 8,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 8 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3232,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 367,
    "speechId": "t-085-sp-9",
    "topicId": "t-085",
    "topicOrder": 85,
    "partNumber": 9,
    "totalParts": 9,
    "title": "قضا (عدالت) اور شہادت (گواہی) — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 1339,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 368,
    "speechId": "t-086-sp-1",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 1,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3620,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 369,
    "speechId": "t-086-sp-2",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 2,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3646,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 370,
    "speechId": "t-086-sp-3",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 3,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 3 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2603,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 371,
    "speechId": "t-086-sp-4",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 4,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 4 از 6",
    "estimatedMinutes": 60,
    "wordCount": 4347,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 372,
    "speechId": "t-086-sp-5",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 5,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 5 از 6",
    "estimatedMinutes": 52,
    "wordCount": 3127,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 373,
    "speechId": "t-086-sp-6",
    "topicId": "t-086",
    "topicOrder": 86,
    "partNumber": 6,
    "totalParts": 6,
    "title": "وکالت کا بیان — حصہ 6 از 6",
    "estimatedMinutes": 50,
    "wordCount": 2474,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 374,
    "speechId": "t-087-sp-1",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 1,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 1 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4436,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 375,
    "speechId": "t-087-sp-2",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 2,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 2 از 13",
    "estimatedMinutes": 56,
    "wordCount": 3344,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 376,
    "speechId": "t-087-sp-3",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 3,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 3 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3935,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 377,
    "speechId": "t-087-sp-4",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 4,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 4 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4190,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 378,
    "speechId": "t-087-sp-5",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 5,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 5 از 13",
    "estimatedMinutes": 55,
    "wordCount": 3288,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 379,
    "speechId": "t-087-sp-6",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 6,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 6 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3758,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 380,
    "speechId": "t-087-sp-7",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 7,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 7 از 13",
    "estimatedMinutes": 55,
    "wordCount": 3289,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 381,
    "speechId": "t-087-sp-8",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 8,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 8 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3772,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 382,
    "speechId": "t-087-sp-9",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 9,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 9 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3411,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 383,
    "speechId": "t-087-sp-10",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 10,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 10 از 13",
    "estimatedMinutes": 59,
    "wordCount": 3543,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 384,
    "speechId": "t-087-sp-11",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 11,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 11 از 13",
    "estimatedMinutes": 55,
    "wordCount": 3313,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 385,
    "speechId": "t-087-sp-12",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 12,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 12 از 13",
    "estimatedMinutes": 56,
    "wordCount": 3357,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 386,
    "speechId": "t-087-sp-13",
    "topicId": "t-087",
    "topicOrder": 87,
    "partNumber": 13,
    "totalParts": 13,
    "title": "دعویٰ، بینہ، حلف اور تحالف — حصہ 13 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2853,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 9,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 387,
    "speechId": "t-088-sp-1",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 1,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 1 از 16",
    "estimatedMinutes": 60,
    "wordCount": 4938,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 388,
    "speechId": "t-088-sp-2",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 2,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 2 از 16",
    "estimatedMinutes": 54,
    "wordCount": 3254,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 389,
    "speechId": "t-088-sp-3",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 3,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 3 از 16",
    "estimatedMinutes": 50,
    "wordCount": 2907,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 390,
    "speechId": "t-088-sp-4",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 4,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 4 از 16",
    "estimatedMinutes": 55,
    "wordCount": 3312,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 391,
    "speechId": "t-088-sp-5",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 5,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 5 از 16",
    "estimatedMinutes": 50,
    "wordCount": 2911,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 392,
    "speechId": "t-088-sp-6",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 6,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 6 از 16",
    "estimatedMinutes": 59,
    "wordCount": 3555,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 393,
    "speechId": "t-088-sp-7",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 7,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 7 از 16",
    "estimatedMinutes": 57,
    "wordCount": 3415,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 394,
    "speechId": "t-088-sp-8",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 8,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 8 از 16",
    "estimatedMinutes": 59,
    "wordCount": 3536,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 395,
    "speechId": "t-088-sp-9",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 9,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 9 از 16",
    "estimatedMinutes": 60,
    "wordCount": 4261,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 396,
    "speechId": "t-088-sp-10",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 10,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 10 از 16",
    "estimatedMinutes": 50,
    "wordCount": 2729,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 397,
    "speechId": "t-088-sp-11",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 11,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 11 از 16",
    "estimatedMinutes": 51,
    "wordCount": 3089,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 398,
    "speechId": "t-088-sp-12",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 12,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 12 از 16",
    "estimatedMinutes": 50,
    "wordCount": 2868,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 399,
    "speechId": "t-088-sp-13",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 13,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 13 از 16",
    "estimatedMinutes": 60,
    "wordCount": 4067,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 400,
    "speechId": "t-088-sp-14",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 14,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 14 از 16",
    "estimatedMinutes": 58,
    "wordCount": 3456,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 401,
    "speechId": "t-088-sp-15",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 15,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 15 از 16",
    "estimatedMinutes": 60,
    "wordCount": 4513,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 402,
    "speechId": "t-088-sp-16",
    "topicId": "t-088",
    "topicOrder": 88,
    "partNumber": 16,
    "totalParts": 16,
    "title": "اقرار اور اقرارِ مریض — حصہ 16 از 16",
    "estimatedMinutes": 50,
    "wordCount": 2147,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 2,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 403,
    "speechId": "t-089-sp-1",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 1,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 1 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4297,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 404,
    "speechId": "t-089-sp-2",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 2,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 2 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3780,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 405,
    "speechId": "t-089-sp-3",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 3,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 3 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3883,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 406,
    "speechId": "t-089-sp-4",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 4,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 4 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3705,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 407,
    "speechId": "t-089-sp-5",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 5,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 5 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3851,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 408,
    "speechId": "t-089-sp-6",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 6,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 6 از 11",
    "estimatedMinutes": 51,
    "wordCount": 3072,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 409,
    "speechId": "t-089-sp-7",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 7,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 7 از 11",
    "estimatedMinutes": 55,
    "wordCount": 3278,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 410,
    "speechId": "t-089-sp-8",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 8,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 8 از 11",
    "estimatedMinutes": 56,
    "wordCount": 3344,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 411,
    "speechId": "t-089-sp-9",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 9,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 9 از 11",
    "estimatedMinutes": 54,
    "wordCount": 3237,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 412,
    "speechId": "t-089-sp-10",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 10,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 10 از 11",
    "estimatedMinutes": 60,
    "wordCount": 4132,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 413,
    "speechId": "t-089-sp-11",
    "topicId": "t-089",
    "topicOrder": 89,
    "partNumber": 11,
    "totalParts": 11,
    "title": "صلح اور تخارج کا بیان — حصہ 11 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2150,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 414,
    "speechId": "t-090-sp-1",
    "topicId": "t-090",
    "topicOrder": 90,
    "partNumber": 1,
    "totalParts": 5,
    "title": "مضاربت کا بیان — حصہ 1 از 5",
    "estimatedMinutes": 60,
    "wordCount": 4009,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 415,
    "speechId": "t-090-sp-2",
    "topicId": "t-090",
    "topicOrder": 90,
    "partNumber": 2,
    "totalParts": 5,
    "title": "مضاربت کا بیان — حصہ 2 از 5",
    "estimatedMinutes": 56,
    "wordCount": 3343,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 416,
    "speechId": "t-090-sp-3",
    "topicId": "t-090",
    "topicOrder": 90,
    "partNumber": 3,
    "totalParts": 5,
    "title": "مضاربت کا بیان — حصہ 3 از 5",
    "estimatedMinutes": 59,
    "wordCount": 3523,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 417,
    "speechId": "t-090-sp-4",
    "topicId": "t-090",
    "topicOrder": 90,
    "partNumber": 4,
    "totalParts": 5,
    "title": "مضاربت کا بیان — حصہ 4 از 5",
    "estimatedMinutes": 57,
    "wordCount": 3427,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 418,
    "speechId": "t-090-sp-5",
    "topicId": "t-090",
    "topicOrder": 90,
    "partNumber": 5,
    "totalParts": 5,
    "title": "مضاربت کا بیان — حصہ 5 از 5",
    "estimatedMinutes": 55,
    "wordCount": 3329,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 8,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 419,
    "speechId": "t-091-sp-1",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 1,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3888,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 420,
    "speechId": "t-091-sp-2",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 2,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3659,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 421,
    "speechId": "t-091-sp-3",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 3,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 3 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2882,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 422,
    "speechId": "t-091-sp-4",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 4,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 4 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3354,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 423,
    "speechId": "t-091-sp-5",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 5,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 5 از 9",
    "estimatedMinutes": 55,
    "wordCount": 3318,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 424,
    "speechId": "t-091-sp-6",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 6,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 6 از 9",
    "estimatedMinutes": 53,
    "wordCount": 3168,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 425,
    "speechId": "t-091-sp-7",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 7,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4155,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 426,
    "speechId": "t-091-sp-8",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 8,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 8 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4110,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 427,
    "speechId": "t-091-sp-9",
    "topicId": "t-091",
    "topicOrder": 91,
    "partNumber": 9,
    "totalParts": 9,
    "title": "ودیعت (امانت) اور عاریت کا بیان — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2372,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 428,
    "speechId": "t-092-sp-1",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 1,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 1 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3822,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 429,
    "speechId": "t-092-sp-2",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 2,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 2 از 11",
    "estimatedMinutes": 56,
    "wordCount": 3373,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 430,
    "speechId": "t-092-sp-3",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 3,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 3 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2956,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 431,
    "speechId": "t-092-sp-4",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 4,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 4 از 11",
    "estimatedMinutes": 60,
    "wordCount": 5875,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 432,
    "speechId": "t-092-sp-5",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 5,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 5 از 11",
    "estimatedMinutes": 57,
    "wordCount": 3409,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 433,
    "speechId": "t-092-sp-6",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 6,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 6 از 11",
    "estimatedMinutes": 59,
    "wordCount": 3551,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 434,
    "speechId": "t-092-sp-7",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 7,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 7 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2831,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 435,
    "speechId": "t-092-sp-8",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 8,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 8 از 11",
    "estimatedMinutes": 59,
    "wordCount": 3529,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 436,
    "speechId": "t-092-sp-9",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 9,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 9 از 11",
    "estimatedMinutes": 55,
    "wordCount": 3284,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 437,
    "speechId": "t-092-sp-10",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 10,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 10 از 11",
    "estimatedMinutes": 58,
    "wordCount": 3498,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 8,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 438,
    "speechId": "t-092-sp-11",
    "topicId": "t-092",
    "topicOrder": 92,
    "partNumber": 11,
    "totalParts": 11,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع — حصہ 11 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2733,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 439,
    "speechId": "t-093-sp-1",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 1,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 1 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3636,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 440,
    "speechId": "t-093-sp-2",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 2,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 2 از 6",
    "estimatedMinutes": 60,
    "wordCount": 4029,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 441,
    "speechId": "t-093-sp-3",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 3,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 3 از 6",
    "estimatedMinutes": 60,
    "wordCount": 3683,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 442,
    "speechId": "t-093-sp-4",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 4,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 4 از 6",
    "estimatedMinutes": 60,
    "wordCount": 4204,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 33,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 443,
    "speechId": "t-093-sp-5",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 5,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 5 از 6",
    "estimatedMinutes": 58,
    "wordCount": 3469,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 444,
    "speechId": "t-093-sp-6",
    "topicId": "t-093",
    "topicOrder": 93,
    "partNumber": 6,
    "totalParts": 6,
    "title": "اجارہ (کرایہ داری و ملازمت) — حصہ 6 از 6",
    "estimatedMinutes": 58,
    "wordCount": 3469,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 445,
    "speechId": "t-094-sp-1",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 1,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 1 از 10",
    "estimatedMinutes": 60,
    "wordCount": 4292,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 446,
    "speechId": "t-094-sp-2",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 2,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 2 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3727,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 447,
    "speechId": "t-094-sp-3",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 3,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 3 از 10",
    "estimatedMinutes": 57,
    "wordCount": 3421,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 448,
    "speechId": "t-094-sp-4",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 4,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 4 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3573,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 33,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 449,
    "speechId": "t-094-sp-5",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 5,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 5 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3872,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 450,
    "speechId": "t-094-sp-6",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 6,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 6 از 10",
    "estimatedMinutes": 59,
    "wordCount": 3521,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 451,
    "speechId": "t-094-sp-7",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 7,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 7 از 10",
    "estimatedMinutes": 60,
    "wordCount": 3899,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 452,
    "speechId": "t-094-sp-8",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 8,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 8 از 10",
    "estimatedMinutes": 52,
    "wordCount": 3095,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 453,
    "speechId": "t-094-sp-9",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 9,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 9 از 10",
    "estimatedMinutes": 60,
    "wordCount": 4213,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 454,
    "speechId": "t-094-sp-10",
    "topicId": "t-094",
    "topicOrder": 94,
    "partNumber": 10,
    "totalParts": 10,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ — حصہ 10 از 10",
    "estimatedMinutes": 50,
    "wordCount": 2775,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 455,
    "speechId": "t-095-sp-1",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 1,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 1 از 11",
    "estimatedMinutes": 60,
    "wordCount": 5036,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 456,
    "speechId": "t-095-sp-2",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 2,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 2 از 11",
    "estimatedMinutes": 58,
    "wordCount": 3471,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 457,
    "speechId": "t-095-sp-3",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 3,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 3 از 11",
    "estimatedMinutes": 60,
    "wordCount": 5267,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 458,
    "speechId": "t-095-sp-4",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 4,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 4 از 11",
    "estimatedMinutes": 53,
    "wordCount": 3205,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 459,
    "speechId": "t-095-sp-5",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 5,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 5 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2970,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 460,
    "speechId": "t-095-sp-6",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 6,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 6 از 11",
    "estimatedMinutes": 57,
    "wordCount": 3419,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 461,
    "speechId": "t-095-sp-7",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 7,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 7 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2737,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 462,
    "speechId": "t-095-sp-8",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 8,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 8 از 11",
    "estimatedMinutes": 57,
    "wordCount": 3393,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 463,
    "speechId": "t-095-sp-9",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 9,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 9 از 11",
    "estimatedMinutes": 50,
    "wordCount": 2449,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 464,
    "speechId": "t-095-sp-10",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 10,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 10 از 11",
    "estimatedMinutes": 60,
    "wordCount": 3844,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 465,
    "speechId": "t-095-sp-11",
    "topicId": "t-095",
    "topicOrder": 95,
    "partNumber": 11,
    "totalParts": 11,
    "title": "اکراہ (جبر)، حجر اور بلوغ — حصہ 11 از 11",
    "estimatedMinutes": 50,
    "wordCount": 1869,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 466,
    "speechId": "t-096-sp-1",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 1,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 1 از 7",
    "estimatedMinutes": 60,
    "wordCount": 5337,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 467,
    "speechId": "t-096-sp-2",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 2,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 2 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3719,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 468,
    "speechId": "t-096-sp-3",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 3,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 3 از 7",
    "estimatedMinutes": 50,
    "wordCount": 2956,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 469,
    "speechId": "t-096-sp-4",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 4,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 4 از 7",
    "estimatedMinutes": 59,
    "wordCount": 3510,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 470,
    "speechId": "t-096-sp-5",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 5,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 5 از 7",
    "estimatedMinutes": 50,
    "wordCount": 2838,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 471,
    "speechId": "t-096-sp-6",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 6,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 6 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3719,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 472,
    "speechId": "t-096-sp-7",
    "topicId": "t-096",
    "topicOrder": 96,
    "partNumber": 7,
    "totalParts": 7,
    "title": "شفعہ اور طلبِ شفعہ — حصہ 7 از 7",
    "estimatedMinutes": 50,
    "wordCount": 2513,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 473,
    "speechId": "t-097-sp-1",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 1,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 5283,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 474,
    "speechId": "t-097-sp-2",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 2,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 2 از 9",
    "estimatedMinutes": 51,
    "wordCount": 3039,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 475,
    "speechId": "t-097-sp-3",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 3,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 3 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3428,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 476,
    "speechId": "t-097-sp-4",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 4,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3912,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 477,
    "speechId": "t-097-sp-5",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 5,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 5 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3716,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 478,
    "speechId": "t-097-sp-6",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 6,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 6 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2868,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 479,
    "speechId": "t-097-sp-7",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 7,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4142,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 480,
    "speechId": "t-097-sp-8",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 8,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 8 از 9",
    "estimatedMinutes": 55,
    "wordCount": 3305,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 481,
    "speechId": "t-097-sp-9",
    "topicId": "t-097",
    "topicOrder": 97,
    "partNumber": 9,
    "totalParts": 9,
    "title": "تقسیم، مزارعت اور مساقات — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2663,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 482,
    "speechId": "t-098-sp-1",
    "topicId": "t-098",
    "topicOrder": 98,
    "partNumber": 1,
    "totalParts": 5,
    "title": "ذبحِ شرعی اور حلال و حرام جانور — حصہ 1 از 5",
    "estimatedMinutes": 60,
    "wordCount": 3599,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 483,
    "speechId": "t-098-sp-2",
    "topicId": "t-098",
    "topicOrder": 98,
    "partNumber": 2,
    "totalParts": 5,
    "title": "ذبحِ شرعی اور حلال و حرام جانور — حصہ 2 از 5",
    "estimatedMinutes": 55,
    "wordCount": 3274,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 484,
    "speechId": "t-098-sp-3",
    "topicId": "t-098",
    "topicOrder": 98,
    "partNumber": 3,
    "totalParts": 5,
    "title": "ذبحِ شرعی اور حلال و حرام جانور — حصہ 3 از 5",
    "estimatedMinutes": 54,
    "wordCount": 3244,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 485,
    "speechId": "t-098-sp-4",
    "topicId": "t-098",
    "topicOrder": 98,
    "partNumber": 4,
    "totalParts": 5,
    "title": "ذبحِ شرعی اور حلال و حرام جانور — حصہ 4 از 5",
    "estimatedMinutes": 60,
    "wordCount": 3622,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 43,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 486,
    "speechId": "t-098-sp-5",
    "topicId": "t-098",
    "topicOrder": 98,
    "partNumber": 5,
    "totalParts": 5,
    "title": "ذبحِ شرعی اور حلال و حرام جانور — حصہ 5 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2829,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 43,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 487,
    "speechId": "t-099-sp-1",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 1,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3606,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 488,
    "speechId": "t-099-sp-2",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 2,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3853,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 489,
    "speechId": "t-099-sp-3",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 3,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 3 از 9",
    "estimatedMinutes": 57,
    "wordCount": 3412,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 490,
    "speechId": "t-099-sp-4",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 4,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3709,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 491,
    "speechId": "t-099-sp-5",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 5,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 5 از 9",
    "estimatedMinutes": 60,
    "wordCount": 5368,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 492,
    "speechId": "t-099-sp-6",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 6,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 6 از 9",
    "estimatedMinutes": 59,
    "wordCount": 3510,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 493,
    "speechId": "t-099-sp-7",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 7,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 7 از 9",
    "estimatedMinutes": 59,
    "wordCount": 3526,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 494,
    "speechId": "t-099-sp-8",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 8,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 8 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2746,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 43,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 495,
    "speechId": "t-099-sp-9",
    "topicId": "t-099",
    "topicOrder": 99,
    "partNumber": 9,
    "totalParts": 9,
    "title": "قربانی (اضحیہ) کے احکام — حصہ 9 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3253,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 44,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 496,
    "speechId": "t-100-sp-1",
    "topicId": "t-100",
    "topicOrder": 100,
    "partNumber": 1,
    "totalParts": 2,
    "title": "عقیقہ اور اس کے مستحبات — حصہ 1 از 2",
    "estimatedMinutes": 60,
    "wordCount": 4411,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 497,
    "speechId": "t-100-sp-2",
    "topicId": "t-100",
    "topicOrder": 100,
    "partNumber": 2,
    "totalParts": 2,
    "title": "عقیقہ اور اس کے مستحبات — حصہ 2 از 2",
    "estimatedMinutes": 52,
    "wordCount": 3137,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 39,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 498,
    "speechId": "t-101-sp-1",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 1,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 1 از 8",
    "estimatedMinutes": 60,
    "wordCount": 4310,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 1,
      "masail": 13,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 499,
    "speechId": "t-101-sp-2",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 2,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 2 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3749,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 500,
    "speechId": "t-101-sp-3",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 3,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 3 از 8",
    "estimatedMinutes": 56,
    "wordCount": 3350,
    "counts": {
      "ayat": 0,
      "ahadith": 13,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 501,
    "speechId": "t-101-sp-4",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 4,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 4 از 8",
    "estimatedMinutes": 56,
    "wordCount": 3342,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 0,
      "masail": 10,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 502,
    "speechId": "t-101-sp-5",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 5,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 5 از 8",
    "estimatedMinutes": 58,
    "wordCount": 3480,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 503,
    "speechId": "t-101-sp-6",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 6,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 6 از 8",
    "estimatedMinutes": 58,
    "wordCount": 3493,
    "counts": {
      "ayat": 0,
      "ahadith": 14,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 504,
    "speechId": "t-101-sp-7",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 7,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 7 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3647,
    "counts": {
      "ayat": 1,
      "ahadith": 12,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 505,
    "speechId": "t-101-sp-8",
    "topicId": "t-101",
    "topicOrder": 101,
    "partNumber": 8,
    "totalParts": 8,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن — حصہ 8 از 8",
    "estimatedMinutes": 52,
    "wordCount": 3112,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 0,
      "masail": 7,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 506,
    "speechId": "t-102-sp-1",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 1,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 1 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3966,
    "counts": {
      "ayat": 1,
      "ahadith": 18,
      "aqaid": 2,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 507,
    "speechId": "t-102-sp-2",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 2,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 2 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3619,
    "counts": {
      "ayat": 0,
      "ahadith": 18,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 508,
    "speechId": "t-102-sp-3",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 3,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 3 از 7",
    "estimatedMinutes": 56,
    "wordCount": 3332,
    "counts": {
      "ayat": 0,
      "ahadith": 15,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 509,
    "speechId": "t-102-sp-4",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 4,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 4 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3687,
    "counts": {
      "ayat": 0,
      "ahadith": 16,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 510,
    "speechId": "t-102-sp-5",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 5,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 5 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4182,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 511,
    "speechId": "t-102-sp-6",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 6,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 6 از 7",
    "estimatedMinutes": 52,
    "wordCount": 3149,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 512,
    "speechId": "t-102-sp-7",
    "topicId": "t-102",
    "topicOrder": 102,
    "partNumber": 7,
    "totalParts": 7,
    "title": "لباس، عمامہ، انگوٹھی اور زیور — حصہ 7 از 7",
    "estimatedMinutes": 56,
    "wordCount": 3351,
    "counts": {
      "ayat": 0,
      "ahadith": 18,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 513,
    "speechId": "t-103-sp-1",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 1,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 1 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3734,
    "counts": {
      "ayat": 1,
      "ahadith": 14,
      "aqaid": 2,
      "masail": 12,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 514,
    "speechId": "t-103-sp-2",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 2,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 2 از 8",
    "estimatedMinutes": 57,
    "wordCount": 3417,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 515,
    "speechId": "t-103-sp-3",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 3,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 3 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3898,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 516,
    "speechId": "t-103-sp-4",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 4,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 4 از 8",
    "estimatedMinutes": 56,
    "wordCount": 3362,
    "counts": {
      "ayat": 0,
      "ahadith": 13,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 517,
    "speechId": "t-103-sp-5",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 5,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 5 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3753,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 2,
      "masail": 16,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 518,
    "speechId": "t-103-sp-6",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 6,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 6 از 8",
    "estimatedMinutes": 59,
    "wordCount": 3523,
    "counts": {
      "ayat": 0,
      "ahadith": 12,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 519,
    "speechId": "t-103-sp-7",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 7,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 7 از 8",
    "estimatedMinutes": 60,
    "wordCount": 3814,
    "counts": {
      "ayat": 1,
      "ahadith": 11,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 520,
    "speechId": "t-103-sp-8",
    "topicId": "t-103",
    "topicOrder": 103,
    "partNumber": 8,
    "totalParts": 8,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب — حصہ 8 از 8",
    "estimatedMinutes": 50,
    "wordCount": 2967,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 521,
    "speechId": "t-104-sp-1",
    "topicId": "t-104",
    "topicOrder": 104,
    "partNumber": 1,
    "totalParts": 4,
    "title": "تجارت، قرض اور معاشرتی آداب — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4104,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 4,
      "masail": 15,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 522,
    "speechId": "t-104-sp-2",
    "topicId": "t-104",
    "topicOrder": 104,
    "partNumber": 2,
    "totalParts": 4,
    "title": "تجارت، قرض اور معاشرتی آداب — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3933,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 3,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 523,
    "speechId": "t-104-sp-3",
    "topicId": "t-104",
    "topicOrder": 104,
    "partNumber": 3,
    "totalParts": 4,
    "title": "تجارت، قرض اور معاشرتی آداب — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4591,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 3,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 524,
    "speechId": "t-104-sp-4",
    "topicId": "t-104",
    "topicOrder": 104,
    "partNumber": 4,
    "totalParts": 4,
    "title": "تجارت، قرض اور معاشرتی آداب — حصہ 4 از 4",
    "estimatedMinutes": 50,
    "wordCount": 2746,
    "counts": {
      "ayat": 0,
      "ahadith": 18,
      "aqaid": 3,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 525,
    "speechId": "t-105-sp-1",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 1,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 1 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3938,
    "counts": {
      "ayat": 1,
      "ahadith": 18,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 526,
    "speechId": "t-105-sp-2",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 2,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 2 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3746,
    "counts": {
      "ayat": 1,
      "ahadith": 20,
      "aqaid": 2,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 527,
    "speechId": "t-105-sp-3",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 3,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 3 از 7",
    "estimatedMinutes": 56,
    "wordCount": 3386,
    "counts": {
      "ayat": 1,
      "ahadith": 22,
      "aqaid": 2,
      "masail": 8,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 528,
    "speechId": "t-105-sp-4",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 4,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 4 از 7",
    "estimatedMinutes": 55,
    "wordCount": 3291,
    "counts": {
      "ayat": 0,
      "ahadith": 16,
      "aqaid": 2,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 529,
    "speechId": "t-105-sp-5",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 5,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 5 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3581,
    "counts": {
      "ayat": 1,
      "ahadith": 19,
      "aqaid": 2,
      "masail": 7,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 530,
    "speechId": "t-105-sp-6",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 6,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 6 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3692,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 2,
      "masail": 5,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 531,
    "speechId": "t-105-sp-7",
    "topicId": "t-105",
    "topicOrder": 105,
    "partNumber": 7,
    "totalParts": 7,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ — حصہ 7 از 7",
    "estimatedMinutes": 52,
    "wordCount": 3127,
    "counts": {
      "ayat": 0,
      "ahadith": 16,
      "aqaid": 2,
      "masail": 6,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 532,
    "speechId": "t-106-sp-1",
    "topicId": "t-106",
    "topicOrder": 106,
    "partNumber": 1,
    "totalParts": 3,
    "title": "غیبت، چغلی، بغض، حسد، غصہ اور تکبر — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4286,
    "counts": {
      "ayat": 2,
      "ahadith": 11,
      "aqaid": 4,
      "masail": 10,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 533,
    "speechId": "t-106-sp-2",
    "topicId": "t-106",
    "topicOrder": 106,
    "partNumber": 2,
    "totalParts": 3,
    "title": "غیبت، چغلی، بغض، حسد، غصہ اور تکبر — حصہ 2 از 3",
    "estimatedMinutes": 54,
    "wordCount": 3251,
    "counts": {
      "ayat": 2,
      "ahadith": 16,
      "aqaid": 3,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 534,
    "speechId": "t-106-sp-3",
    "topicId": "t-106",
    "topicOrder": 106,
    "partNumber": 3,
    "totalParts": 3,
    "title": "غیبت، چغلی، بغض، حسد، غصہ اور تکبر — حصہ 3 از 3",
    "estimatedMinutes": 53,
    "wordCount": 3165,
    "counts": {
      "ayat": 1,
      "ahadith": 14,
      "aqaid": 3,
      "masail": 6,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 535,
    "speechId": "t-107-sp-1",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 1,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 1 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4077,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 4,
      "masail": 6,
      "waqiat": 4
    }
  },
  {
    "globalOrder": 536,
    "speechId": "t-107-sp-2",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 2,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 2 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4029,
    "counts": {
      "ayat": 1,
      "ahadith": 18,
      "aqaid": 4,
      "masail": 5,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 537,
    "speechId": "t-107-sp-3",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 3,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 3 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3588,
    "counts": {
      "ayat": 0,
      "ahadith": 23,
      "aqaid": 4,
      "masail": 10,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 538,
    "speechId": "t-107-sp-4",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 4,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 4 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3690,
    "counts": {
      "ayat": 1,
      "ahadith": 19,
      "aqaid": 3,
      "masail": 6,
      "waqiat": 4
    }
  },
  {
    "globalOrder": 539,
    "speechId": "t-107-sp-5",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 5,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 5 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3576,
    "counts": {
      "ayat": 0,
      "ahadith": 35,
      "aqaid": 4,
      "masail": 4,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 540,
    "speechId": "t-107-sp-6",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 6,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 6 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3772,
    "counts": {
      "ayat": 1,
      "ahadith": 25,
      "aqaid": 4,
      "masail": 6,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 541,
    "speechId": "t-107-sp-7",
    "topicId": "t-107",
    "topicOrder": 107,
    "partNumber": 7,
    "totalParts": 7,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ — حصہ 7 از 7",
    "estimatedMinutes": 55,
    "wordCount": 3305,
    "counts": {
      "ayat": 0,
      "ahadith": 21,
      "aqaid": 3,
      "masail": 8,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 542,
    "speechId": "t-108-sp-1",
    "topicId": "t-108",
    "topicOrder": 108,
    "partNumber": 1,
    "totalParts": 4,
    "title": "ختنہ، زینت اور مسابقت کے احکام — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4435,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 1,
      "masail": 20,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 543,
    "speechId": "t-108-sp-2",
    "topicId": "t-108",
    "topicOrder": 108,
    "partNumber": 2,
    "totalParts": 4,
    "title": "ختنہ، زینت اور مسابقت کے احکام — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3647,
    "counts": {
      "ayat": 0,
      "ahadith": 14,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 544,
    "speechId": "t-108-sp-3",
    "topicId": "t-108",
    "topicOrder": 108,
    "partNumber": 3,
    "totalParts": 4,
    "title": "ختنہ، زینت اور مسابقت کے احکام — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3638,
    "counts": {
      "ayat": 0,
      "ahadith": 16,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 545,
    "speechId": "t-108-sp-4",
    "topicId": "t-108",
    "topicOrder": 108,
    "partNumber": 4,
    "totalParts": 4,
    "title": "ختنہ، زینت اور مسابقت کے احکام — حصہ 4 از 4",
    "estimatedMinutes": 57,
    "wordCount": 3444,
    "counts": {
      "ayat": 0,
      "ahadith": 15,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 546,
    "speechId": "t-109-sp-1",
    "topicId": "t-109",
    "topicOrder": 109,
    "partNumber": 1,
    "totalParts": 4,
    "title": "کسبِ حلال، علم و تعلیم اور امر بالمعروف — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3896,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 4,
      "masail": 12,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 547,
    "speechId": "t-109-sp-2",
    "topicId": "t-109",
    "topicOrder": 109,
    "partNumber": 2,
    "totalParts": 4,
    "title": "کسبِ حلال، علم و تعلیم اور امر بالمعروف — حصہ 2 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4155,
    "counts": {
      "ayat": 1,
      "ahadith": 14,
      "aqaid": 4,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 548,
    "speechId": "t-109-sp-3",
    "topicId": "t-109",
    "topicOrder": 109,
    "partNumber": 3,
    "totalParts": 4,
    "title": "کسبِ حلال، علم و تعلیم اور امر بالمعروف — حصہ 3 از 4",
    "estimatedMinutes": 56,
    "wordCount": 3381,
    "counts": {
      "ayat": 1,
      "ahadith": 17,
      "aqaid": 4,
      "masail": 7,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 549,
    "speechId": "t-109-sp-4",
    "topicId": "t-109",
    "topicOrder": 109,
    "partNumber": 4,
    "totalParts": 4,
    "title": "کسبِ حلال، علم و تعلیم اور امر بالمعروف — حصہ 4 از 4",
    "estimatedMinutes": 58,
    "wordCount": 3490,
    "counts": {
      "ayat": 1,
      "ahadith": 16,
      "aqaid": 4,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 550,
    "speechId": "t-110-sp-1",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 1,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3834,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 9,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 551,
    "speechId": "t-110-sp-2",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 2,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3689,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 552,
    "speechId": "t-110-sp-3",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 3,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 3 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2910,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 553,
    "speechId": "t-110-sp-4",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 4,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4279,
    "counts": {
      "ayat": 1,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 554,
    "speechId": "t-110-sp-5",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 5,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 5 از 9",
    "estimatedMinutes": 51,
    "wordCount": 3050,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 555,
    "speechId": "t-110-sp-6",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 6,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 6 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3369,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 556,
    "speechId": "t-110-sp-7",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 7,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 7 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3754,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 557,
    "speechId": "t-110-sp-8",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 8,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 8 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3815,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 558,
    "speechId": "t-110-sp-9",
    "topicId": "t-110",
    "topicOrder": 110,
    "partNumber": 9,
    "totalParts": 9,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر — حصہ 9 از 9",
    "estimatedMinutes": 55,
    "wordCount": 3325,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 559,
    "speechId": "t-111-sp-1",
    "topicId": "t-111",
    "topicOrder": 111,
    "partNumber": 1,
    "totalParts": 3,
    "title": "شکار (صید) کا بیان — حصہ 1 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3957,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 560,
    "speechId": "t-111-sp-2",
    "topicId": "t-111",
    "topicOrder": 111,
    "partNumber": 2,
    "totalParts": 3,
    "title": "شکار (صید) کا بیان — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3956,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 561,
    "speechId": "t-111-sp-3",
    "topicId": "t-111",
    "topicOrder": 111,
    "partNumber": 3,
    "totalParts": 3,
    "title": "شکار (صید) کا بیان — حصہ 3 از 3",
    "estimatedMinutes": 60,
    "wordCount": 4063,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 562,
    "speechId": "t-112-sp-1",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 1,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 1 از 12",
    "estimatedMinutes": 60,
    "wordCount": 5093,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 563,
    "speechId": "t-112-sp-2",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 2,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 2 از 12",
    "estimatedMinutes": 60,
    "wordCount": 3808,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 564,
    "speechId": "t-112-sp-3",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 3,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 3 از 12",
    "estimatedMinutes": 55,
    "wordCount": 3326,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 565,
    "speechId": "t-112-sp-4",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 4,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 4 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4002,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 566,
    "speechId": "t-112-sp-5",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 5,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 5 از 12",
    "estimatedMinutes": 60,
    "wordCount": 3679,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 567,
    "speechId": "t-112-sp-6",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 6,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 6 از 12",
    "estimatedMinutes": 51,
    "wordCount": 3060,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 568,
    "speechId": "t-112-sp-7",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 7,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 7 از 12",
    "estimatedMinutes": 59,
    "wordCount": 3527,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 569,
    "speechId": "t-112-sp-8",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 8,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 8 از 12",
    "estimatedMinutes": 53,
    "wordCount": 3197,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 570,
    "speechId": "t-112-sp-9",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 9,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 9 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2973,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 571,
    "speechId": "t-112-sp-10",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 10,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 10 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4067,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 572,
    "speechId": "t-112-sp-11",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 11,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 11 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2823,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 573,
    "speechId": "t-112-sp-12",
    "topicId": "t-112",
    "topicOrder": 112,
    "partNumber": 12,
    "totalParts": 12,
    "title": "رہن (گرو رکھنے) کا بیان — حصہ 12 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2807,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 4,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 574,
    "speechId": "t-113-sp-1",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 1,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 1 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4207,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 575,
    "speechId": "t-113-sp-2",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 2,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 2 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2877,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 576,
    "speechId": "t-113-sp-3",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 3,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 3 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4388,
    "counts": {
      "ayat": 0,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 577,
    "speechId": "t-113-sp-4",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 4,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 4 از 13",
    "estimatedMinutes": 59,
    "wordCount": 3532,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 578,
    "speechId": "t-113-sp-5",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 5,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 5 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3391,
    "counts": {
      "ayat": 0,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 579,
    "speechId": "t-113-sp-6",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 6,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 6 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3583,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 580,
    "speechId": "t-113-sp-7",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 7,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 7 از 13",
    "estimatedMinutes": 53,
    "wordCount": 3188,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 581,
    "speechId": "t-113-sp-8",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 8,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 8 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3400,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 582,
    "speechId": "t-113-sp-9",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 9,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 9 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4052,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 22,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 583,
    "speechId": "t-113-sp-10",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 10,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 10 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4257,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 584,
    "speechId": "t-113-sp-11",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 11,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 11 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4241,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 585,
    "speechId": "t-113-sp-12",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 12,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 12 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2487,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 586,
    "speechId": "t-113-sp-13",
    "topicId": "t-113",
    "topicOrder": 113,
    "partNumber": 13,
    "totalParts": 13,
    "title": "جنایات، قتل اور قصاص — حصہ 13 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2073,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 5,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 587,
    "speechId": "t-114-sp-1",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 1,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 1 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4500,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 17,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 588,
    "speechId": "t-114-sp-2",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 2,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 2 از 12",
    "estimatedMinutes": 58,
    "wordCount": 3470,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 589,
    "speechId": "t-114-sp-3",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 3,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 3 از 12",
    "estimatedMinutes": 50,
    "wordCount": 2957,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 590,
    "speechId": "t-114-sp-4",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 4,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 4 از 12",
    "estimatedMinutes": 57,
    "wordCount": 3435,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 591,
    "speechId": "t-114-sp-5",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 5,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 5 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4230,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 592,
    "speechId": "t-114-sp-6",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 6,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 6 از 12",
    "estimatedMinutes": 52,
    "wordCount": 3137,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 593,
    "speechId": "t-114-sp-7",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 7,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 7 از 12",
    "estimatedMinutes": 52,
    "wordCount": 3131,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 594,
    "speechId": "t-114-sp-8",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 8,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 8 از 12",
    "estimatedMinutes": 52,
    "wordCount": 3126,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 595,
    "speechId": "t-114-sp-9",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 9,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 9 از 12",
    "estimatedMinutes": 56,
    "wordCount": 3371,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 596,
    "speechId": "t-114-sp-10",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 10,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 10 از 12",
    "estimatedMinutes": 60,
    "wordCount": 3917,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 597,
    "speechId": "t-114-sp-11",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 11,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 11 از 12",
    "estimatedMinutes": 51,
    "wordCount": 3047,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 598,
    "speechId": "t-114-sp-12",
    "topicId": "t-114",
    "topicOrder": 114,
    "partNumber": 12,
    "totalParts": 12,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان — حصہ 12 از 12",
    "estimatedMinutes": 59,
    "wordCount": 3517,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 30,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 599,
    "speechId": "t-115-sp-1",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 1,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 1 از 7",
    "estimatedMinutes": 54,
    "wordCount": 3267,
    "counts": {
      "ayat": 1,
      "ahadith": 8,
      "aqaid": 1,
      "masail": 13,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 600,
    "speechId": "t-115-sp-2",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 2,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 2 از 7",
    "estimatedMinutes": 57,
    "wordCount": 3413,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 11,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 601,
    "speechId": "t-115-sp-3",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 3,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 3 از 7",
    "estimatedMinutes": 60,
    "wordCount": 3850,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 13,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 602,
    "speechId": "t-115-sp-4",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 4,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 4 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4349,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 603,
    "speechId": "t-115-sp-5",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 5,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 5 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4053,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 604,
    "speechId": "t-115-sp-6",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 6,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 6 از 7",
    "estimatedMinutes": 52,
    "wordCount": 3103,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 15,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 605,
    "speechId": "t-115-sp-7",
    "topicId": "t-115",
    "topicOrder": 115,
    "partNumber": 7,
    "totalParts": 7,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع — حصہ 7 از 7",
    "estimatedMinutes": 50,
    "wordCount": 1919,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 606,
    "speechId": "t-116-sp-1",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 1,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 1 از 7",
    "estimatedMinutes": 57,
    "wordCount": 3401,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 25,
      "waqiat": 4
    }
  },
  {
    "globalOrder": 607,
    "speechId": "t-116-sp-2",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 2,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 2 از 7",
    "estimatedMinutes": 55,
    "wordCount": 3294,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 608,
    "speechId": "t-116-sp-3",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 3,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 3 از 7",
    "estimatedMinutes": 57,
    "wordCount": 3439,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 609,
    "speechId": "t-116-sp-4",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 4,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 4 از 7",
    "estimatedMinutes": 60,
    "wordCount": 4016,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 610,
    "speechId": "t-116-sp-5",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 5,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 5 از 7",
    "estimatedMinutes": 59,
    "wordCount": 3553,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 611,
    "speechId": "t-116-sp-6",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 6,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 6 از 7",
    "estimatedMinutes": 59,
    "wordCount": 3522,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 27,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 612,
    "speechId": "t-116-sp-7",
    "topicId": "t-116",
    "topicOrder": 116,
    "partNumber": 7,
    "totalParts": 7,
    "title": "وصیت کے الفاظ اور اقرارِ دین — حصہ 7 از 7",
    "estimatedMinutes": 59,
    "wordCount": 3551,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 32,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 613,
    "speechId": "t-117-sp-1",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 1,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 1 از 12",
    "estimatedMinutes": 60,
    "wordCount": 3909,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 26,
      "waqiat": 3
    }
  },
  {
    "globalOrder": 614,
    "speechId": "t-117-sp-2",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 2,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 2 از 12",
    "estimatedMinutes": 60,
    "wordCount": 4379,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 23,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 615,
    "speechId": "t-117-sp-3",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 3,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 3 از 12",
    "estimatedMinutes": 54,
    "wordCount": 3217,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 616,
    "speechId": "t-117-sp-4",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 4,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 4 از 12",
    "estimatedMinutes": 55,
    "wordCount": 3305,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 20,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 617,
    "speechId": "t-117-sp-5",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 5,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 5 از 12",
    "estimatedMinutes": 58,
    "wordCount": 3454,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 618,
    "speechId": "t-117-sp-6",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 6,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 6 از 12",
    "estimatedMinutes": 55,
    "wordCount": 3295,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 619,
    "speechId": "t-117-sp-7",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 7,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 7 از 12",
    "estimatedMinutes": 60,
    "wordCount": 3785,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 620,
    "speechId": "t-117-sp-8",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 8,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 8 از 12",
    "estimatedMinutes": 57,
    "wordCount": 3412,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 26,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 621,
    "speechId": "t-117-sp-9",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 9,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 9 از 12",
    "estimatedMinutes": 57,
    "wordCount": 3390,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 31,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 622,
    "speechId": "t-117-sp-10",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 10,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 10 از 12",
    "estimatedMinutes": 55,
    "wordCount": 3301,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 623,
    "speechId": "t-117-sp-11",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 11,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 11 از 12",
    "estimatedMinutes": 59,
    "wordCount": 3539,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 624,
    "speechId": "t-117-sp-12",
    "topicId": "t-117",
    "topicOrder": 117,
    "partNumber": 12,
    "totalParts": 12,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت — حصہ 12 از 12",
    "estimatedMinutes": 51,
    "wordCount": 3088,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 2
    }
  },
  {
    "globalOrder": 625,
    "speechId": "t-118-sp-1",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 1,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 1 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4619,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 1,
      "masail": 5,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 626,
    "speechId": "t-118-sp-2",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 2,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 2 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3705,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 627,
    "speechId": "t-118-sp-3",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 3,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 3 از 13",
    "estimatedMinutes": 55,
    "wordCount": 3275,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 29,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 628,
    "speechId": "t-118-sp-4",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 4,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 4 از 13",
    "estimatedMinutes": 59,
    "wordCount": 3556,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 25,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 629,
    "speechId": "t-118-sp-5",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 5,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 5 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3687,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 630,
    "speechId": "t-118-sp-6",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 6,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 6 از 13",
    "estimatedMinutes": 60,
    "wordCount": 4999,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 9,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 631,
    "speechId": "t-118-sp-7",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 7,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 7 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2785,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 11,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 632,
    "speechId": "t-118-sp-8",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 8,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 8 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3573,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 633,
    "speechId": "t-118-sp-9",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 9,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 9 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3439,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 634,
    "speechId": "t-118-sp-10",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 10,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 10 از 13",
    "estimatedMinutes": 56,
    "wordCount": 3357,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 14,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 635,
    "speechId": "t-118-sp-11",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 11,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 11 از 13",
    "estimatedMinutes": 60,
    "wordCount": 3650,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 26,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 636,
    "speechId": "t-118-sp-12",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 12,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 12 از 13",
    "estimatedMinutes": 57,
    "wordCount": 3395,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 18,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 637,
    "speechId": "t-118-sp-13",
    "topicId": "t-118",
    "topicOrder": 118,
    "partNumber": 13,
    "totalParts": 13,
    "title": "علمِ فقہ اور طبقاتِ فقہاء — حصہ 13 از 13",
    "estimatedMinutes": 50,
    "wordCount": 2541,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 638,
    "speechId": "t-119-sp-1",
    "topicId": "t-119",
    "topicOrder": 119,
    "partNumber": 1,
    "totalParts": 4,
    "title": "اجتہاد، تقلید اور آدابِ مفتی و فتویٰ — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 6126,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 8,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 639,
    "speechId": "t-119-sp-2",
    "topicId": "t-119",
    "topicOrder": 119,
    "partNumber": 2,
    "totalParts": 4,
    "title": "اجتہاد، تقلید اور آدابِ مفتی و فتویٰ — حصہ 2 از 4",
    "estimatedMinutes": 50,
    "wordCount": 1837,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 18,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 640,
    "speechId": "t-119-sp-3",
    "topicId": "t-119",
    "topicOrder": 119,
    "partNumber": 3,
    "totalParts": 4,
    "title": "اجتہاد، تقلید اور آدابِ مفتی و فتویٰ — حصہ 3 از 4",
    "estimatedMinutes": 60,
    "wordCount": 4161,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 641,
    "speechId": "t-119-sp-4",
    "topicId": "t-119",
    "topicOrder": 119,
    "partNumber": 4,
    "totalParts": 4,
    "title": "اجتہاد، تقلید اور آدابِ مفتی و فتویٰ — حصہ 4 از 4",
    "estimatedMinutes": 50,
    "wordCount": 1809,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 642,
    "speechId": "t-120-sp-1",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 1,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 1 از 9",
    "estimatedMinutes": 60,
    "wordCount": 6533,
    "counts": {
      "ayat": 1,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 4,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 643,
    "speechId": "t-120-sp-2",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 2,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 2 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3937,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 3,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 644,
    "speechId": "t-120-sp-3",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 3,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 3 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2644,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 10,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 645,
    "speechId": "t-120-sp-4",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 4,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 4 از 9",
    "estimatedMinutes": 60,
    "wordCount": 3966,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 12,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 646,
    "speechId": "t-120-sp-5",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 5,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 5 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2372,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 28,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 647,
    "speechId": "t-120-sp-6",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 6,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 6 از 9",
    "estimatedMinutes": 60,
    "wordCount": 4302,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 648,
    "speechId": "t-120-sp-7",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 7,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 7 از 9",
    "estimatedMinutes": 54,
    "wordCount": 3259,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 30,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 649,
    "speechId": "t-120-sp-8",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 8,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 8 از 9",
    "estimatedMinutes": 56,
    "wordCount": 3382,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 24,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 650,
    "speechId": "t-120-sp-9",
    "topicId": "t-120",
    "topicOrder": 120,
    "partNumber": 9,
    "totalParts": 9,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ — حصہ 9 از 9",
    "estimatedMinutes": 50,
    "wordCount": 2193,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 651,
    "speechId": "t-121-sp-1",
    "topicId": "t-121",
    "topicOrder": 121,
    "partNumber": 1,
    "totalParts": 5,
    "title": "ترکہ، حقوق اور اصحابِ فرائض — حصہ 1 از 5",
    "estimatedMinutes": 58,
    "wordCount": 3496,
    "counts": {
      "ayat": 1,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 21,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 652,
    "speechId": "t-121-sp-2",
    "topicId": "t-121",
    "topicOrder": 121,
    "partNumber": 2,
    "totalParts": 5,
    "title": "ترکہ، حقوق اور اصحابِ فرائض — حصہ 2 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2959,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 0,
      "masail": 57,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 653,
    "speechId": "t-121-sp-3",
    "topicId": "t-121",
    "topicOrder": 121,
    "partNumber": 3,
    "totalParts": 5,
    "title": "ترکہ، حقوق اور اصحابِ فرائض — حصہ 3 از 5",
    "estimatedMinutes": 60,
    "wordCount": 4292,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 31,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 654,
    "speechId": "t-121-sp-4",
    "topicId": "t-121",
    "topicOrder": 121,
    "partNumber": 4,
    "totalParts": 5,
    "title": "ترکہ، حقوق اور اصحابِ فرائض — حصہ 4 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2822,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 655,
    "speechId": "t-121-sp-5",
    "topicId": "t-121",
    "topicOrder": 121,
    "partNumber": 5,
    "totalParts": 5,
    "title": "ترکہ، حقوق اور اصحابِ فرائض — حصہ 5 از 5",
    "estimatedMinutes": 50,
    "wordCount": 2720,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 50,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 656,
    "speechId": "t-122-sp-1",
    "topicId": "t-122",
    "topicOrder": 122,
    "partNumber": 1,
    "totalParts": 1,
    "title": "عصبات اور حجب کا بیان",
    "estimatedMinutes": 60,
    "wordCount": 4218,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 74,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 657,
    "speechId": "t-123-sp-1",
    "topicId": "t-123",
    "topicOrder": 123,
    "partNumber": 1,
    "totalParts": 4,
    "title": "عول، تخارج، رد اور مناسخہ — حصہ 1 از 4",
    "estimatedMinutes": 60,
    "wordCount": 3662,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 26,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 658,
    "speechId": "t-123-sp-2",
    "topicId": "t-123",
    "topicOrder": 123,
    "partNumber": 2,
    "totalParts": 4,
    "title": "عول، تخارج، رد اور مناسخہ — حصہ 2 از 4",
    "estimatedMinutes": 58,
    "wordCount": 3505,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 19,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 659,
    "speechId": "t-123-sp-3",
    "topicId": "t-123",
    "topicOrder": 123,
    "partNumber": 3,
    "totalParts": 4,
    "title": "عول، تخارج، رد اور مناسخہ — حصہ 3 از 4",
    "estimatedMinutes": 57,
    "wordCount": 3410,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 36,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 660,
    "speechId": "t-123-sp-4",
    "topicId": "t-123",
    "topicOrder": 123,
    "partNumber": 4,
    "totalParts": 4,
    "title": "عول، تخارج، رد اور مناسخہ — حصہ 4 از 4",
    "estimatedMinutes": 57,
    "wordCount": 3414,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 67,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 661,
    "speechId": "t-124-sp-1",
    "topicId": "t-124",
    "topicOrder": 124,
    "partNumber": 1,
    "totalParts": 3,
    "title": "ذوی الارحام کی وراثت — حصہ 1 از 3",
    "estimatedMinutes": 58,
    "wordCount": 3458,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 15,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 662,
    "speechId": "t-124-sp-2",
    "topicId": "t-124",
    "topicOrder": 124,
    "partNumber": 2,
    "totalParts": 3,
    "title": "ذوی الارحام کی وراثت — حصہ 2 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3398,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 24,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 663,
    "speechId": "t-124-sp-3",
    "topicId": "t-124",
    "topicOrder": 124,
    "partNumber": 3,
    "totalParts": 3,
    "title": "ذوی الارحام کی وراثت — حصہ 3 از 3",
    "estimatedMinutes": 57,
    "wordCount": 3400,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 59,
      "waqiat": 0
    }
  },
  {
    "globalOrder": 664,
    "speechId": "t-125-sp-1",
    "topicId": "t-125",
    "topicOrder": 125,
    "partNumber": 1,
    "totalParts": 3,
    "title": "خنثیٰ، حمل، مفقود اور مرتد کی میراث — حصہ 1 از 3",
    "estimatedMinutes": 52,
    "wordCount": 3134,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 16,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 665,
    "speechId": "t-125-sp-2",
    "topicId": "t-125",
    "topicOrder": 125,
    "partNumber": 2,
    "totalParts": 3,
    "title": "خنثیٰ، حمل، مفقود اور مرتد کی میراث — حصہ 2 از 3",
    "estimatedMinutes": 60,
    "wordCount": 3934,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 14,
      "waqiat": 1
    }
  },
  {
    "globalOrder": 666,
    "speechId": "t-125-sp-3",
    "topicId": "t-125",
    "topicOrder": 125,
    "partNumber": 3,
    "totalParts": 3,
    "title": "خنثیٰ، حمل، مفقود اور مرتد کی میراث — حصہ 3 از 3",
    "estimatedMinutes": 50,
    "wordCount": 2258,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 21,
      "waqiat": 0
    }
  }
];
