import { TopicFullData, TopicMeta } from './topicsManifest';
import { annotateDifficultWords } from './glossaryAnnotator';
import {
  HADITH_INTRO_ARABIC_EXACT,
  KHUTBAH_ARABIC_EXACT,
  SpeechOpeningScripture,
  TOPIC_SPEECH_OPENINGS,
} from './speechOpenings';

export type ShariahRulingTag =
  | 'فرض و واجب'
  | 'سنت، مستحب و بھلائی'
  | 'حلال و جائز'
  | 'مکروہ و ناپسندیدہ'
  | 'مفسد و باطل'
  | 'حرام، ناجائز و ممنوع (بُرا عمل)'
  | 'بنیادی عقیدہ'
  | 'عبرت و نصیحت';

export interface SpeechBlock {
  kind: 'paragraph' | 'ayah' | 'hadith' | 'aqeedah' | 'masalah' | 'waqiah' | 'quote';
  heading?: string;
  rulingTag?: ShariahRulingTag;
  arabic?: string;
  body: string;
  extra?: string;
  source?: string;
}

export interface SpeechSection {
  id: string;
  title: string;
  oratorIntro: string;
  blocks: SpeechBlock[];
}

export interface SpeechRulingBreakdown {
  wajibat: number;
  sunnatBhalai: number;
  halalJaiz: number;
  makrohat: number;
  mufsidaat: number;
  haramMamnooaat: number;
}

export interface PreparedSpeech {
  speechId: string;
  topicId: string;
  topicOrder: number;
  partNumber: number;
  totalParts: number;
  title: string;
  khutbahArabic: string;
  openingAyah: {
    label: string;
    arabic: string;
    translation: string;
    surahRef: string;
  };
  hadithIntroArabic: string;
  openingHadith: {
    label: string;
    arabic: string;
    translation: string;
    source: string;
  };
  salutation: string;
  openingText: string;
  sections: SpeechSection[];
  rulingBreakdown: SpeechRulingBreakdown;
  closingSummary: string;
  closingDua: string;
  estimatedMinutes: number;
  wordCount: number;
  itemCounts: {
    ayat: number;
    ahadith: number;
    aqaid: number;
    masail: number;
    waqiat: number;
  };
}

function cleanBookText(input: string): string {
  return input
    .replace(/اس\s*جلد\s*میں/g, 'اس باب میں')
    .replace(
      /جلد\s*(اول|دوم|سوم|چہارم|پنجم|ششم|ہفتم|ہشتم|نہم|دہم|یازدہم|دوازدہم|سیزدہم|چہار\s*دہم|پانزدہم|شانزدہم|ہفدہم|ہشتدہم|نوزدہم|بیستم|\d+|[۰-۹]+)\s*[،:\-–—]?\s*/g,
      ''
    )
    .replace(
      /حصہ\s*(اول|دوم|سوم|چہارم|پنجم|ششم|ہفتم|ہشتم|نہم|دہم|\d+|[۰-۹]+)\s*[،:\-–—]?\s*/g,
      ''
    )
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function isEditorialNoise(text: string): boolean {
  return /صدر\s*الشریعہ.*ہر\s*باب\s*کے\s*آغاز|تیسرے\s*صاحبزادے|پیش\s*لفظ|مقدمۃ\s*الکتاب|فہرستِ\s*مضامین/i.test(
    text
  );
}

function countWords(s?: string): number {
  if (!s) return 0;
  return s.trim().split(/\s+/).filter(Boolean).length;
}

export function classifyRulingTag(
  text: string,
  kind: 'aqeedah' | 'masalah' | 'hadith' | 'waqiah'
): ShariahRulingTag {
  if (kind === 'aqeedah') return 'بنیادی عقیدہ';
  if (kind === 'waqiah') return 'عبرت و نصیحت';

  if (/حرام|ناجائز|ممنوع|سخت\s*گناہ|کبیرہ|منع\s*ہے|کفر/.test(text)) {
    return 'حرام، ناجائز و ممنوع (بُرا عمل)';
  }
  if (/فاسد|مفسد|باطل|ٹوٹ\s*جاتا|ٹوٹ\s*جائے|نہیں\s*ہوتی|نہیں\s*ہوتا/.test(text)) {
    return 'مفسد و باطل';
  }
  if (/مکروہ|ناپسند|بُرا|برا\s*ہے/.test(text)) {
    return 'مکروہ و ناپسندیدہ';
  }
  if (/فرض|واجب|لازم|ضروری/.test(text)) {
    return 'فرض و واجب';
  }
  if (/حلال|جائز|مباح|درست|رخصت|روا\s*ہے/.test(text)) {
    return 'حلال و جائز';
  }
  return 'سنت، مستحب و بھلائی';
}

function resolveOpeningScripture(
  topic: TopicMeta,
  data: TopicFullData
): SpeechOpeningScripture {
  const curated = TOPIC_SPEECH_OPENINGS[topic.id];
  if (curated) return curated;

  const firstCleanAyat = data.ayat.find(
    (a) => a.arabic?.trim() && a.translation?.trim() && !isEditorialNoise(a.translation)
  );
  const firstCleanHadith = data.ahadith.find(
    (h) => h.arabic?.trim() && h.text?.trim() && !isEditorialNoise(h.text)
  );

  return {
    ayahArabic:
      firstCleanAyat?.arabic?.trim() ||
      'إِنَّ اللّٰهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ',
    ayahTranslation:
      firstCleanAyat?.translation?.trim() ||
      'بے شک اللہ عدل اور احسان کا حکم فرماتا ہے۔',
    ayahRef: firstCleanAyat?.surahRef || 'قرآنِ مجید · بہارِ شریعت',
    hadithArabic:
      firstCleanHadith?.arabic?.trim() ||
      'مَنْ يُرِدِ اللّٰهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ',
    hadithTranslation:
      firstCleanHadith?.text?.trim() ||
      'اللہ تعالیٰ جس کے ساتھ بھلائی کا ارادہ فرماتا ہے اُسے دین کی سمجھ عطا فرماتا ہے۔',
    hadithRef: firstCleanHadith?.narratorAndSource || 'بہارِ شریعت',
  };
}

/**
 * Splits a list evenly into `numParts` contiguous slices by item count (for small pools like Ayat/Waqiat).
 */
function splitEvenly<T>(items: T[], numParts: number): T[][] {
  const result: T[][] = Array.from({ length: numParts }, () => []);
  if (items.length === 0 || numParts <= 0) return result;
  for (let i = 0; i < items.length; i++) {
    const partIdx = Math.min(numParts - 1, Math.floor((i * numParts) / items.length));
    result[partIdx].push(items[i]);
  }
  return result;
}

/**
 * Splits a large list into `numParts` contiguous slices balanced by word weight
 * so every speech part has roughly equal speaking duration (50-60 minutes).
 */
function splitWeighted<T>(
  items: T[],
  numParts: number,
  getWeight: (item: T) => number
): T[][] {
  const result: T[][] = Array.from({ length: numParts }, () => []);
  if (items.length === 0 || numParts <= 0) return result;
  if (numParts === 1) {
    result[0] = [...items];
    return result;
  }

  const totalW = items.reduce((sum, it) => sum + Math.max(1, getWeight(it)), 0);
  const targetPerPart = totalW / numParts;
  let currentIdx = 0;
  let accumulatedW = 0;

  for (let i = 0; i < items.length; i++) {
    const w = Math.max(1, getWeight(items[i]));
    result[currentIdx].push(items[i]);
    accumulatedW += w;

    const remainingItems = items.length - i - 1;
    const remainingParts = numParts - currentIdx - 1;
    if (
      currentIdx < numParts - 1 &&
      accumulatedW >= targetPerPart * (currentIdx + 1) &&
      remainingItems >= remainingParts
    ) {
      currentIdx++;
    }
  }
  return result;
}

const TARGET_SPEECH_WORDS = 3150; // ~50-60 mins at clear Urdu pulpit pace (~58-62 WPM)

export function buildTopicSpeeches(
  topic: TopicMeta,
  data: TopicFullData
): PreparedSpeech[] {
  const opening = resolveOpeningScripture(topic, data);

  // Build 100% complete clean pools for every single category (ZERO truncation!)
  const allAyat: SpeechBlock[] = [];
  for (const a of data.ayat) {
    const trans = annotateDifficultWords(cleanBookText(a.translation || ''));
    if (!trans && !a.arabic?.trim()) continue;
    allAyat.push({
      kind: 'ayah',
      heading: a.surahRef,
      arabic: a.arabic,
      body: trans,
      extra: a.context ? annotateDifficultWords(cleanBookText(a.context)) : undefined,
      source: cleanBookText(a.sourcePage),
    });
  }

  const allAhadith: SpeechBlock[] = [];
  for (const h of data.ahadith) {
    const body = annotateDifficultWords(cleanBookText(h.text || ''));
    if (!body) continue;
    allAhadith.push({
      kind: 'hadith',
      heading: annotateDifficultWords(cleanBookText(h.title || 'حدیثِ نبوی ﷺ')),
      rulingTag: classifyRulingTag(`${h.title} ${h.text}`, 'hadith'),
      arabic: h.arabic,
      body,
      source: cleanBookText(
        `${h.narratorAndSource || ''}${h.sourcePage ? ` · ${h.sourcePage}` : ''}`
      ),
    });
  }

  const allAqaid: SpeechBlock[] = [];
  for (const c of data.aqaid) {
    const body = annotateDifficultWords(cleanBookText(c.text || ''));
    if (!body) continue;
    allAqaid.push({
      kind: 'aqeedah',
      heading: annotateDifficultWords(cleanBookText(c.title || 'بنیادی عقیدہ')),
      rulingTag: 'بنیادی عقیدہ',
      body,
      source: cleanBookText(
        `${c.reference || ''}${c.sourcePage ? ` · ${c.sourcePage}` : ''}`
      ),
    });
  }

  const allMasail: SpeechBlock[] = [];
  for (const m of data.masail) {
    const body = annotateDifficultWords(cleanBookText(m.text || ''));
    if (!body) continue;
    allMasail.push({
      kind: 'masalah',
      heading: annotateDifficultWords(cleanBookText(m.title || 'شرعی مسئلہ')),
      rulingTag: classifyRulingTag(`${m.title} ${m.text}`, 'masalah'),
      body,
      source: cleanBookText(
        `${m.reference || ''}${m.sourcePage ? ` · ${m.sourcePage}` : ''}`
      ),
    });
  }

  const allWaqiat: SpeechBlock[] = [];
  for (const w of data.waqiat) {
    const body = annotateDifficultWords(cleanBookText(w.narrative || ''));
    if (!body) continue;
    allWaqiat.push({
      kind: 'waqiah',
      heading: annotateDifficultWords(cleanBookText(w.title || 'مستند واقعہ')),
      rulingTag: 'عبرت و نصیحت',
      body,
      extra: w.lesson
        ? `سبق: ${annotateDifficultWords(cleanBookText(w.lesson))}`
        : undefined,
      source: cleanBookText(
        `${w.reference || ''}${w.sourcePage ? ` · ${w.sourcePage}` : ''}`
      ),
    });
  }

  const blockWords = (b: SpeechBlock) =>
    countWords(b.heading) + countWords(b.arabic) + countWords(b.body) + countWords(b.extra);

  let totalContentWords =
    allAyat.reduce((s, b) => s + blockWords(b), 0) +
    allAhadith.reduce((s, b) => s + blockWords(b), 0) +
    allAqaid.reduce((s, b) => s + blockWords(b), 0) +
    allMasail.reduce((s, b) => s + blockWords(b), 0) +
    allWaqiat.reduce((s, b) => s + blockWords(b), 0);

  // If a topic's structured blocks are under 3,000 words, enrich with ALL verbatim paragraphs & topic Sawalnama
  const extraPageBlocks: SpeechBlock[] = [];
  if (totalContentWords < 3000) {
    for (const pg of data.pages) {
      for (const rawP of pg.paragraphs) {
        const cleaned = cleanBookText(rawP);
        if (cleaned.length < 30 || isEditorialNoise(cleaned)) continue;
        const body = annotateDifficultWords(cleaned);
        extraPageBlocks.push({
          kind: 'masalah',
          heading: `بہارِ شریعت کا مکمل بیان — صفحہ ${pg.page}`,
          rulingTag: classifyRulingTag(cleaned, 'masalah'),
          body,
          source: `${topic.title}، صفحہ ${pg.page}`,
        });
      }
    }
    for (const sq of data.sawalnama) {
      const q = annotateDifficultWords(cleanBookText(sq.question));
      const a = annotateDifficultWords(cleanBookText(sq.answer));
      extraPageBlocks.push({
        kind: 'masalah',
        heading: `شرعی سوال و جواب — صفحہ ${sq.page}`,
        rulingTag: classifyRulingTag(`${sq.question} ${sq.answer}`, 'masalah'),
        body: `سوال: ${q}\nجواب: ${a}`,
        source: cleanBookText(sq.reference),
      });
    }
    totalContentWords += extraPageBlocks.reduce((s, b) => s + blockWords(b), 0);
  }

  const totalStructuredItems =
    allAyat.length +
    allAhadith.length +
    allAqaid.length +
    allMasail.length +
    allWaqiat.length +
    extraPageBlocks.length;

  const numParts = Math.max(
    1,
    Math.min(
      Math.max(1, Math.round(totalContentWords / TARGET_SPEECH_WORDS)),
      Math.max(1, totalStructuredItems)
    )
  );

  const ayatSlices = splitEvenly(allAyat, numParts);
  const hadithSlices = splitWeighted(allAhadith, numParts, blockWords);
  const aqaidSlices = splitEvenly(allAqaid, numParts);
  const masailSlices = splitWeighted(allMasail, numParts, blockWords);
  const waqiatSlices = splitEvenly(allWaqiat, numParts);
  const extraSlices = splitWeighted(extraPageBlocks, numParts, blockWords);

  const speeches: PreparedSpeech[] = [];

  for (let p = 0; p < numParts; p++) {
    const partNumber = p + 1;
    const partAyat = ayatSlices[p];
    const partAhadith = hadithSlices[p];
    const partAqaid = aqaidSlices[p];
    const partMasail = masailSlices[p];
    const partWaqiat = waqiatSlices[p];
    const partExtra = extraSlices[p];

    const sections: SpeechSection[] = [];

    if (partAyat.length > 0) {
      sections.push({
        id: 'ayat',
        title: `پہلی بات: آیاتِ قرآنی (${partAyat.length})`,
        oratorIntro: `عزیز دوستو! اس بیان میں «${topic.title}» سے متعلق بہارِ شریعت کی یہ تمام آیاتِ قرآنی ملاحظہ فرمائیں (مشکل الفاظ کے معنی قوسین میں ساتھ درج ہیں):`,
        blocks: partAyat,
      });
    }

    if (partAhadith.length > 0) {
      sections.push({
        id: 'ahadith',
        title: `دوسری بات: احادیثِ نبوی ﷺ (${partAhadith.length})`,
        oratorIntro: `بھائیو اور بزرگو! اب سرکارِ دو عالم ﷺ کی وہ تمام احادیثِ مبارکہ سماعت فرمائیں جو اس موضوع پر بہارِ شریعت میں بیان ہوئی ہیں:`,
        blocks: partAhadith,
      });
    }

    if (partAqaid.length > 0) {
      sections.push({
        id: 'aqaid',
        title: `تیسری بات: بنیادی عقائد و اصول (${partAqaid.length})`,
        oratorIntro: `پیارے سامعین! اب اس باب کے ضروری عقائد و اصول سنیے جن پر ایمان و عمل کی بنیاد قائم ہے:`,
        blocks: partAqaid,
      });
    }

    const combinedMasail = [...partMasail, ...partExtra];
    if (combinedMasail.length > 0) {
      sections.push({
        id: 'masail',
        title: `چوتھی بات: شرعی مسائل — واجبات، مکروہات، مفسدات، ممنوعات، حلال و حرام اور اچھا و بُرا (${combinedMasail.length})`,
        oratorIntro: `دوستو! اس حصے میں فرائض و واجبات، سنت و مستحب (اچھا و بھلا)، حلال و جائز، مکروہات، مفسدات اور حرام و ناجائز ممنوعات سب کچھ واضح شرعی حکم اور مشکل الفاظ کے معنی کے ساتھ بیان کیا جا رہا ہے:`,
        blocks: combinedMasail,
      });
    }

    if (partWaqiat.length > 0) {
      sections.push({
        id: 'waqiat',
        title: `پانچویں بات: مستند واقعات اور بزرگوں کے ارشادات (${partWaqiat.length})`,
        oratorIntro: `حاضرینِ محترم! اب اس مضمون سے متعلق صحابہ کرام اور اولیائے کرام کے سچے اور مستند واقعات سماعت فرمائیں:`,
        blocks: partWaqiat,
      });
    }

    // Tally ruling breakdown across all blocks in this speech
    const breakdown: SpeechRulingBreakdown = {
      wajibat: 0,
      sunnatBhalai: 0,
      halalJaiz: 0,
      makrohat: 0,
      mufsidaat: 0,
      haramMamnooaat: 0,
    };

    for (const sec of sections) {
      for (const b of sec.blocks) {
        switch (b.rulingTag) {
          case 'فرض و واجب':
            breakdown.wajibat++;
            break;
          case 'سنت، مستحب و بھلائی':
            breakdown.sunnatBhalai++;
            break;
          case 'حلال و جائز':
            breakdown.halalJaiz++;
            break;
          case 'مکروہ و ناپسندیدہ':
            breakdown.makrohat++;
            break;
          case 'مفسد و باطل':
            breakdown.mufsidaat++;
            break;
          case 'حرام، ناجائز و ممنوع (بُرا عمل)':
            breakdown.haramMamnooaat++;
            break;
        }
      }
    }

    const partTag = numParts > 1 ? ` — حصہ ${partNumber} از ${numParts}` : '';
    const speechTitle = `${topic.title}${partTag}`;

    const openingText =
      `پیارے بھائیو اور دوستو! خطبۂ مسنونہ، موضوع کے مطابق آیتِ مبارکہ اور حدیثِ پاک ﷺ کے بعد آج ہم کتاب «بہارِ شریعت» سے «${speechTitle}» پر تفصیلی بیان سماعت کریں گے۔ اس تقریر میں فرائض و واجبات، سنن و مستحبات (اچھے اور بھلے اعمال)، حلال و جائز امور، مکروہات، مفسدات (عمل توڑنے والی چیزیں) اور حرام و ناجائز ممنوعات (بُرے کام) مع آیات، احادیث، عقائد، مسائل اور مستند واقعات شامل کیے گئے ہیں، اور مشکل الفاظ کے آسان معنی قوسین میں ساتھ ساتھ درج ہیں۔`;

    const closingSummary =
      `عزیز بھائیو! آج کی اس تقریر «${speechTitle}» میں ہم نے بہارِ شریعت کی روشنی میں کل ${breakdown.wajibat} فرائض و واجبات، ${breakdown.sunnatBhalai} سنت و بھلائی کے امور، ${breakdown.halalJaiz} حلال و جائز مسائل، ${breakdown.makrohat} مکروہات، ${breakdown.mufsidaat} مفسدات اور ${breakdown.haramMamnooaat} حرام و ناجائز ممنوعات مع آیات، احادیث، عقائد اور مستند واقعات سماعت کیے۔ اللہ ہمیں اچھائی اور واجبات پر عمل کرنے، اور مکروہات، مفسدات، حرام اور تمام بُرائیوں سے بچنے کی توفیق عطا فرمائے۔`;

    const closingDua =
      'اللہ تعالیٰ ہمیں حق بات سننے، سمجھنے اور اُس پر عمل کرنے کی توفیق عطا فرمائے۔ آمین بجاہِ النبی الکریم ﷺ۔';

    const openingAyahAnnotated = {
      label: 'موضوع کے مطابق آیتِ مبارکہ مع ترجمہ',
      arabic: opening.ayahArabic,
      translation: annotateDifficultWords(opening.ayahTranslation),
      surahRef: opening.ayahRef,
    };

    const openingHadithAnnotated = {
      label: 'موضوع کے مطابق حدیثِ نبوی مع ترجمہ',
      arabic: opening.hadithArabic,
      translation: annotateDifficultWords(opening.hadithTranslation),
      source: opening.hadithRef,
    };

    let totalWords =
      countWords(KHUTBAH_ARABIC_EXACT) +
      countWords(openingAyahAnnotated.arabic) +
      countWords(openingAyahAnnotated.translation) +
      countWords(HADITH_INTRO_ARABIC_EXACT) +
      countWords(openingHadithAnnotated.arabic) +
      countWords(openingHadithAnnotated.translation) +
      countWords(openingText) +
      countWords(closingSummary) +
      countWords(closingDua);

    for (const sec of sections) {
      totalWords += countWords(sec.title) + countWords(sec.oratorIntro);
      for (const b of sec.blocks) {
        totalWords += blockWords(b);
      }
    }

    // Standard Urdu pulpit speech with Arabic recitation + pauses + explanations (~60 WPM)
    const rawMinutes = Math.round(totalWords / 60);
    const estimatedMinutes =
      numParts > 1 ? Math.max(50, Math.min(60, rawMinutes)) : Math.max(15, Math.min(60, rawMinutes));

    speeches.push({
      speechId: `${topic.id}-sp-${partNumber}`,
      topicId: topic.id,
      topicOrder: topic.order,
      partNumber,
      totalParts: numParts,
      title: speechTitle,
      khutbahArabic: KHUTBAH_ARABIC_EXACT,
      openingAyah: openingAyahAnnotated,
      hadithIntroArabic: HADITH_INTRO_ARABIC_EXACT,
      openingHadith: openingHadithAnnotated,
      salutation: 'پیارے بھائیو اور دوستو! السلام علیکم ورحمۃ اللہ وبرکاتہ۔',
      openingText,
      sections,
      rulingBreakdown: breakdown,
      closingSummary,
      closingDua,
      estimatedMinutes,
      wordCount: totalWords,
      itemCounts: {
        ayat: partAyat.length,
        ahadith: partAhadith.length,
        aqaid: partAqaid.length,
        masail: combinedMasail.length,
        waqiat: partWaqiat.length,
      },
    });
  }

  return speeches;
}

export function speechToPlainText(speech: PreparedSpeech): string {
  const lines: string[] = [];
  lines.push(`تقریر (${speech.topicOrder}.${speech.partNumber}): ${speech.title}`);
  lines.push(`ماخذ: بہارِ شریعت · دورانیہ: تقریباً ${speech.estimatedMinutes} منٹ`);
  lines.push('');
  lines.push(speech.khutbahArabic);
  lines.push('');
  lines.push(`﴿ ${speech.openingAyah.arabic} ﴾`);
  lines.push(`ترجمہ: ${speech.openingAyah.translation}`);
  lines.push(`(${speech.openingAyah.surahRef})`);
  lines.push('');
  lines.push(speech.hadithIntroArabic);
  lines.push(speech.openingHadith.arabic);
  lines.push(`ترجمہ: ${speech.openingHadith.translation}`);
  lines.push(`(${speech.openingHadith.source})`);
  lines.push('');
  lines.push(speech.salutation);
  lines.push('');
  lines.push(speech.openingText);
  lines.push('');

  for (const sec of speech.sections) {
    lines.push(`══ ${sec.title} ══`);
    lines.push(sec.oratorIntro);
    lines.push('');
    for (const block of sec.blocks) {
      const tag = block.rulingTag ? `[${block.rulingTag}] ` : '';
      if (block.heading) lines.push(`• ${tag}${block.heading}`);
      if (block.arabic) lines.push(block.arabic);
      lines.push(block.body);
      if (block.extra) lines.push(block.extra);
      if (block.source) lines.push(`(حوالہ: ${block.source})`);
      lines.push('');
    }
  }

  lines.push('══ خلاصہ اور دعا ══');
  lines.push(speech.closingSummary);
  lines.push('');
  lines.push(speech.closingDua);

  return lines.join('\n');
}
