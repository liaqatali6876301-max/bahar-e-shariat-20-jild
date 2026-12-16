const URDU_STOPWORDS = new Set([
  'کیا', 'فرماتے', 'فرمائیں', 'علمائے', 'کرام', 'علماء', 'مفتی', 'صاحب', 'کیسا', 'کیسی', 'کیسے',
  'کون', 'کہاں', 'کب', 'کیوں', 'کتنا', 'کتنی', 'کتنے', 'ہے', 'ہیں', 'تھا', 'تھی', 'تھے', 'ہو',
  'ہوتا', 'ہوتی', 'ہوتے', 'ہوں', 'ہوگا', 'ہوگی', 'کا', 'کی', 'کے', 'کو', 'سے', 'میں', 'پر', 'تک',
  'اور', 'یا', 'تو', 'کہ', 'جو', 'جس', 'جن', 'اس', 'اُس', 'ان', 'اُن', 'یہ', 'وہ', 'اپنا', 'اپنے',
  'اپنی', 'کر', 'کرنا', 'کرنے', 'کرتا', 'کرتی', 'دیا', 'دینا', 'دینے', 'لیا', 'لینا', 'لینے',
  'گیا', 'جانا', 'جانے', 'والا', 'والی', 'والے', 'بارے', 'متعلق', 'حکم', 'شریعت', 'شرعی', 'بتائیں',
  'بتائیے', 'پوچھنا', 'مسئلہ', 'سوال', 'جواب', 'اگر', 'بھی', 'ہی', 'نہ', 'نہیں',
  'کچھ', 'کسی', 'کوئی', 'سب', 'طرح', 'پھر', 'دیتا', 'دیتی', 'دیتے', 'دے', 'لے', 'لیتے',
]);

// Directional / ruling modifier words: boost matches that include them near hits
const OPTIONAL_CONTEXT_WORDS = new Set([
  'بعد', 'پہلے', 'درمیان', 'دوران', 'بغیر', 'ساتھ', 'درست', 'جائز', 'ناجائز',
  'مکروہ', 'حرام', 'واجب', 'فرض', 'سنت', 'مستحب',
]);

const FIQH_SYNONYM_GROUPS: string[][] = [
  ['میت', 'مردہ', 'فوت', 'انتقال', 'مرنے', 'مرتا', 'مرجائے'],
  ['غسل', 'نہانا', 'نہانے', 'نہائے', 'نہایا', 'نہلانا', 'نہلانے', 'نہلایا', 'نہلائے'],
  ['وضو', 'طہارت', 'استنجا'],
  ['نماز', 'صلاۃ', 'صلوۃ', 'رکعت', 'سجدہ', 'قیام', 'جماعت'],
  ['روزہ', 'صوم', 'افطار', 'سحری', 'رمضان', 'کفارہ'],
  ['زکوۃ', 'زکات', 'صدقہ', 'فطرہ', 'عشر', 'نصاب'],
  ['نکاح', 'شادی', 'بیاہ', 'مہر', 'ولیمہ'],
  ['طلاق', 'خلع', 'عدت', 'رجعت', 'حلالہ', 'مطلقہ'],
  ['بیوی', 'عورت', 'زوجہ', 'خاتون', 'منکوحہ'],
  ['شوہر', 'خاوند', 'مرد', 'میاں'],
  ['وراثت', 'ترکہ', 'میراث', 'وارث', 'ورثاء'],
  ['خرید', 'فروخت', 'بیع', 'تجارت', 'سودا', 'قیمت'],
  ['سفر', 'مسافر', 'قصر', 'مسافت'],
  ['حج', 'عمرہ', 'احرام', 'طواف', 'سعی', 'قربانی'],
  ['جنازہ', 'کفن', 'دفن', 'قبر', 'تجہیز', 'تکفین'],
  ['تیمم', 'پانی', 'مٹی'],
  ['حیض', 'نفاس', 'استحاضہ', 'ناپاک'],
  ['مسجد', 'امام', 'مقتدی', 'اذان', 'اقامت'],
  ['سود', 'ربا', 'قرض', 'ادھار'],
  ['ذبح', 'قربانی', 'عقیقہ', 'حلال'],
  ['قسم', 'حلف', 'نذر', 'منت'],
];

const RULING_SIGNAL_WORDS = [
  'مستحب', 'مسنون', 'سنت', 'فرض', 'واجب', 'حرام', 'مکروہ', 'جائز', 'ناجائز', 'فاسد', 'باطل', 'مباح',
];

export function normalizeUrdu(str: string): string {
  return str
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ہ')
    .replace(/أ|إ|آ/g, 'ا')
    .toLowerCase();
}

const TERM_TO_GROUP = new Map<string, string[]>();
for (const group of FIQH_SYNONYM_GROUPS) {
  const normGroup = group.map(normalizeUrdu);
  for (const term of normGroup) {
    TERM_TO_GROUP.set(term, normGroup);
  }
}

export interface UrduSearchQuery {
  concepts: string[][];
  rawTerms: string[];
  contextModifiers: string[];
}

export function extractUrduConcepts(query: string): string[][] {
  return parseUrduQuery(query).concepts;
}

export function parseUrduQuery(query: string): UrduSearchQuery {
  const normQ = normalizeUrdu(query.trim());
  const rawWords = normQ.split(/[\s،۔؟!:,؛()]+/).filter(Boolean);

  const contextModifiers: string[] = [];
  const coreWords: string[] = [];
  for (const w of rawWords) {
    if (w.length < 2 || URDU_STOPWORDS.has(w)) continue;
    if (OPTIONAL_CONTEXT_WORDS.has(w)) {
      contextModifiers.push(w);
    } else {
      coreWords.push(w);
    }
  }

  const wordsToUse =
    coreWords.length > 0
      ? coreWords
      : contextModifiers.length > 0
      ? contextModifiers
      : rawWords.filter((w) => w.length >= 2);

  const concepts: string[][] = [];
  const seenGroupKeys = new Set<string>();
  const rawTerms: string[] = [];

  for (const w of wordsToUse) {
    if (!rawTerms.includes(w)) rawTerms.push(w);
    const grp = TERM_TO_GROUP.get(w);
    if (grp) {
      // Keep distinct user words separate even if they share a broad domain group
      // (e.g. "غسل" and "نہانا" in "میت کو غسل دینے کے بعد نہانا")
      const key = `${grp[0]}:${w}`;
      if (!seenGroupKeys.has(key)) {
        seenGroupKeys.add(key);
        concepts.push([w, ...grp.filter((x) => x !== w)]);
      }
    } else {
      const variants = [w];
      if (w.length >= 5) {
        for (const suf of ['انے', 'انا', 'نے', 'نا', 'وں', 'یں', 'ات', 'ے', 'ا', 'ی']) {
          if (w.endsWith(suf) && w.length - suf.length >= 3) {
            variants.push(w.slice(0, -suf.length));
            break;
          }
        }
      }
      concepts.push(variants);
    }
  }
  return { concepts, rawTerms, contextModifiers };
}

const WORD_CHAR_RE = /[\u0600-\u06FFa-z0-9]/;

function isWordBoundaryTrailing(normHay: string, end: number, termLen: number): boolean {
  if (end >= normHay.length) return true;
  const next = normHay[end];
  if (!WORD_CHAR_RE.test(next)) return true;
  if (termLen >= 3) {
    const next2 = normHay[end + 1] ?? ' ';
    if ((next === 'ے' || next === 'ی' || next === 'ا') && !WORD_CHAR_RE.test(next2)) {
      return true;
    }
    const two = normHay.slice(end, end + 2);
    const next3 = normHay[end + 2] ?? ' ';
    if ((two === 'وں' || two === 'یں' || two === 'ات') && !WORD_CHAR_RE.test(next3)) {
      return true;
    }
  }
  return false;
}

function findWordPositions(normHay: string, term: string): number[] {
  const positions: number[] = [];
  let idx = normHay.indexOf(term);
  while (idx >= 0) {
    const prev = idx > 0 ? normHay[idx - 1] : ' ';
    if (!WORD_CHAR_RE.test(prev) && isWordBoundaryTrailing(normHay, idx + term.length, term.length)) {
      positions.push(idx);
      if (positions.length >= 10) break;
    }
    idx = normHay.indexOf(term, idx + term.length);
  }
  return positions;
}

export interface UrduMatchEvaluation {
  matchedConcepts: number;
  score: number;
  bestCenter: number;
  minSpread: number;
}

export function evaluateUrduMatch(
  rawText: string,
  phraseNorm: string,
  concepts: string[][],
  parsed?: UrduSearchQuery
): UrduMatchEvaluation {
  if (!phraseNorm || concepts.length === 0) {
    return { matchedConcepts: 1, score: 1, bestCenter: 0, minSpread: 0 };
  }
  const normHay = normalizeUrdu(rawText);

  const exactIdx = normHay.indexOf(phraseNorm);
  if (exactIdx >= 0) {
    return {
      matchedConcepts: concepts.length,
      score: 900 + concepts.length * 100,
      bestCenter: exactIdx,
      minSpread: 0,
    };
  }

  let matchedConcepts = 0;
  let totalVariantHits = 0;
  let exactWordBonus = 0;
  const conceptPosLists: number[][] = [];
  const usedPositions = new Set<number>();

  for (const grp of concepts) {
    const allHitsForConcept: number[] = [];
    for (let i = 0; i < grp.length; i++) {
      const term = grp[i];
      const pts = findWordPositions(normHay, term);
      if (pts.length > 0) {
        totalVariantHits += 1;
        if (i === 0) exactWordBonus += 32;
        allHitsForConcept.push(...pts);
      }
    }
    if (allHitsForConcept.length > 0) {
      // If two concepts share the same synonym group (e.g. "غسل" and "نہانا"),
      // prefer distinct occurrence positions when checking spread
      const distinctPts = allHitsForConcept.filter((p) => !usedPositions.has(p));
      const chosenPts = distinctPts.length > 0 ? distinctPts : allHitsForConcept;
      usedPositions.add(chosenPts[0]);
      matchedConcepts += 1;
      conceptPosLists.push(chosenPts);
    }
  }

  if (matchedConcepts === 0) {
    return { matchedConcepts: 0, score: 0, bestCenter: 0, minSpread: 999999 };
  }

  let rawTermMatchCount = 0;
  if (parsed && parsed.rawTerms.length > 0) {
    for (const rt of parsed.rawTerms) {
      if (findWordPositions(normHay, rt).length > 0) {
        rawTermMatchCount += 1;
      }
    }
  }

  let minSpread = 0;
  let bestCenter = conceptPosLists[0][0];
  let hasAdjacentModifier = false;

  if (conceptPosLists.length >= 2) {
    minSpread = 999999;
    // Find tightest window covering all matched concepts
    for (const anchor of conceptPosLists[0]) {
      let lo = anchor;
      let hi = anchor;
      for (let cIdx = 1; cIdx < conceptPosLists.length; cIdx++) {
        let closest = conceptPosLists[cIdx][0];
        let bestDist = Math.abs(closest - anchor);
        for (const p of conceptPosLists[cIdx]) {
          const d = Math.abs(p - anchor);
          if (d < bestDist) {
            bestDist = d;
            closest = p;
          }
        }
        if (closest < lo) lo = closest;
        if (closest > hi) hi = closest;
      }
      const span = hi - lo;
      const mid = Math.floor((lo + hi) / 2);
      let localModHit = false;
      if (parsed && parsed.contextModifiers.length > 0 && span <= 150) {
        const localSlice = normHay.slice(Math.max(0, lo - 45), hi + 65);
        localModHit = parsed.contextModifiers.some((mod) => localSlice.includes(mod));
      }
      if (
        (localModHit && !hasAdjacentModifier && span <= 150) ||
        (localModHit === hasAdjacentModifier && span < minSpread)
      ) {
        minSpread = span;
        bestCenter = mid;
        if (localModHit) hasAdjacentModifier = true;
      }
    }
  }

  // Strongly reward tight same-sentence matches; penalize wide cross-paragraph scatter
  const proximityBonus =
    minSpread <= 55
      ? 190
      : minSpread <= 110
      ? 135
      : minSpread <= 185
      ? 75
      : minSpread <= 280
      ? 15
      : -120;

  let rulingBonus = 0;
  const windowText = normHay.slice(
    Math.max(0, bestCenter - 110),
    bestCenter + 190
  );
  for (const rw of RULING_SIGNAL_WORDS) {
    if (windowText.includes(rw)) {
      rulingBonus += 25;
      break;
    }
  }

  let modifierBonus = hasAdjacentModifier ? 95 : 0;
  if (!hasAdjacentModifier && parsed && parsed.contextModifiers.length > 0) {
    for (const mod of parsed.contextModifiers) {
      if (windowText.includes(mod)) {
        modifierBonus += 45;
      }
    }
  }

  const score =
    matchedConcepts * 160 +
    rawTermMatchCount * 35 +
    totalVariantHits * 6 +
    exactWordBonus +
    proximityBonus +
    modifierBonus +
    rulingBonus;

  return { matchedConcepts, score, bestCenter, minSpread };
}

export function buildSmartSnippet(text: string, bestCenter: number): string {
  if (text.length <= 240) return text;
  const safeCenter = Math.max(0, Math.min(text.length - 1, bestCenter));
  const lookbackStart = Math.max(0, safeCenter - 110);
  const before = text.slice(lookbackStart, safeCenter);
  const lastSep = Math.max(
    before.lastIndexOf('۔'),
    before.lastIndexOf('؟'),
    before.lastIndexOf('،')
  );
  let start = 0;
  if (lastSep >= 0) {
    start = lookbackStart + lastSep + 1;
    while (start < text.length && text[start] === ' ') start += 1;
  } else if (lookbackStart > 0) {
    const sp = text.indexOf(' ', lookbackStart);
    start = sp > 0 && sp < safeCenter ? sp + 1 : lookbackStart;
  }

  // Guarantee bestCenter + ruling fits cleanly inside the 240-char window
  if (safeCenter - start > 110) {
    const sp = text.indexOf(' ', Math.max(0, safeCenter - 90));
    start = sp > 0 && sp < safeCenter ? sp + 1 : Math.max(0, safeCenter - 90);
  }

  const minEnd = Math.min(text.length, safeCenter + 120);
  const maxEnd = Math.min(text.length, Math.max(minEnd, start + 240));
  const afterSlice = text.slice(start, maxEnd);
  const firstEnd = afterSlice.indexOf('۔', Math.max(50, safeCenter - start + 30));
  let end = firstEnd >= 0 ? start + firstEnd + 1 : maxEnd;
  if (end < text.length && firstEnd < 0) {
    const sp = text.lastIndexOf(' ', end);
    if (sp > safeCenter + 30) end = sp;
  }
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}
