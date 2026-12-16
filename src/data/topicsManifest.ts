import {
  AqeedahEntry,
  FullPageEntry,
  HadithEntry,
  MasalahEntry,
  QuranAyah,
  SawalnamaEntry,
  WaqiahEntry,
} from './types';

export interface TopicCounts {
  ayat: number;
  ahadith: number;
  aqaid: number;
  masail: number;
  waqiat: number;
  sawalnama: number;
  pages: number;
  words: number;
}

export interface TopicMeta {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  discipline: string;
  chunkId: number;
  startPage: number;
  endPage: number;
  counts: TopicCounts;
}

export interface TopicFullData extends TopicMeta {
  ayat: QuranAyah[];
  ahadith: HadithEntry[];
  aqaid: AqeedahEntry[];
  masail: MasalahEntry[];
  waqiat: WaqiahEntry[];
  sawalnama: SawalnamaEntry[];
  pages: FullPageEntry[];
}

export type TopicTabKey =
  | 'overview'
  | 'speech'
  | 'ayat'
  | 'ahadith'
  | 'aqaid'
  | 'masail'
  | 'waqiat'
  | 'sawalnama'
  | 'fulltext';

export const TOPIC_TAB_LABELS: Record<TopicTabKey, string> = {
  overview: 'مکمل موضوعاتی ترتیب',
  speech: 'تیار تقریر (تقریری انداز)',
  ayat: 'آیاتِ قرآنی',
  ahadith: 'احادیثِ نبوی',
  aqaid: 'عقائد و اصول',
  masail: 'شرعی مسائل',
  waqiat: 'مستند واقعات',
  sawalnama: 'سوالنامہ (سوال و جواب)',
  fulltext: 'مکمل متن (حرف بحرف)',
};

export const TOPIC_DISCIPLINES: string[] = [
  "عقائد و ایمانیات",
  "طہارت و نماز",
  "زکوٰۃ، روزہ و حج",
  "نکاح، طلاق و معاشرت",
  "قسم، حدود، وقف اور معاملات",
  "ذبح، قربانی اور جنایات",
  "آدابِ زندگی و اخلاق",
  "وصیت، وراثت اور اصولِ فقہ"
];

export const TOTAL_TOPIC_STATS: TopicCounts = {
  "ayat": 260,
  "ahadith": 2346,
  "aqaid": 575,
  "masail": 12593,
  "waqiat": 751,
  "sawalnama": 13593,
  "pages": 1281,
  "words": 1091340
};

export const ALL_TOPICS: TopicMeta[] = [
  {
    "id": "t-001",
    "order": 1,
    "title": "توحید — ذات و صفاتِ الٰہی",
    "subtitle": "توحیدِ باری تعالیٰ، صفاتِ ذاتیہ، علمِ غیب، قضا و قدر اور دیدارِ الٰہی کا بیان",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 1,
    "endPage": 5,
    "counts": {
      "ayat": 2,
      "ahadith": 3,
      "aqaid": 34,
      "masail": 94,
      "waqiat": 0,
      "sawalnama": 94,
      "pages": 5,
      "words": 2780
    }
  },
  {
    "id": "t-002",
    "order": 2,
    "title": "رسالت و نبوت اور کتبِ سماویہ",
    "subtitle": "انبیاء کرام علیہم السلام کے عقائد، وحی، آسمانی کتابیں، معراج اور شفاعتِ کبریٰ",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 5,
    "endPage": 13,
    "counts": {
      "ayat": 4,
      "ahadith": 10,
      "aqaid": 59,
      "masail": 89,
      "waqiat": 4,
      "sawalnama": 108,
      "pages": 9,
      "words": 4758
    }
  },
  {
    "id": "t-003",
    "order": 3,
    "title": "ملائکہ (فرشتے)",
    "subtitle": "فرشتوں کی تخلیق، عصمت، خدمات اور تعظیم سے متعلق عقائد",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 14,
    "endPage": 14,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 8,
      "masail": 12,
      "waqiat": 0,
      "sawalnama": 12,
      "pages": 1,
      "words": 514
    }
  },
  {
    "id": "t-004",
    "order": 4,
    "title": "جن و شیاطین",
    "subtitle": "جنات کی تخلیق، اقسام اور ان کے وجود سے متعلق شرعی عقائد",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 14,
    "endPage": 15,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 10,
      "masail": 3,
      "waqiat": 0,
      "sawalnama": 12,
      "pages": 2,
      "words": 133
    }
  },
  {
    "id": "t-005",
    "order": 5,
    "title": "عالمِ برزخ و عذابِ قبر",
    "subtitle": "موت، روح کا تعلق، سوالاتِ قبر اور ثواب و عذابِ برزخ کا بیان",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 15,
    "endPage": 19,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 16,
      "masail": 55,
      "waqiat": 1,
      "sawalnama": 60,
      "pages": 5,
      "words": 2235
    }
  },
  {
    "id": "t-006",
    "order": 6,
    "title": "حشر و نشر اور علاماتِ قیامت",
    "subtitle": "اشراطِ ساعت، نزولِ عیسیٰ، نفخِ صور، حشر، میزان اور شفاعت کا بیان",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 20,
    "endPage": 27,
    "counts": {
      "ayat": 2,
      "ahadith": 6,
      "aqaid": 18,
      "masail": 94,
      "waqiat": 1,
      "sawalnama": 106,
      "pages": 8,
      "words": 4731
    }
  },
  {
    "id": "t-007",
    "order": 7,
    "title": "جنت و دوزخ",
    "subtitle": "جنت کی نعمتیں، حور و غلمان، دیدارِ الٰہی اور دوزخ کے عذاب کا بیان",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 27,
    "endPage": 31,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 7,
      "masail": 52,
      "waqiat": 1,
      "sawalnama": 53,
      "pages": 5,
      "words": 3850
    }
  },
  {
    "id": "t-008",
    "order": 8,
    "title": "ایمان و کفر اور باطل فرقے",
    "subtitle": "حقیقتِ ایمان، نفاق، کفر کے اسباب اور گمراہ فرقوں کا رد",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 32,
    "endPage": 45,
    "counts": {
      "ayat": 10,
      "ahadith": 12,
      "aqaid": 20,
      "masail": 89,
      "waqiat": 2,
      "sawalnama": 102,
      "pages": 14,
      "words": 7595
    }
  },
  {
    "id": "t-009",
    "order": 9,
    "title": "امامت، خلافت اور فضائلِ صحابہ و اہلِ بیت",
    "subtitle": "امامتِ کبریٰ و صغریٰ، خلفائے راشدین اور صحابہ و اہلِ بیت کے عقائد",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 46,
    "endPage": 50,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 19,
      "masail": 48,
      "waqiat": 0,
      "sawalnama": 54,
      "pages": 5,
      "words": 2191
    }
  },
  {
    "id": "t-010",
    "order": 10,
    "title": "ولایت اور کراماتِ اولیاء",
    "subtitle": "مقامِ ولایت، شریعت و طریقت کی تطبیق اور اولیائے کرام کی کرامات کا بیان",
    "discipline": "عقائد و ایمانیات",
    "chunkId": 1,
    "startPage": 50,
    "endPage": 52,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 5,
      "masail": 29,
      "waqiat": 0,
      "sawalnama": 31,
      "pages": 3,
      "words": 940
    }
  },
  {
    "id": "t-011",
    "order": 11,
    "title": "احکامِ شرعیہ اور مقدمہ طہارت",
    "subtitle": "فرض، واجب، سنت، مستحب، حرام اور مکروہ کی شرعی تعریفات",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 53,
    "endPage": 57,
    "counts": {
      "ayat": 2,
      "ahadith": 5,
      "aqaid": 5,
      "masail": 49,
      "waqiat": 1,
      "sawalnama": 51,
      "pages": 5,
      "words": 2901
    }
  },
  {
    "id": "t-012",
    "order": 12,
    "title": "وضو کا بیان",
    "subtitle": "وضو کے فرائض، سنتیں، مستحبات اور وضو کرنے کا مکمل طریقہ",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 57,
    "endPage": 68,
    "counts": {
      "ayat": 2,
      "ahadith": 5,
      "aqaid": 3,
      "masail": 48,
      "waqiat": 1,
      "sawalnama": 49,
      "pages": 12,
      "words": 5578
    }
  },
  {
    "id": "t-013",
    "order": 13,
    "title": "وضو توڑنے والی چیزیں (نواقضِ وضو)",
    "subtitle": "نواقضِ وضو اور جن صورتوں میں وضو نہیں ٹوٹتا ان کا بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 68,
    "endPage": 73,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 77,
      "waqiat": 1,
      "sawalnama": 78,
      "pages": 6,
      "words": 2585
    }
  },
  {
    "id": "t-014",
    "order": 14,
    "title": "غسل کا بیان",
    "subtitle": "فرائضِ غسل، اسبابِ غسل، سنت و مستحب غسل اور غسلِ میت کا بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 73,
    "endPage": 89,
    "counts": {
      "ayat": 2,
      "ahadith": 10,
      "aqaid": 3,
      "masail": 49,
      "waqiat": 4,
      "sawalnama": 51,
      "pages": 17,
      "words": 8478
    }
  },
  {
    "id": "t-015",
    "order": 15,
    "title": "پانی، کنویں اور جھوٹے کے احکام",
    "subtitle": "پانی کی اقسام، کنویں کی پاکی اور انسان و جانوروں کے جھوٹے کا حکم",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 90,
    "endPage": 94,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 46,
      "waqiat": 1,
      "sawalnama": 46,
      "pages": 5,
      "words": 2446
    }
  },
  {
    "id": "t-016",
    "order": 16,
    "title": "تیمم کا بیان",
    "subtitle": "تیمم کی شرائط، فرائض، سنتیں، طریقہ اور نواقضِ تیمم",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 94,
    "endPage": 105,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 45,
      "waqiat": 3,
      "sawalnama": 45,
      "pages": 12,
      "words": 6090
    }
  },
  {
    "id": "t-017",
    "order": 17,
    "title": "موزوں اور پٹی (جبیرہ) پر مسح",
    "subtitle": "چمڑے کے موزوں پر مسح کی مدت، شرائط اور زخم کی پٹی پر مسح کے احکام",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 106,
    "endPage": 109,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 47,
      "waqiat": 0,
      "sawalnama": 47,
      "pages": 4,
      "words": 1951
    }
  },
  {
    "id": "t-018",
    "order": 18,
    "title": "حیض، نفاس، استحاضہ اور معذور",
    "subtitle": "خواتین کے مخصوص ایام اور شرعی معذور کی طہارت و نماز کے احکام",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 110,
    "endPage": 122,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 64,
      "waqiat": 1,
      "sawalnama": 64,
      "pages": 13,
      "words": 7114
    }
  },
  {
    "id": "t-019",
    "order": 19,
    "title": "نجاستوں اور اُن کو پاک کرنے کا بیان",
    "subtitle": "نجاستِ غلیظہ و خفیفہ اور کپڑوں، زمین و برتنوں کی تطہیر کے طریقے",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 122,
    "endPage": 134,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 94,
      "waqiat": 2,
      "sawalnama": 95,
      "pages": 13,
      "words": 5896
    }
  },
  {
    "id": "t-020",
    "order": 20,
    "title": "استنجا اور قضائے حاجت کے آداب",
    "subtitle": "استنجا کے احکام، ڈھیلوں اور پانی کا استعمال اور بیت الخلا کے آداب",
    "discipline": "طہارت و نماز",
    "chunkId": 2,
    "startPage": 134,
    "endPage": 141,
    "counts": {
      "ayat": 1,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 46,
      "waqiat": 0,
      "sawalnama": 47,
      "pages": 8,
      "words": 3664
    }
  },
  {
    "id": "t-021",
    "order": 21,
    "title": "نماز کی فرضیت و فضیلت",
    "subtitle": "نماز کی اہمیت، فضائلِ احادیث اور تارکِ نماز کی وعیدیں",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 142,
    "endPage": 146,
    "counts": {
      "ayat": 7,
      "ahadith": 48,
      "aqaid": 9,
      "masail": 22,
      "waqiat": 1,
      "sawalnama": 30,
      "pages": 5,
      "words": 3813
    }
  },
  {
    "id": "t-022",
    "order": 22,
    "title": "نماز کے اوقات اور مکروہ اوقات",
    "subtitle": "پنج وقتہ نمازوں کے اوقات، مستحب وقت اور ممنوع و مکروہ اوقات",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 146,
    "endPage": 151,
    "counts": {
      "ayat": 2,
      "ahadith": 14,
      "aqaid": 3,
      "masail": 40,
      "waqiat": 0,
      "sawalnama": 43,
      "pages": 6,
      "words": 4377
    }
  },
  {
    "id": "t-023",
    "order": 23,
    "title": "اذان و اقامت کا بیان",
    "subtitle": "اذان و اقامت کے کلمات، شرائط، سنتیں اور جواب دینے کے مسائل",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 151,
    "endPage": 157,
    "counts": {
      "ayat": 2,
      "ahadith": 35,
      "aqaid": 4,
      "masail": 75,
      "waqiat": 2,
      "sawalnama": 78,
      "pages": 7,
      "words": 5316
    }
  },
  {
    "id": "t-024",
    "order": 24,
    "title": "نماز کی شرائط، فرائض، واجبات اور طریقہ",
    "subtitle": "طہارت، ستر، قبلہ، نیت، تکبیر، قیام، رکوع، سجود اور قعدہ کا مکمل بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 157,
    "endPage": 182,
    "counts": {
      "ayat": 4,
      "ahadith": 42,
      "aqaid": 7,
      "masail": 280,
      "waqiat": 5,
      "sawalnama": 287,
      "pages": 26,
      "words": 21510
    }
  },
  {
    "id": "t-025",
    "order": 25,
    "title": "قرآنِ مجید پڑھنے اور قراءت میں غلطی",
    "subtitle": "نماز میں قراءت کی مقدار، تجوید اور زلت القاری (غلطی) کے مسائل",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 182,
    "endPage": 187,
    "counts": {
      "ayat": 2,
      "ahadith": 11,
      "aqaid": 2,
      "masail": 82,
      "waqiat": 0,
      "sawalnama": 84,
      "pages": 6,
      "words": 4353
    }
  },
  {
    "id": "t-026",
    "order": 26,
    "title": "امامت کا بیان",
    "subtitle": "امامت کے مستحق، شرائطِ امامت اور امام و مقتدی کے احکام",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 187,
    "endPage": 193,
    "counts": {
      "ayat": 0,
      "ahadith": 15,
      "aqaid": 1,
      "masail": 87,
      "waqiat": 2,
      "sawalnama": 88,
      "pages": 7,
      "words": 5509
    }
  },
  {
    "id": "t-027",
    "order": 27,
    "title": "جماعت کا بیان",
    "subtitle": "نمازِ باجماعت کا وجوب، صفوں کی درستگی اور مسبوق کے مسائل",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 193,
    "endPage": 201,
    "counts": {
      "ayat": 0,
      "ahadith": 37,
      "aqaid": 6,
      "masail": 73,
      "waqiat": 6,
      "sawalnama": 79,
      "pages": 9,
      "words": 6892
    }
  },
  {
    "id": "t-028",
    "order": 28,
    "title": "نماز میں بے وضو ہونا اور خلیفہ بنانا",
    "subtitle": "حالتِ نماز میں حدث لاحق ہونے پر استخلاف اور بناء کے احکام",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 201,
    "endPage": 204,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 47,
      "waqiat": 4,
      "sawalnama": 50,
      "pages": 4,
      "words": 2648
    }
  },
  {
    "id": "t-029",
    "order": 29,
    "title": "نماز فاسد کرنے والی چیزیں اور مکروہات",
    "subtitle": "مفسداتِ نماز، مکروہاتِ تحریمی و تنزیہی اور سترہ کے احکام",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 204,
    "endPage": 217,
    "counts": {
      "ayat": 6,
      "ahadith": 40,
      "aqaid": 0,
      "masail": 166,
      "waqiat": 4,
      "sawalnama": 166,
      "pages": 14,
      "words": 10638
    }
  },
  {
    "id": "t-030",
    "order": 30,
    "title": "احکامِ مسجد",
    "subtitle": "مسجد کے آداب، حفاظت، صفائی اور مسجد سے متعلق شرعی مسائل",
    "discipline": "طہارت و نماز",
    "chunkId": 3,
    "startPage": 217,
    "endPage": 219,
    "counts": {
      "ayat": 2,
      "ahadith": 27,
      "aqaid": 5,
      "masail": 22,
      "waqiat": 1,
      "sawalnama": 26,
      "pages": 3,
      "words": 2429
    }
  },
  {
    "id": "t-031",
    "order": 31,
    "title": "وتر، سنن، نوافل اور تراویح",
    "subtitle": "نمازِ وتر، دعائے قنوت، تہجد، اشراق، چاشت، صلوٰۃ التسبیح اور تراویح کا بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 4,
    "startPage": 220,
    "endPage": 223,
    "counts": {
      "ayat": 4,
      "ahadith": 3,
      "aqaid": 2,
      "masail": 68,
      "waqiat": 0,
      "sawalnama": 71,
      "pages": 4,
      "words": 2349
    }
  },
  {
    "id": "t-032",
    "order": 32,
    "title": "سجدۂ سہو، سجدۂ تلاوت اور قضا نمازیں",
    "subtitle": "سجدۂ سہو، سجدۂ تلاوت، سجدۂ شکر اور فائتہ نمازوں کی قضا کا بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 4,
    "startPage": 224,
    "endPage": 227,
    "counts": {
      "ayat": 14,
      "ahadith": 17,
      "aqaid": 2,
      "masail": 52,
      "waqiat": 1,
      "sawalnama": 64,
      "pages": 4,
      "words": 2780
    }
  },
  {
    "id": "t-033",
    "order": 33,
    "title": "مسافر اور مریض کی نماز",
    "subtitle": "مسافتِ سفر، قصرِ نماز، نیتِ اقامت اور مرض کی حالت میں نماز کے مسائل",
    "discipline": "طہارت و نماز",
    "chunkId": 4,
    "startPage": 228,
    "endPage": 230,
    "counts": {
      "ayat": 2,
      "ahadith": 39,
      "aqaid": 7,
      "masail": 44,
      "waqiat": 3,
      "sawalnama": 57,
      "pages": 3,
      "words": 2301
    }
  },
  {
    "id": "t-034",
    "order": 34,
    "title": "جمعہ، عیدین، نمازِ خوف و استسقاء",
    "subtitle": "نمازِ جمعہ، خطبہ، عید الفطر و الاضحیٰ، کسوف و خسوف اور استسقاء کا بیان",
    "discipline": "طہارت و نماز",
    "chunkId": 4,
    "startPage": 231,
    "endPage": 234,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 15,
      "masail": 91,
      "waqiat": 1,
      "sawalnama": 110,
      "pages": 4,
      "words": 3034
    }
  },
  {
    "id": "t-035",
    "order": 35,
    "title": "بیماری، عیادت، جنازہ، کفن اور تدفین",
    "subtitle": "عیادتِ مریض، موت، شہید، غسل و کفنِ میت، نمازِ جنازہ، دفن اور زیارتِ قبور",
    "discipline": "طہارت و نماز",
    "chunkId": 4,
    "startPage": 235,
    "endPage": 239,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 3,
      "masail": 94,
      "waqiat": 21,
      "sawalnama": 110,
      "pages": 5,
      "words": 3737
    }
  },
  {
    "id": "t-036",
    "order": 36,
    "title": "زکوٰۃ کی فرضیت اور نصابِ زکوٰۃ",
    "subtitle": "زکوٰۃ کے شرائطِ وجوب، سونا، چاندی، مالِ تجارت اور مویشیوں کا نصاب",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 240,
    "endPage": 294,
    "counts": {
      "ayat": 18,
      "ahadith": 168,
      "aqaid": 37,
      "masail": 279,
      "waqiat": 21,
      "sawalnama": 334,
      "pages": 55,
      "words": 39202
    }
  },
  {
    "id": "t-037",
    "order": 37,
    "title": "مصارفِ زکوٰۃ",
    "subtitle": "زکوٰۃ کے آٹھ مصارف، ہاشمی، غنی اور رشتہ داروں کو زکوٰۃ دینے کے احکام",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 295,
    "endPage": 300,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 94,
      "waqiat": 1,
      "sawalnama": 97,
      "pages": 6,
      "words": 4266
    }
  },
  {
    "id": "t-038",
    "order": 38,
    "title": "صدقۂ فطر اور عشر",
    "subtitle": "عشر کی شرح، صدقۂ فطر کے وجوب، مقدار اور مصارف کا بیان",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 301,
    "endPage": 302,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 34,
      "waqiat": 1,
      "sawalnama": 34,
      "pages": 2,
      "words": 1324
    }
  },
  {
    "id": "t-039",
    "order": 39,
    "title": "روزہ کی فرضیت، اقسام اور نیت",
    "subtitle": "صومِ رمضان، نفلی و قضا روزے اور نیتِ صوم کے شرعی مسائل",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 303,
    "endPage": 307,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 79,
      "waqiat": 0,
      "sawalnama": 81,
      "pages": 5,
      "words": 3473
    }
  },
  {
    "id": "t-040",
    "order": 40,
    "title": "رویتِ ہلال کا بیان",
    "subtitle": "چاند دیکھنے کی گواہی، شرائطِ شہادت اور یومِ شک کے مسائل",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 308,
    "endPage": 311,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 48,
      "waqiat": 2,
      "sawalnama": 49,
      "pages": 4,
      "words": 2924
    }
  },
  {
    "id": "t-041",
    "order": 41,
    "title": "مفسداتِ روزہ، کفارہ اور اعتکاف",
    "subtitle": "روزہ توڑنے اور نہ توڑنے والی چیزیں، کفارہ، قضا، فدیہ اور اعتکاف",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 5,
    "startPage": 312,
    "endPage": 320,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 0,
      "masail": 80,
      "waqiat": 5,
      "sawalnama": 84,
      "pages": 9,
      "words": 5545
    }
  },
  {
    "id": "t-042",
    "order": 42,
    "title": "حج کی فرضیت اور شرائط",
    "subtitle": "حج و عمرہ کے فضائل، شرائطِ وجوب و ادا اور مستحبات و مکروہات",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 321,
    "endPage": 329,
    "counts": {
      "ayat": 2,
      "ahadith": 25,
      "aqaid": 4,
      "masail": 54,
      "waqiat": 3,
      "sawalnama": 58,
      "pages": 9,
      "words": 6751
    }
  },
  {
    "id": "t-043",
    "order": 43,
    "title": "آدابِ سفر اور مقدماتِ حج",
    "subtitle": "سفرِ حج کی تیاری، حقوق کی ادائیگی اور زادِ راہ کے آداب",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 329,
    "endPage": 335,
    "counts": {
      "ayat": 4,
      "ahadith": 3,
      "aqaid": 3,
      "masail": 23,
      "waqiat": 0,
      "sawalnama": 25,
      "pages": 7,
      "words": 5597
    }
  },
  {
    "id": "t-044",
    "order": 44,
    "title": "میقات اور احرام کا بیان",
    "subtitle": "پانچوں مواقیت، احرام باندھنے کا طریقہ، تلبیہ اور ممنوعاتِ احرام",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 335,
    "endPage": 355,
    "counts": {
      "ayat": 6,
      "ahadith": 47,
      "aqaid": 12,
      "masail": 76,
      "waqiat": 7,
      "sawalnama": 86,
      "pages": 21,
      "words": 17748
    }
  },
  {
    "id": "t-045",
    "order": 45,
    "title": "طواف، سعی، عرفات، مزدلفہ اور منیٰ",
    "subtitle": "طوافِ قدوم، افاضہ، وداع، صفا مروہ کی سعی، وقوفِ عرفات و مزدلفہ اور رمیِ جمرات",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 356,
    "endPage": 370,
    "counts": {
      "ayat": 2,
      "ahadith": 21,
      "aqaid": 8,
      "masail": 68,
      "waqiat": 4,
      "sawalnama": 74,
      "pages": 15,
      "words": 12543
    }
  },
  {
    "id": "t-046",
    "order": 46,
    "title": "قِران اور تمتع کا بیان",
    "subtitle": "حجِ افراد، قران اور تمتع کا طریقہ، شرائط اور احکام",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 370,
    "endPage": 373,
    "counts": {
      "ayat": 1,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 29,
      "waqiat": 2,
      "sawalnama": 29,
      "pages": 4,
      "words": 2816
    }
  },
  {
    "id": "t-047",
    "order": 47,
    "title": "جنایاتِ احرام اور اُن کے کفارے",
    "subtitle": "احرام کی پابندیوں کے خلاف ورزی، دم، صدقہ اور جزا کے مسائل",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 373,
    "endPage": 386,
    "counts": {
      "ayat": 2,
      "ahadith": 2,
      "aqaid": 1,
      "masail": 222,
      "waqiat": 2,
      "sawalnama": 224,
      "pages": 14,
      "words": 11663
    }
  },
  {
    "id": "t-048",
    "order": 48,
    "title": "حج فوت ہونا اور حجِ بدل",
    "subtitle": "فوتِ حج، احصار اور معذور یا میت کی طرف سے حجِ بدل کے احکام",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 386,
    "endPage": 391,
    "counts": {
      "ayat": 0,
      "ahadith": 7,
      "aqaid": 1,
      "masail": 61,
      "waqiat": 2,
      "sawalnama": 63,
      "pages": 6,
      "words": 4142
    }
  },
  {
    "id": "t-049",
    "order": 49,
    "title": "ہدی، منتِ حج اور حاضریِ مدینہ منورہ",
    "subtitle": "قربانیِ حرم، حج کی نذر اور روضۂ اطہر ﷺ کی زیارت کے آداب",
    "discipline": "زکوٰۃ، روزہ و حج",
    "chunkId": 6,
    "startPage": 391,
    "endPage": 400,
    "counts": {
      "ayat": 1,
      "ahadith": 36,
      "aqaid": 13,
      "masail": 32,
      "waqiat": 3,
      "sawalnama": 42,
      "pages": 10,
      "words": 7500
    }
  },
  {
    "id": "t-050",
    "order": 50,
    "title": "نکاح کی فضیلت اور ایجاب و قبول",
    "subtitle": "نکاح کی شرعی تعریف، حکمتیں، گواہ اور عقدِ نکاح کے ارکان",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 401,
    "endPage": 407,
    "counts": {
      "ayat": 2,
      "ahadith": 17,
      "aqaid": 1,
      "masail": 81,
      "waqiat": 9,
      "sawalnama": 87,
      "pages": 7,
      "words": 6069
    }
  },
  {
    "id": "t-051",
    "order": 51,
    "title": "محرمات کا بیان",
    "subtitle": "جن عورتوں سے نکاح حرام ہے (نسبی، سسرالی اور رضاعی محرمات)",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 407,
    "endPage": 413,
    "counts": {
      "ayat": 2,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 98,
      "waqiat": 0,
      "sawalnama": 103,
      "pages": 7,
      "words": 4735
    }
  },
  {
    "id": "t-052",
    "order": 52,
    "title": "رضاعت (دودھ کا رشتہ)",
    "subtitle": "مدتِ رضاعت، رضاعی رشتوں کا ثبوت اور حرمتِ رضاعت کے مسائل",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 413,
    "endPage": 415,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 53,
      "waqiat": 0,
      "sawalnama": 53,
      "pages": 3,
      "words": 2102
    }
  },
  {
    "id": "t-053",
    "order": 53,
    "title": "ولی کا بیان",
    "subtitle": "ولایتِ نکاح کی ترتیب، عاقلہ بالغہ اور نابالغ کے نکاح کے احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 415,
    "endPage": 420,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 73,
      "waqiat": 2,
      "sawalnama": 77,
      "pages": 6,
      "words": 4214
    }
  },
  {
    "id": "t-054",
    "order": 54,
    "title": "کفو اور نکاح کی وکالت",
    "subtitle": "کفاءت کی شرائط، نسبت، دیانت، مال اور نکاح میں وکالت کے مسائل",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 420,
    "endPage": 424,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 66,
      "waqiat": 1,
      "sawalnama": 67,
      "pages": 5,
      "words": 3508
    }
  },
  {
    "id": "t-055",
    "order": 55,
    "title": "مہر کا بیان",
    "subtitle": "مہرِ مثل، مہرِ مسمیٰ، کم از کم مہر، معجل و مؤجل اور ادائیگی کے احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 424,
    "endPage": 432,
    "counts": {
      "ayat": 1,
      "ahadith": 5,
      "aqaid": 0,
      "masail": 82,
      "waqiat": 2,
      "sawalnama": 95,
      "pages": 9,
      "words": 7549
    }
  },
  {
    "id": "t-056",
    "order": 56,
    "title": "لونڈی غلام اور کافر کا نکاح",
    "subtitle": "غلام و باندی کے نکاح اور غیر مسلموں کے اسلام لانے پر نکاح کا حکم",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 432,
    "endPage": 437,
    "counts": {
      "ayat": 3,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 75,
      "waqiat": 0,
      "sawalnama": 79,
      "pages": 6,
      "words": 4733
    }
  },
  {
    "id": "t-057",
    "order": 57,
    "title": "باری مقرر کرنا اور حقوقِ زوجین",
    "subtitle": "ایک سے زائد بیویوں میں عدل و باری اور میاں بیوی کے باہمی حقوق",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 7,
    "startPage": 437,
    "endPage": 444,
    "counts": {
      "ayat": 3,
      "ahadith": 25,
      "aqaid": 5,
      "masail": 37,
      "waqiat": 1,
      "sawalnama": 42,
      "pages": 8,
      "words": 6246
    }
  },
  {
    "id": "t-058",
    "order": 58,
    "title": "طلاقِ صریح و اضافت اور اقسامِ طلاق",
    "subtitle": "طلاقِ احسن، حسن، بدعت، الفاظِ صریح اور وقت کی طرف اضافت کے مسائل",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 445,
    "endPage": 452,
    "counts": {
      "ayat": 0,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 74,
      "waqiat": 3,
      "sawalnama": 83,
      "pages": 8,
      "words": 6192
    }
  },
  {
    "id": "t-059",
    "order": 59,
    "title": "غیر مدخولہ اور کنایہ کی طلاق",
    "subtitle": "بے خلوت عورت کو طلاق، طلاقِ بائن اور کنایہ الفاظ کے احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 452,
    "endPage": 455,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 37,
      "waqiat": 0,
      "sawalnama": 42,
      "pages": 4,
      "words": 2383
    }
  },
  {
    "id": "t-060",
    "order": 60,
    "title": "تفویضِ طلاق، تعلیق اور استثناء",
    "subtitle": "عورت کو اختیارِ طلاق سونپنا، شرط پر طلاق معلق کرنا اور استثنا کے مسائل",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 455,
    "endPage": 468,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 1,
      "masail": 133,
      "waqiat": 3,
      "sawalnama": 162,
      "pages": 14,
      "words": 11477
    }
  },
  {
    "id": "t-061",
    "order": 61,
    "title": "طلاقِ مریض اور رجعت کا بیان",
    "subtitle": "مرض الموت میں طلاق دینے اور طلاقِ رجعی سے رجوع کرنے کے احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 468,
    "endPage": 482,
    "counts": {
      "ayat": 2,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 155,
      "waqiat": 1,
      "sawalnama": 195,
      "pages": 15,
      "words": 12307
    }
  },
  {
    "id": "t-062",
    "order": 62,
    "title": "خلع کا بیان",
    "subtitle": "مال کے عوض نکاح ختم کرنے (خلع) کی شرائط، الفاظ اور احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 482,
    "endPage": 488,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 73,
      "waqiat": 0,
      "sawalnama": 85,
      "pages": 7,
      "words": 4555
    }
  },
  {
    "id": "t-063",
    "order": 63,
    "title": "ظہار، ایلاء اور کفارہ",
    "subtitle": "ظہار اور ایلاء کی تعریف، شرعی احکام اور کفارہ ادا کرنے کا بیان",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 488,
    "endPage": 492,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 1,
      "masail": 53,
      "waqiat": 0,
      "sawalnama": 58,
      "pages": 5,
      "words": 3982
    }
  },
  {
    "id": "t-064",
    "order": 64,
    "title": "لعان اور عنین کا بیان",
    "subtitle": "میاں بیوی کے لعان اور نامرد شوہر کے شرعی احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 493,
    "endPage": 499,
    "counts": {
      "ayat": 1,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 64,
      "waqiat": 2,
      "sawalnama": 70,
      "pages": 7,
      "words": 5918
    }
  },
  {
    "id": "t-065",
    "order": 65,
    "title": "عدت اور سوگ کا بیان",
    "subtitle": "طلاق و وفات کی عدت، حاملہ کی عدت اور سوگ کے شرعی مسائل",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 499,
    "endPage": 506,
    "counts": {
      "ayat": 3,
      "ahadith": 8,
      "aqaid": 2,
      "masail": 75,
      "waqiat": 1,
      "sawalnama": 82,
      "pages": 8,
      "words": 5885
    }
  },
  {
    "id": "t-066",
    "order": 66,
    "title": "ثبوتِ نسب اور بچے کی پرورش (حضانت)",
    "subtitle": "نسب کے ثبوت اور طلاق یا جدائی کے بعد بچے کی پرورش کے حقدار",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 506,
    "endPage": 511,
    "counts": {
      "ayat": 0,
      "ahadith": 2,
      "aqaid": 0,
      "masail": 43,
      "waqiat": 0,
      "sawalnama": 44,
      "pages": 6,
      "words": 4149
    }
  },
  {
    "id": "t-067",
    "order": 67,
    "title": "نفقہ (نان و نفقہ) کا بیان",
    "subtitle": "بیوی، اولاد اور والدین و رشتہ داروں کے نان و نفقہ کے واجب احکام",
    "discipline": "نکاح، طلاق و معاشرت",
    "chunkId": 8,
    "startPage": 511,
    "endPage": 528,
    "counts": {
      "ayat": 2,
      "ahadith": 17,
      "aqaid": 1,
      "masail": 157,
      "waqiat": 3,
      "sawalnama": 184,
      "pages": 18,
      "words": 15214
    }
  },
  {
    "id": "t-068",
    "order": 68,
    "title": "قسم، نذر (منت) اور کفارۂ قسم",
    "subtitle": "قسم کی اقسام (غموس، لغو، منعقدہ)، نذر اور کفارۂ قسم کے احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 529,
    "endPage": 544,
    "counts": {
      "ayat": 6,
      "ahadith": 29,
      "aqaid": 5,
      "masail": 166,
      "waqiat": 7,
      "sawalnama": 183,
      "pages": 16,
      "words": 14368
    }
  },
  {
    "id": "t-069",
    "order": 69,
    "title": "کھانے پینے، لباس اور کلام کی قسمیں",
    "subtitle": "مختلف افعال پر قسم کھانے اور قسم ٹوٹنے یا نہ ٹوٹنے کے تفصیلی مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 544,
    "endPage": 557,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 156,
      "waqiat": 1,
      "sawalnama": 191,
      "pages": 14,
      "words": 10763
    }
  },
  {
    "id": "t-070",
    "order": 70,
    "title": "حدودِ شرعیہ (زنا، شراب، قذف اور تعزیر)",
    "subtitle": "حدِ زنا، شربِ خمر، حدِ قذف اور تعزیر کی شرائط و احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 557,
    "endPage": 578,
    "counts": {
      "ayat": 3,
      "ahadith": 63,
      "aqaid": 12,
      "masail": 161,
      "waqiat": 13,
      "sawalnama": 188,
      "pages": 22,
      "words": 17494
    }
  },
  {
    "id": "t-071",
    "order": 71,
    "title": "چوری (سرقہ) اور راہزنی کی حد",
    "subtitle": "نصابِ سرقہ، حرز، ہاتھ کاٹنے کی شرائط اور قطعِ طریق کے احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 578,
    "endPage": 582,
    "counts": {
      "ayat": 2,
      "ahadith": 9,
      "aqaid": 0,
      "masail": 38,
      "waqiat": 2,
      "sawalnama": 39,
      "pages": 5,
      "words": 4159
    }
  },
  {
    "id": "t-072",
    "order": 72,
    "title": "کتاب السیر (جہاد، امان اور غنیمت)",
    "subtitle": "جنگ و امن کے اسلامی قوانین، مستامن، مالِ غنیمت اور استیلائے کفار",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 583,
    "endPage": 592,
    "counts": {
      "ayat": 3,
      "ahadith": 18,
      "aqaid": 3,
      "masail": 81,
      "waqiat": 5,
      "sawalnama": 88,
      "pages": 10,
      "words": 8009
    }
  },
  {
    "id": "t-073",
    "order": 73,
    "title": "عشر، خراج، جزیہ اور مرتد کے احکام",
    "subtitle": "عشری و خراجی زمینیں، ذمی کا جزیہ اور ارتداد و توہینِ دین کے شرعی احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 9,
    "startPage": 592,
    "endPage": 600,
    "counts": {
      "ayat": 4,
      "ahadith": 9,
      "aqaid": 4,
      "masail": 70,
      "waqiat": 2,
      "sawalnama": 73,
      "pages": 9,
      "words": 7347
    }
  },
  {
    "id": "t-074",
    "order": 74,
    "title": "لقیط، لقطہ اور مفقود (گمشدہ)",
    "subtitle": "لاوارث بچے، گری پڑی چیز اور گمشدہ شخص کے مال و حقوق کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 10,
    "startPage": 601,
    "endPage": 610,
    "counts": {
      "ayat": 0,
      "ahadith": 19,
      "aqaid": 0,
      "masail": 83,
      "waqiat": 7,
      "sawalnama": 84,
      "pages": 10,
      "words": 9180
    }
  },
  {
    "id": "t-075",
    "order": 75,
    "title": "شرکت (شراکت داری) کا بیان",
    "subtitle": "شرکتِ ملک، شرکتِ عقد (مفاوضہ، عنان، صنائع، وجوہ) اور شرکتِ فاسدہ",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 10,
    "startPage": 611,
    "endPage": 623,
    "counts": {
      "ayat": 2,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 124,
      "waqiat": 17,
      "sawalnama": 132,
      "pages": 13,
      "words": 12475
    }
  },
  {
    "id": "t-076",
    "order": 76,
    "title": "وقف اور مصارفِ وقف کا بیان",
    "subtitle": "وقف کی تعریف، شرائط، مصارفِ وقف اور اپنی ذات یا اولاد پر وقف کے احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 10,
    "startPage": 624,
    "endPage": 637,
    "counts": {
      "ayat": 3,
      "ahadith": 12,
      "aqaid": 2,
      "masail": 136,
      "waqiat": 12,
      "sawalnama": 147,
      "pages": 14,
      "words": 12721
    }
  },
  {
    "id": "t-077",
    "order": 77,
    "title": "مسجد، قبرستان، تولیت اور اوقاف کے اجارہ",
    "subtitle": "مسجد و قبرستان کے اوقاف، متولی کے اختیارات، اجارہ اوقاف اور وقفِ مریض",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 10,
    "startPage": 637,
    "endPage": 657,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 256,
      "waqiat": 25,
      "sawalnama": 267,
      "pages": 21,
      "words": 18317
    }
  },
  {
    "id": "t-078",
    "order": 78,
    "title": "بیع (خرید و فروخت) کی شرائط و ارکان",
    "subtitle": "تجارت کی اصطلاحات، ایجاب و قبول اور بیعِ صحیح کے بنیادی مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 658,
    "endPage": 682,
    "counts": {
      "ayat": 2,
      "ahadith": 23,
      "aqaid": 4,
      "masail": 113,
      "waqiat": 16,
      "sawalnama": 127,
      "pages": 25,
      "words": 22922
    }
  },
  {
    "id": "t-079",
    "order": 79,
    "title": "خیارِ شرط، خیارِ رؤیت اور خیارِ عیب",
    "subtitle": "خریداری میں واپسی کا اختیار، بغیر دیکھے خریدنے اور عیب نکلنے کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 682,
    "endPage": 698,
    "counts": {
      "ayat": 1,
      "ahadith": 13,
      "aqaid": 1,
      "masail": 204,
      "waqiat": 7,
      "sawalnama": 230,
      "pages": 17,
      "words": 15618
    }
  },
  {
    "id": "t-080",
    "order": 80,
    "title": "بیعِ فاسد، مکروہ اور فضولی",
    "subtitle": "ناجائز و فاسد تجارتیں، مکروہ بیع اور بے اجازت دوسرے کا مال بیچنے کا حکم",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 699,
    "endPage": 713,
    "counts": {
      "ayat": 1,
      "ahadith": 39,
      "aqaid": 0,
      "masail": 150,
      "waqiat": 11,
      "sawalnama": 164,
      "pages": 15,
      "words": 14518
    }
  },
  {
    "id": "t-081",
    "order": 81,
    "title": "اقالہ، مرابحہ و تولیہ اور تصرفِ مبیع",
    "subtitle": "سودا ختم کرنا (اقالہ)، نفع بتا کر بیچنا (مرابحہ) اور قبضہ سے قبل تصرف",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 714,
    "endPage": 720,
    "counts": {
      "ayat": 0,
      "ahadith": 3,
      "aqaid": 1,
      "masail": 85,
      "waqiat": 3,
      "sawalnama": 87,
      "pages": 7,
      "words": 6818
    }
  },
  {
    "id": "t-082",
    "order": 82,
    "title": "قرض، سود (ربا) اور استحقاق کا بیان",
    "subtitle": "قرض کی ادائیگی، سُود کی حرمت، حیلہ ہائے ربا سے بچاؤ اور حقوقِ بیع",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 721,
    "endPage": 736,
    "counts": {
      "ayat": 5,
      "ahadith": 39,
      "aqaid": 4,
      "masail": 127,
      "waqiat": 19,
      "sawalnama": 141,
      "pages": 16,
      "words": 15380
    }
  },
  {
    "id": "t-083",
    "order": 83,
    "title": "بیعِ سلم، استصناع اور بیعِ صرف",
    "subtitle": "پیشگی رقم دے کر خریدنا (سلم)، آرڈر پر چیز بنوانا اور سونے چاندی کا تبادلہ",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 11,
    "startPage": 737,
    "endPage": 750,
    "counts": {
      "ayat": 0,
      "ahadith": 10,
      "aqaid": 1,
      "masail": 113,
      "waqiat": 10,
      "sawalnama": 116,
      "pages": 14,
      "words": 13425
    }
  },
  {
    "id": "t-084",
    "order": 84,
    "title": "کفالت (ضمانت) اور حوالہ",
    "subtitle": "مالی ضمانت، شخصی ضمانت اور قرض کی ذمہ داری دوسرے پر منتقل کرنے کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 12,
    "startPage": 751,
    "endPage": 756,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 51,
      "waqiat": 5,
      "sawalnama": 53,
      "pages": 6,
      "words": 4891
    }
  },
  {
    "id": "t-085",
    "order": 85,
    "title": "قضا (عدالت) اور شہادت (گواہی)",
    "subtitle": "منصبِ قضا کے آداب، گواہوں کی شرائط، تعدیلِ شہود اور شہادت میں اختلاف",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 12,
    "startPage": 757,
    "endPage": 768,
    "counts": {
      "ayat": 2,
      "ahadith": 29,
      "aqaid": 4,
      "masail": 81,
      "waqiat": 16,
      "sawalnama": 89,
      "pages": 12,
      "words": 10657
    }
  },
  {
    "id": "t-086",
    "order": 86,
    "title": "وکالت کا بیان",
    "subtitle": "مقدمات، خرید و فروخت اور حقوق میں وکیل مقرر کرنے کے شرعی احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 12,
    "startPage": 768,
    "endPage": 776,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 96,
      "waqiat": 10,
      "sawalnama": 102,
      "pages": 9,
      "words": 7993
    }
  },
  {
    "id": "t-087",
    "order": 87,
    "title": "دعویٰ، بینہ، حلف اور تحالف",
    "subtitle": "عدالتی دعویٰ کی شرائط، گواہی و قسم کا معیار اور بائع و مشتری کا تحالف",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 12,
    "startPage": 777,
    "endPage": 799,
    "counts": {
      "ayat": 0,
      "ahadith": 9,
      "aqaid": 1,
      "masail": 220,
      "waqiat": 25,
      "sawalnama": 242,
      "pages": 23,
      "words": 21964
    }
  },
  {
    "id": "t-088",
    "order": 88,
    "title": "اقرار اور اقرارِ مریض",
    "subtitle": "اقرار کے الفاظ، استثناء اور مرض الموت میں اقرارِ قرض و میراث کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 12,
    "startPage": 799,
    "endPage": 821,
    "counts": {
      "ayat": 2,
      "ahadith": 4,
      "aqaid": 0,
      "masail": 234,
      "waqiat": 25,
      "sawalnama": 256,
      "pages": 23,
      "words": 22617
    }
  },
  {
    "id": "t-089",
    "order": 89,
    "title": "صلح اور تخارج کا بیان",
    "subtitle": "صلحِ اقراری، انکاری، سکوتی اور دعوائے دین و ترکہ میں صلح کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 13,
    "startPage": 822,
    "endPage": 839,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 0,
      "masail": 174,
      "waqiat": 20,
      "sawalnama": 189,
      "pages": 18,
      "words": 16788
    }
  },
  {
    "id": "t-090",
    "order": 90,
    "title": "مضاربت کا بیان",
    "subtitle": "سرمایہ کاری میں رب المال اور مضارب کے نفع و نقصان اور اختیارات کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 13,
    "startPage": 840,
    "endPage": 851,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 95,
      "waqiat": 2,
      "sawalnama": 103,
      "pages": 12,
      "words": 10836
    }
  },
  {
    "id": "t-091",
    "order": 91,
    "title": "ودیعت (امانت) اور عاریت کا بیان",
    "subtitle": "امانت کی حفاظت و تاوان اور عارضی استعمال کے لیے چیز لینے کے احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 13,
    "startPage": 851,
    "endPage": 864,
    "counts": {
      "ayat": 3,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 151,
      "waqiat": 15,
      "sawalnama": 160,
      "pages": 14,
      "words": 12649
    }
  },
  {
    "id": "t-092",
    "order": 92,
    "title": "ہبہ (تحفہ و بخشش) اور رجوع",
    "subtitle": "ہبہ کے شرائط، قبضہ، اولاد کو بخشش اور ہبہ واپس لینے کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 13,
    "startPage": 864,
    "endPage": 881,
    "counts": {
      "ayat": 2,
      "ahadith": 24,
      "aqaid": 2,
      "masail": 166,
      "waqiat": 17,
      "sawalnama": 175,
      "pages": 18,
      "words": 17530
    }
  },
  {
    "id": "t-093",
    "order": 93,
    "title": "اجارہ (کرایہ داری و ملازمت)",
    "subtitle": "مکان، سواری، ملازمت اور دایہ کے اجارہ کی شرائط و احکام",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 14,
    "startPage": 882,
    "endPage": 892,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 105,
      "waqiat": 6,
      "sawalnama": 115,
      "pages": 11,
      "words": 10690
    }
  },
  {
    "id": "t-094",
    "order": 94,
    "title": "اجارہ فاسدہ، ضمانِ اجیر اور فسخِ اجارہ",
    "subtitle": "ناجائز کرایہ داری، اجیرِ خاص و مشترک کا تاوان اور اجارہ ختم کرنے کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 14,
    "startPage": 893,
    "endPage": 909,
    "counts": {
      "ayat": 1,
      "ahadith": 6,
      "aqaid": 1,
      "masail": 230,
      "waqiat": 9,
      "sawalnama": 239,
      "pages": 17,
      "words": 16443
    }
  },
  {
    "id": "t-095",
    "order": 95,
    "title": "اکراہ (جبر)، حجر اور بلوغ",
    "subtitle": "زبردستی کے معاملات کا حکم، ناسمجھ و مفلس پر پابندی اور علاماتِ بلوغ",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 14,
    "startPage": 910,
    "endPage": 924,
    "counts": {
      "ayat": 3,
      "ahadith": 14,
      "aqaid": 6,
      "masail": 171,
      "waqiat": 13,
      "sawalnama": 180,
      "pages": 15,
      "words": 14681
    }
  },
  {
    "id": "t-096",
    "order": 96,
    "title": "شفعہ اور طلبِ شفعہ",
    "subtitle": "پڑوسی و شریک کا حقِ شفعہ اور طلبِ مواثبت، اشہاد و خصومت کے مسائل",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 14,
    "startPage": 925,
    "endPage": 935,
    "counts": {
      "ayat": 0,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 104,
      "waqiat": 6,
      "sawalnama": 120,
      "pages": 11,
      "words": 10544
    }
  },
  {
    "id": "t-097",
    "order": 97,
    "title": "تقسیم، مزارعت اور مساقات",
    "subtitle": "مشترکہ جائیداد کی تقسیم، زمین بٹائی پر دینا اور باغ کی شراکت داری",
    "discipline": "قسم، حدود، وقف اور معاملات",
    "chunkId": 14,
    "startPage": 936,
    "endPage": 950,
    "counts": {
      "ayat": 4,
      "ahadith": 10,
      "aqaid": 0,
      "masail": 150,
      "waqiat": 12,
      "sawalnama": 171,
      "pages": 15,
      "words": 14469
    }
  },
  {
    "id": "t-098",
    "order": 98,
    "title": "ذبحِ شرعی اور حلال و حرام جانور",
    "subtitle": "ذبح کے شرائط، آداب اور حلال و حرام جانوروں و پرندوں کا بیان",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 15,
    "startPage": 951,
    "endPage": 957,
    "counts": {
      "ayat": 2,
      "ahadith": 31,
      "aqaid": 1,
      "masail": 145,
      "waqiat": 3,
      "sawalnama": 146,
      "pages": 7,
      "words": 6309
    }
  },
  {
    "id": "t-099",
    "order": 99,
    "title": "قربانی (اضحیہ) کے احکام",
    "subtitle": "قربانی کی فضیلت، وجوب، وقت، جانور کی عمر، عیوب اور سات حصوں کے مسائل",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 15,
    "startPage": 957,
    "endPage": 967,
    "counts": {
      "ayat": 1,
      "ahadith": 26,
      "aqaid": 1,
      "masail": 204,
      "waqiat": 9,
      "sawalnama": 207,
      "pages": 11,
      "words": 10048
    }
  },
  {
    "id": "t-100",
    "order": 100,
    "title": "عقیقہ اور اس کے مستحبات",
    "subtitle": "بچے کی پیدائش پر عقیقہ کا وقت، جانور کی تعداد اور مسنون آداب",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 15,
    "startPage": 968,
    "endPage": 970,
    "counts": {
      "ayat": 0,
      "ahadith": 11,
      "aqaid": 0,
      "masail": 61,
      "waqiat": 1,
      "sawalnama": 61,
      "pages": 3,
      "words": 2249
    }
  },
  {
    "id": "t-101",
    "order": 101,
    "title": "کھانے پینے، ولیمہ، ضیافت اور برتن",
    "subtitle": "حظر و اباحت، کھانے پینے کے مسنون آداب، ولیمہ اور سونے چاندی کے برتنوں کا حکم",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 971,
    "endPage": 987,
    "counts": {
      "ayat": 5,
      "ahadith": 100,
      "aqaid": 6,
      "masail": 91,
      "waqiat": 22,
      "sawalnama": 98,
      "pages": 17,
      "words": 14858
    }
  },
  {
    "id": "t-102",
    "order": 102,
    "title": "لباس، عمامہ، انگوٹھی اور زیور",
    "subtitle": "شرعی لباس، ریشم، سونے چاندی کی انگوٹھی اور مرد و عورت کے زیور کے احکام",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 988,
    "endPage": 1004,
    "counts": {
      "ayat": 1,
      "ahadith": 107,
      "aqaid": 13,
      "masail": 88,
      "waqiat": 14,
      "sawalnama": 99,
      "pages": 17,
      "words": 14175
    }
  },
  {
    "id": "t-103",
    "order": 103,
    "title": "دیکھنے، چھونے (ستر و حجاب) اور سلام کے آداب",
    "subtitle": "نظر کی حفاظت، پردہ و حجاب، اجازت طلب کرنا، سلام اور مصافحہ کا بیان",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1004,
    "endPage": 1021,
    "counts": {
      "ayat": 4,
      "ahadith": 91,
      "aqaid": 10,
      "masail": 118,
      "waqiat": 23,
      "sawalnama": 130,
      "pages": 18,
      "words": 15080
    }
  },
  {
    "id": "t-104",
    "order": 104,
    "title": "تجارت، قرض اور معاشرتی آداب",
    "subtitle": "معاملات میں دیانت، امانت، نرمی اور خرید و فروخت کے اخلاقی احکام",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1021,
    "endPage": 1031,
    "counts": {
      "ayat": 3,
      "ahadith": 60,
      "aqaid": 13,
      "masail": 54,
      "waqiat": 6,
      "sawalnama": 61,
      "pages": 11,
      "words": 8281
    }
  },
  {
    "id": "t-105",
    "order": 105,
    "title": "عیادتِ مریض، علاج، لہو و لعب اور جھوٹ",
    "subtitle": "بیمار کی عیادت و دوا، کھیل کود کی ممانعت، اشعار اور سچ و جھوٹ کا بیان",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1031,
    "endPage": 1045,
    "counts": {
      "ayat": 5,
      "ahadith": 127,
      "aqaid": 14,
      "masail": 52,
      "waqiat": 12,
      "sawalnama": 55,
      "pages": 15,
      "words": 13069
    }
  },
  {
    "id": "t-106",
    "order": 106,
    "title": "غیبت، چغلی، بغض، حسد، غصہ اور تکبر",
    "subtitle": "باطنی امراض کی مذمت، غیبت کی تعریف و کفارہ اور تکبر و حسد سے بچاؤ",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1046,
    "endPage": 1055,
    "counts": {
      "ayat": 5,
      "ahadith": 41,
      "aqaid": 10,
      "masail": 23,
      "waqiat": 2,
      "sawalnama": 33,
      "pages": 10,
      "words": 9821
    }
  },
  {
    "id": "t-107",
    "order": 107,
    "title": "سلوک، نرمی، حیا اور اخلاقِ حسنہ",
    "subtitle": "صلہ رحمی، والدین و ہمسایہ کے حقوق، تواضع، حیا اور حسنِ اخلاق",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1055,
    "endPage": 1071,
    "counts": {
      "ayat": 4,
      "ahadith": 157,
      "aqaid": 26,
      "masail": 45,
      "waqiat": 23,
      "sawalnama": 60,
      "pages": 17,
      "words": 14489
    }
  },
  {
    "id": "t-108",
    "order": 108,
    "title": "ختنہ، زینت اور مسابقت کے احکام",
    "subtitle": "ختنہ کے مسائل، شرعی زینت و حجامت اور جائز و ناجائز مقابلے",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1071,
    "endPage": 1080,
    "counts": {
      "ayat": 1,
      "ahadith": 61,
      "aqaid": 2,
      "masail": 62,
      "waqiat": 10,
      "sawalnama": 64,
      "pages": 10,
      "words": 7611
    }
  },
  {
    "id": "t-109",
    "order": 109,
    "title": "کسبِ حلال، علم و تعلیم اور امر بالمعروف",
    "subtitle": "رزقِ حلال کی فضیلت، علمِ دین کی فرضیت اور نیکی کی دعوت و برائی سے روکنا",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1080,
    "endPage": 1088,
    "counts": {
      "ayat": 4,
      "ahadith": 60,
      "aqaid": 16,
      "masail": 45,
      "waqiat": 5,
      "sawalnama": 50,
      "pages": 9,
      "words": 7066
    }
  },
  {
    "id": "t-110",
    "order": 110,
    "title": "ریا و سمعہ، زیارتِ قبور، میلاد اور آدابِ سفر",
    "subtitle": "اخلاص و ریاکاری، ایصالِ ثواب، زیارتِ قبور اور سفر کے مسنون آداب",
    "discipline": "آدابِ زندگی و اخلاق",
    "chunkId": 16,
    "startPage": 1088,
    "endPage": 1108,
    "counts": {
      "ayat": 3,
      "ahadith": 72,
      "aqaid": 5,
      "masail": 123,
      "waqiat": 16,
      "sawalnama": 130,
      "pages": 21,
      "words": 18086
    }
  },
  {
    "id": "t-111",
    "order": 111,
    "title": "شکار (صید) کا بیان",
    "subtitle": "ہتھیار اور شکاری جانور سے شکار کرنے کی شرائط اور حلت کے مسائل",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 17,
    "startPage": 1109,
    "endPage": 1114,
    "counts": {
      "ayat": 1,
      "ahadith": 12,
      "aqaid": 0,
      "masail": 74,
      "waqiat": 4,
      "sawalnama": 74,
      "pages": 6,
      "words": 5920
    }
  },
  {
    "id": "t-112",
    "order": 112,
    "title": "رہن (گرو رکھنے) کا بیان",
    "subtitle": "چیز گرو رکھنے کی شرائط، مرہون کے مصارف، تصرف اور تاوان کے احکام",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 17,
    "startPage": 1115,
    "endPage": 1134,
    "counts": {
      "ayat": 2,
      "ahadith": 8,
      "aqaid": 0,
      "masail": 200,
      "waqiat": 11,
      "sawalnama": 215,
      "pages": 20,
      "words": 18944
    }
  },
  {
    "id": "t-113",
    "order": 113,
    "title": "جنایات، قتل اور قصاص",
    "subtitle": "قتلِ عمد، شبہ عمد، خطا، اطراف میں قصاص اور قتل کی گواہی کے مسائل",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 17,
    "startPage": 1135,
    "endPage": 1155,
    "counts": {
      "ayat": 4,
      "ahadith": 51,
      "aqaid": 6,
      "masail": 211,
      "waqiat": 11,
      "sawalnama": 226,
      "pages": 21,
      "words": 19596
    }
  },
  {
    "id": "t-114",
    "order": 114,
    "title": "دیت، زخم، قسمامہ اور جانوروں سے نقصان",
    "subtitle": "اقرارِ قتل، سر و چہرے کے زخموں کا تاوان، دیت اور جانوروں کے نقصان کا ضمان",
    "discipline": "ذبح، قربانی اور جنایات",
    "chunkId": 17,
    "startPage": 1156,
    "endPage": 1179,
    "counts": {
      "ayat": 1,
      "ahadith": 1,
      "aqaid": 0,
      "masail": 326,
      "waqiat": 15,
      "sawalnama": 362,
      "pages": 24,
      "words": 22023
    }
  },
  {
    "id": "t-115",
    "order": 115,
    "title": "وصیت کی مشروعیت، ارکان اور رجوع",
    "subtitle": "وصیت کی اہمیت، ایک تہائی مال کی حد اور وصیت سے رجوع کرنے کا بیان",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 18,
    "startPage": 1180,
    "endPage": 1191,
    "counts": {
      "ayat": 6,
      "ahadith": 19,
      "aqaid": 6,
      "masail": 97,
      "waqiat": 8,
      "sawalnama": 103,
      "pages": 12,
      "words": 10206
    }
  },
  {
    "id": "t-116",
    "order": 116,
    "title": "وصیت کے الفاظ اور اقرارِ دین",
    "subtitle": "وصیت کی تعبیر، اقرارِ قرض اور متفرق مسائلِ وصیت",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 18,
    "startPage": 1191,
    "endPage": 1203,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 160,
      "waqiat": 22,
      "sawalnama": 165,
      "pages": 13,
      "words": 11498
    }
  },
  {
    "id": "t-117",
    "order": 117,
    "title": "اقارب، ہمسایہ اور ذمی کے لیے وصیت",
    "subtitle": "رشتہ داروں، فقراء، ہمسایوں اور غیر مسلموں کے لیے وصیت کے احکام",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 18,
    "startPage": 1203,
    "endPage": 1224,
    "counts": {
      "ayat": 0,
      "ahadith": 1,
      "aqaid": 2,
      "masail": 308,
      "waqiat": 25,
      "sawalnama": 312,
      "pages": 22,
      "words": 19314
    }
  },
  {
    "id": "t-118",
    "order": 118,
    "title": "علمِ فقہ اور طبقاتِ فقہاء",
    "subtitle": "فقہ کی فضیلت، امام اعظم ابو حنیفہ اور فقہائے حنفیہ کے طبقات",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 19,
    "startPage": 1225,
    "endPage": 1241,
    "counts": {
      "ayat": 6,
      "ahadith": 20,
      "aqaid": 11,
      "masail": 226,
      "waqiat": 5,
      "sawalnama": 232,
      "pages": 17,
      "words": 15451
    }
  },
  {
    "id": "t-119",
    "order": 119,
    "title": "اجتہاد، تقلید اور آدابِ مفتی و فتویٰ",
    "subtitle": "شرائطِ اجتہاد، تقلید کی حقیقت اور مفتی و سائل کے شرعی اصول",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 19,
    "startPage": 1242,
    "endPage": 1246,
    "counts": {
      "ayat": 2,
      "ahadith": 3,
      "aqaid": 2,
      "masail": 71,
      "waqiat": 2,
      "sawalnama": 72,
      "pages": 5,
      "words": 4643
    }
  },
  {
    "id": "t-120",
    "order": 120,
    "title": "بنیادی فقہی قواعد اور تخفیفاتِ شرعیہ",
    "subtitle": "القواعد الکلیہ (المشقۃ تجلب التیسیر وغیرہ) اور شریعت کی رخصتیں",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 19,
    "startPage": 1247,
    "endPage": 1260,
    "counts": {
      "ayat": 2,
      "ahadith": 3,
      "aqaid": 7,
      "masail": 178,
      "waqiat": 5,
      "sawalnama": 189,
      "pages": 14,
      "words": 12001
    }
  },
  {
    "id": "t-121",
    "order": 121,
    "title": "ترکہ، حقوق اور اصحابِ فرائض",
    "subtitle": "میراث کی ترتیب، باپ، ماں، شوہر، بیوی، بیٹی اور بہنوں کے مقررہ حصے",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 20,
    "startPage": 1261,
    "endPage": 1266,
    "counts": {
      "ayat": 2,
      "ahadith": 24,
      "aqaid": 2,
      "masail": 188,
      "waqiat": 2,
      "sawalnama": 189,
      "pages": 6,
      "words": 4901
    }
  },
  {
    "id": "t-122",
    "order": 122,
    "title": "عصبات اور حجب کا بیان",
    "subtitle": "عصباتِ نسبیہ و سببیہ اور حجبِ حرمان و نقصان کے احکام",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 20,
    "startPage": 1266,
    "endPage": 1267,
    "counts": {
      "ayat": 1,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 74,
      "waqiat": 0,
      "sawalnama": 74,
      "pages": 2,
      "words": 1502
    }
  },
  {
    "id": "t-123",
    "order": 123,
    "title": "عول، تخارج، رد اور مناسخہ",
    "subtitle": "حصوں کے مخارج، مسائلِ عول، صلحِ تخارج، رد اور مناسخہ کے حسابی قواعد",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 20,
    "startPage": 1268,
    "endPage": 1273,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 148,
      "waqiat": 0,
      "sawalnama": 148,
      "pages": 6,
      "words": 5685
    }
  },
  {
    "id": "t-124",
    "order": 124,
    "title": "ذوی الارحام کی وراثت",
    "subtitle": "ذوی الارحام کی چار اصناف اور ان کی میراث کے احکام",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 20,
    "startPage": 1274,
    "endPage": 1278,
    "counts": {
      "ayat": 0,
      "ahadith": 0,
      "aqaid": 0,
      "masail": 98,
      "waqiat": 0,
      "sawalnama": 98,
      "pages": 5,
      "words": 4195
    }
  },
  {
    "id": "t-125",
    "order": 125,
    "title": "خنثیٰ، حمل، مفقود اور مرتد کی میراث",
    "subtitle": "دورانِ حمل وراثت، گمشدہ، قیدی، مرتد اور اجتماعی حادثے میں میراث کے مسائل",
    "discipline": "وصیت، وراثت اور اصولِ فقہ",
    "chunkId": 20,
    "startPage": 1278,
    "endPage": 1281,
    "counts": {
      "ayat": 2,
      "ahadith": 0,
      "aqaid": 1,
      "masail": 51,
      "waqiat": 2,
      "sawalnama": 53,
      "pages": 4,
      "words": 3225
    }
  }
];
