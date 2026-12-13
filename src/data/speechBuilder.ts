import { TopicFullData, TopicMeta } from './topicsManifest';
import { TashreehResult, explainAqeedahOrMasalah } from './tashreehEngine';
import {
  HADITH_INTRO_ARABIC_EXACT,
  KHUTBAH_ARABIC_EXACT,
  SpeechOpeningScripture,
  TOPIC_SPEECH_OPENINGS,
} from './speechOpenings';

export interface SpeechBlock {
  kind: 'paragraph' | 'ayah' | 'hadith' | 'aqeedah' | 'masalah' | 'waqiah' | 'quote';
  heading?: string;
  arabic?: string;
  body: string;
  tashreeh?: TashreehResult;
  extra?: string;
  source?: string;
}

export interface SpeechSection {
  id: string;
  title: string;
  oratorIntro: string;
  blocks: SpeechBlock[];
}

export interface PreparedSpeech {
  topicId: string;
  order: number;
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
  closingSummary: string;
  closingDua: string;
  estimatedMinutes: number;
  wordCount: number;
}

function cleanBookText(input: string): string {
  return input
    .replace(/اس\s*جلد\s*میں/g, 'اس باب میں')
    .replace(/جلد\s*(اول|دوم|سوم|چہارم|پنجم|ششم|ہفتم|ہشتم|نہم|دہم|یازدہم|دوازدہم|سیزدہم|چہار\s*دہم|پانزدہم|شانزدہم|ہفدہم|ہشتدہم|نوزدہم|بیستم|\d+|[۰-۹]+)\s*[،:\-–—]?\s*/g, '')
    .replace(/حصہ\s*(اول|دوم|سوم|چہارم|پنجم|ششم|ہفتم|ہشتم|نہم|دہم|\d+|[۰-۹]+)\s*[،:\-–—]?\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function isEditorialNoise(text: string): boolean {
  return /صدر\s*الشریعہ.*ہر\s*باب\s*کے\s*آغاز|تیسرے\s*صاحبزادے|پیش\s*لفظ|مقدمۃ\s*الکتاب|فہرستِ\s*مضامین/i.test(
    text
  );
}

function stripLeadingTopicHeader(para: string): string {
  return para.replace(/^\s*(?:باب|فصل|مسئلہ|عقیدہ)\s*[:：\-]?\s*/, '').trim();
}

function extractMatchingParagraphs(
  data: TopicFullData,
  patterns: RegExp[],
  limit: number,
  usedPages: Set<string>
): { page: number; text: string }[] {
  const matches: { page: number; text: string }[] = [];
  for (const pg of data.pages) {
    for (let idx = 0; idx < pg.paragraphs.length; idx++) {
      const key = `${pg.page}-${idx}`;
      if (usedPages.has(key)) continue;
      const p = pg.paragraphs[idx].trim();
      if (p.length < 40 || isEditorialNoise(p)) continue;
      if (patterns.some((re) => re.test(p))) {
        matches.push({ page: pg.page, text: cleanBookText(p) });
        usedPages.add(key);
        if (matches.length >= limit) return matches;
      }
    }
  }
  return matches;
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

export function buildTopicSpeech(
  topic: TopicMeta,
  data: TopicFullData
): PreparedSpeech {
  const usedParagraphKeys = new Set<string>();
  const sections: SpeechSection[] = [];
  const opening = resolveOpeningScripture(topic, data);

  const openingParas: string[] = [];
  for (const pg of data.pages.slice(0, 2)) {
    for (let idx = 0; idx < pg.paragraphs.length; idx++) {
      const text = cleanBookText(pg.paragraphs[idx]);
      if (text.length >= 45 && !isEditorialNoise(text)) {
        openingParas.push(text);
        usedParagraphKeys.add(`${pg.page}-${idx}`);
        if (openingParas.length >= 2) break;
      }
    }
    if (openingParas.length >= 2) break;
  }

  const openingLead =
    openingParas.length > 0
      ? `پیارے بھائیو اور دوستو! خطبۂ مسنونہ، موضوع کے مطابق آیتِ مبارکہ اور حدیثِ پاک ﷺ کے بعد آج ہم کتاب «بہارِ شریعت» سے «${topic.title}» کے ضروری احکام، عقائد اور مسائل آسان اردو تشریح کے ساتھ سیکھیں گے۔ کتاب میں اس مضمون کا آغاز یوں فرمایا گیا ہے: «${openingParas[0]}»`
      : `پیارے بھائیو اور دوستو! خطبۂ مسنونہ، آیتِ مبارکہ اور حدیثِ پاک ﷺ کے بعد آج کی اس مجلس میں ہم «بہارِ شریعت» سے «${topic.title}» کا بیان آسان اردو اور تشریح کے ساتھ سماعت کریں گے۔`;

  // 1. مزید آیاتِ قرآنی
  const ayatBlocks: SpeechBlock[] = [];
  for (const a of data.ayat.slice(0, 6)) {
    if (isEditorialNoise(a.translation || '')) continue;
    if (
      a.arabic?.trim() &&
      opening.ayahArabic.includes(a.arabic.trim().slice(0, 20))
    ) {
      continue;
    }
    ayatBlocks.push({
      kind: 'ayah',
      heading: a.surahRef,
      arabic: a.arabic,
      body: a.translation,
      extra: cleanBookText(a.context),
      source: cleanBookText(a.sourcePage),
    });
  }
  if (ayatBlocks.length > 0) {
    sections.push({
      id: 'ayat',
      title: 'پہلی بات: مزید قرآنی ارشادات (بہارِ شریعت سے)',
      oratorIntro: `عزیز دوستو! ابتدائی آیتِ مبارکہ کے بعد آئیے «${topic.title}» کے متعلق بہارِ شریعت میں موجود دیگر قرآنی حوالہ جات بھی سماعت کرتے ہیں:`,
      blocks: ayatBlocks,
    });
  }

  // 2. مزید احادیثِ نبوی
  const hadithBlocks: SpeechBlock[] = [];
  for (const h of data.ahadith.slice(0, 8)) {
    if (isEditorialNoise(h.text || '')) continue;
    if (
      h.arabic?.trim() &&
      opening.hadithArabic.includes(h.arabic.trim().slice(0, 20))
    ) {
      continue;
    }
    hadithBlocks.push({
      kind: 'hadith',
      heading: h.title,
      arabic: h.arabic,
      body: h.text,
      source: cleanBookText(`${h.narratorAndSource}${h.sourcePage ? ` · ${h.sourcePage}` : ''}`),
    });
  }
  if (hadithBlocks.length > 0) {
    sections.push({
      id: 'ahadith',
      title: 'دوسری بات: مزید احادیثِ نبوی ﷺ (بہارِ شریعت سے)',
      oratorIntro: `بھائیو اور بزرگو! ابتدائی حدیثِ پاک کے بعد اب پیارے آقا ﷺ کے مزید فرامین سنیے جو بہارِ شریعت میں اس موضوع پر نقل کیے گئے ہیں:`,
      blocks: hadithBlocks,
    });
  }

  // 3. عقائد و اصول مع آسان تشریح
  const aqaidBlocks: SpeechBlock[] = [];
  for (const c of data.aqaid.slice(0, 10)) {
    const bodyText = cleanBookText(c.text);
    aqaidBlocks.push({
      kind: 'aqeedah',
      heading: c.title,
      body: bodyText,
      tashreeh: explainAqeedahOrMasalah(c.title, bodyText, 'aqeedah'),
      source: cleanBookText(`${c.reference}${c.sourcePage ? ` · ${c.sourcePage}` : ''}`),
    });
  }
  if (aqaidBlocks.length === 0) {
    const usulParas = extractMatchingParagraphs(
      data,
      [/عقیدہ|ایمان|اصول|قاعدہ|شرعاً|فرض|واجب|سنت|لازم/],
      5,
      usedParagraphKeys
    );
    for (const up of usulParas) {
      const heading = 'بنیادی عقیدہ و اصول';
      aqaidBlocks.push({
        kind: 'aqeedah',
        heading,
        body: up.text,
        tashreeh: explainAqeedahOrMasalah(heading, up.text, 'aqeedah'),
        source: `${topic.title}، صفحہ ${up.page}`,
      });
    }
  }
  if (aqaidBlocks.length > 0) {
    sections.push({
      id: 'aqaid',
      title: 'تیسری بات: بنیادی عقائد اور اُن کی آسان تشریح',
      oratorIntro: `پیارے سامعین! اب اس موضوع کے ضروری عقائد اور اصول سنیں۔ ہر عقیدے کے نیچے عام آدمی کے سمجھنے کے لیے آسان اردو تشریح بھی دی گئی ہے:`,
      blocks: aqaidBlocks,
    });
  }

  // 4. شرعی مسائل مع آسان تشریح
  const masailBlocks: SpeechBlock[] = [];
  for (const m of data.masail.slice(0, 12)) {
    const bodyText = cleanBookText(m.text);
    masailBlocks.push({
      kind: 'masalah',
      heading: m.title,
      body: bodyText,
      tashreeh: explainAqeedahOrMasalah(m.title, bodyText, 'masalah'),
      source: cleanBookText(`${m.reference}${m.sourcePage ? ` · ${m.sourcePage}` : ''}`),
    });
  }
  if (masailBlocks.length === 0) {
    const masailParas = extractMatchingParagraphs(
      data,
      [/مسئلہ|جائز|ناجائز|مکروہ|حرام|حلال|حکم/],
      6,
      usedParagraphKeys
    );
    for (const mp of masailParas) {
      const cleanBody = stripLeadingTopicHeader(mp.text);
      const heading = 'شرعی حکم و آسان وضاحت';
      masailBlocks.push({
        kind: 'masalah',
        heading,
        body: cleanBody,
        tashreeh: explainAqeedahOrMasalah(heading, cleanBody, 'masalah'),
        source: `${topic.title}، صفحہ ${mp.page}`,
      });
    }
  }
  if (masailBlocks.length > 0) {
    sections.push({
      id: 'masail',
      title: 'چوتھی بات: روزمرہ شرعی مسائل اور اُن کی تشریح',
      oratorIntro: `دوستو! اب عملی زندگی کے اہم شرعی مسائل سادہ تشریح اور مشکل الفاظ کے معنی کے ساتھ سماعت فرمائیں:`,
      blocks: masailBlocks,
    });
  }

  // 5. مستند واقعات
  const waqiatBlocks: SpeechBlock[] = [];
  for (const w of data.waqiat.slice(0, 5)) {
    waqiatBlocks.push({
      kind: 'waqiah',
      heading: w.title,
      body: cleanBookText(w.narrative),
      extra: w.lesson ? `اس واقعے کا سبق: ${cleanBookText(w.lesson)}` : undefined,
      source: cleanBookText(`${w.reference}${w.sourcePage ? ` · ${w.sourcePage}` : ''}`),
    });
  }
  if (waqiatBlocks.length === 0) {
    const narrativeParas = extractMatchingParagraphs(
      data,
      [
        /حضرت|صحابہ|صدیق|فاروق|عثمان|علی|غوث|آدم|ملائکہ|جبرئیل|روایت|حکایت|واقعہ|فرماتے\s*ہیں/,
      ],
      4,
      usedParagraphKeys
    );
    for (const np of narrativeParas) {
      waqiatBlocks.push({
        kind: 'waqiah',
        heading: 'بزرگوں کا تذکرہ و روایت (بہارِ شریعت سے)',
        body: np.text,
        source: `${topic.title}، صفحہ ${np.page}`,
      });
    }
  }
  if (waqiatBlocks.length > 0) {
    sections.push({
      id: 'waqiat',
      title: 'پانچویں بات: سچے واقعات اور بزرگوں کے ارشادات',
      oratorIntro: `حاضرینِ محترم! آئیے اس مضمون کی مزید وضاحت کے لیے صحابہ کرام اور بزرگوں کے سچے واقعات سنتے ہیں جو بہارِ شریعت میں بیان ہوئے ہیں:`,
      blocks: waqiatBlocks,
    });
  }

  // Fallback verbatim points if topic is very short
  const totalBlocks = sections.reduce((sum, s) => sum + s.blocks.length, 0);
  if (totalBlocks < 4) {
    const extraQuotes: SpeechBlock[] = [];
    for (const pg of data.pages) {
      for (let idx = 0; idx < pg.paragraphs.length; idx++) {
        const key = `${pg.page}-${idx}`;
        if (usedParagraphKeys.has(key)) continue;
        const text = cleanBookText(pg.paragraphs[idx]);
        if (text.length < 30) continue;
        extraQuotes.push({
          kind: 'masalah',
          heading: `بہارِ شریعت — صفحہ ${pg.page}`,
          body: text,
          tashreeh: explainAqeedahOrMasalah(topic.title, text, 'masalah'),
          source: `${topic.title}، صفحہ ${pg.page}`,
        });
        usedParagraphKeys.add(key);
        if (extraQuotes.length >= 6) break;
      }
      if (extraQuotes.length >= 6) break;
    }
    if (extraQuotes.length > 0) {
      sections.push({
        id: 'verbatim-points',
        title: 'مزید ضروری باتیں اور آسان تشریح',
        oratorIntro: `دوستو! اس موضوع کی باقی اہم باتیں بہارِ شریعت سے آسان وضاحت کے ساتھ ملاحظہ فرمائیں:`,
        blocks: extraQuotes,
      });
    }
  }

  const closingSummary = `عزیز بھائیو! آج ہم نے بہارِ شریعت سے «${topic.title}» کے بارے میں قرآن، حدیث، عقائد، مسائل اور واقعات سادہ تشریح کے ساتھ سیکھے۔ کوشش کریں کہ ان باتوں کو خود بھی یاد رکھیں اور اپنے گھر والوں کو بھی آسان لفظوں میں سکھائیں۔`;

  const closingDua =
    'اللہ تعالیٰ ہمیں حق بات سننے، سمجھنے اور اُس پر عمل کرنے کی توفیق عطا فرمائے۔ آمین بجاہِ النبی الکریم ﷺ۔';

  let totalWords = 0;
  const countW = (s?: string) => (s ? s.trim().split(/\s+/).filter(Boolean).length : 0);
  totalWords +=
    countW(KHUTBAH_ARABIC_EXACT) +
    countW(opening.ayahArabic) +
    countW(opening.ayahTranslation) +
    countW(HADITH_INTRO_ARABIC_EXACT) +
    countW(opening.hadithArabic) +
    countW(opening.hadithTranslation) +
    countW(openingLead) +
    countW(closingSummary) +
    countW(closingDua);
  for (const sec of sections) {
    totalWords += countW(sec.title) + countW(sec.oratorIntro);
    for (const b of sec.blocks) {
      totalWords +=
        countW(b.heading) +
        countW(b.arabic) +
        countW(b.body) +
        countW(b.tashreeh?.plainSummary) +
        countW(b.extra);
    }
  }

  return {
    topicId: topic.id,
    order: topic.order,
    title: topic.title,
    khutbahArabic: KHUTBAH_ARABIC_EXACT,
    openingAyah: {
      label: 'موضوع کے مطابق آیتِ مبارکہ مع ترجمہ',
      arabic: opening.ayahArabic,
      translation: opening.ayahTranslation,
      surahRef: opening.ayahRef,
    },
    hadithIntroArabic: HADITH_INTRO_ARABIC_EXACT,
    openingHadith: {
      label: 'موضوع کے مطابق حدیثِ نبوی مع ترجمہ',
      arabic: opening.hadithArabic,
      translation: opening.hadithTranslation,
      source: opening.hadithRef,
    },
    salutation: 'پیارے بھائیو اور دوستو! السلام علیکم ورحمۃ اللہ وبرکاتہ۔',
    openingText: openingLead,
    sections,
    closingSummary,
    closingDua,
    estimatedMinutes: Math.max(3, Math.round(totalWords / 110)),
    wordCount: totalWords,
  };
}

export function speechToPlainText(speech: PreparedSpeech): string {
  const lines: string[] = [];
  lines.push(`تقریر (${speech.order}): ${speech.title}`);
  lines.push(`ماخذ: بہارِ شریعت (مع آسان تشریح)`);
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
      if (block.heading) lines.push(`• ${block.heading}`);
      if (block.arabic) lines.push(block.arabic);
      lines.push(block.body);
      if (block.tashreeh) {
        lines.push(`آسان تشریح: ${block.tashreeh.plainSummary}`);
        lines.push(block.tashreeh.rulingGuidance);
        if (block.tashreeh.difficultWords.length > 0) {
          lines.push(
            `مشکل الفاظ کے معنی: ${block.tashreeh.difficultWords
              .map((w) => `${w.term} (${w.meaning})`)
              .join(' | ')}`
          );
        }
      }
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
