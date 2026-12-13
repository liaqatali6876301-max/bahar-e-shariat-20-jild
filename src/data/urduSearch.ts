const URDU_STOPWORDS = new Set([
  'کیا', 'فرماتے', 'فرمائیں', 'علمائے', 'کرام', 'علماء', 'مفتی', 'صاحب', 'کیسا', 'کیسی', 'کیسے',
  'کون', 'کہاں', 'کب', 'کیوں', 'کتنا', 'کتنی', 'کتنے', 'ہے', 'ہیں', 'تھا', 'تھی', 'تھے', 'ہو',
  'ہوتا', 'ہوتی', 'ہوتے', 'ہوں', 'ہوگا', 'ہوگی', 'کا', 'کی', 'کے', 'کو', 'سے', 'میں', 'پر', 'تک',
  'اور', 'یا', 'تو', 'کہ', 'جو', 'جس', 'جن', 'اس', 'اُس', 'ان', 'اُن', 'یہ', 'وہ', 'اپنا', 'اپنے',
  'اپنی', 'کر', 'کرنا', 'کرنے', 'کرتا', 'کرتی', 'دیا', 'دینا', 'دینے', 'لیا', 'لینا', 'لینے',
  'گیا', 'جانا', 'جانے', 'والا', 'والی', 'والے', 'بارے', 'متعلق', 'حکم', 'شریعت', 'شرعی', 'بتائیں',
  'بتائیے', 'پوچھنا', 'مسئلہ', 'سوال', 'جواب', 'اگر', 'بھی', 'ہی', 'نہ', 'نہیں',
  'کچھ', 'کسی', 'کوئی', 'سب', 'طرح', 'پھر',
]);

// Directional / ruling modifier words: don't require them, but boost matches that include them near hits
const OPTIONAL_CONTEXT_WORDS = new Set([
  'بعد', 'پہلے', 'درست', 'جائز', 'ناجائز', 'مکروہ', 'حرام', 'واجب', 'فرض', 'سنت', 'مستحب',
]);

const FIQH_SYNONYM_GROUPS: string[][] = [
  ['میت', 'مردہ', 'فوت', 'انتقال', 'دفن', 'مرنے', 'مرتا', 'مرجائے'],
  ['غسل', 'نہانا', 'نہانے', 'نہائے', 'نہلانا', 'نہلانے', 'نہلایا', 'نہلائے'],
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
  'مستحب', 'مسنون', 'سنت', 'فرض', 'واجب', 'حرام', 'مکروہ', 'جائز', 'ناجائز', 'فاسد', 'باطل',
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
  const seenGroupHeads = new Set<string>();
  const rawTerms: string[] = [];

  for (const w of wordsToUse) {
    if (!rawTerms.includes(w)) rawTerms.push(w);
    const grp = TERM_TO_GROUP.get(w);
    if (grp) {
      const head = grp[0];
      if (!seenGroupHeads.has(head)) {
        seenGroupHeads.add(head);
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

function findWordPositions(normHay: string, term: string): number[] {
  const positions: number[] = [];
  let idx = normHay.indexOf(term);
  while (idx >= 0) {
    const prev = idx > 0 ? normHay[idx - 1] : ' ';
    const isUrduChar = /[\u0600-\u06FFa-z0-9]/.test(prev);
    if (!isUrduChar) {
      positions.push(idx);
      if (positions.length >= 8) break;
    }
    idx = normHay.indexOf(term, idx + term.length);
  }
  return positions;
}

export function evaluateUrduMatch(
  rawText: string,
  phraseNorm: string,
  concepts: string[][],
  parsed?: UrduSearchQuery
): { matchedConcepts: number; score: number; bestCenter: number } {
  if (!phraseNorm || concepts.length === 0) {
    return { matchedConcepts: 1, score: 1, bestCenter: 0 };
  }
  const normHay = normalizeUrdu(rawText);

  const exactIdx = normHay.indexOf(phraseNorm);
  if (exactIdx >= 0) {
    return {
      matchedConcepts: concepts.length,
      score: 700 + concepts.length * 100,
      bestCenter: exactIdx,
    };
  }

  let matchedConcepts = 0;
  let totalVariantHits = 0;
  let exactWordBonus = 0;
  const conceptPosLists: number[][] = [];

  for (const grp of concepts) {
    const allHitsForConcept: number[] = [];
    for (let i = 0; i < grp.length; i++) {
      const term = grp[i];
      const pts = findWordPositions(normHay, term);
      if (pts.length > 0) {
        totalVariantHits += 1;
        if (i === 0) exactWordBonus += 24;
        allHitsForConcept.push(...pts);
      }
    }
    if (allHitsForConcept.length > 0) {
      matchedConcepts += 1;
      conceptPosLists.push(allHitsForConcept);
    }
  }

  if (matchedConcepts === 0) {
    return { matchedConcepts: 0, score: 0, bestCenter: 0 };
  }

  // Distinct raw user word hits bonus (rewards texts hitting more of the user's exact words even if in same concept group)
  let rawTermMatchCount = 0;
  const rawPosLists: number[][] = [];
  if (parsed && parsed.rawTerms.length > 0) {
    for (const rt of parsed.rawTerms) {
      const pts = findWordPositions(normHay, rt);
      if (pts.length > 0) {
        rawTermMatchCount += 1;
        rawPosLists.push(pts);
      }
    }
  }

  let minSpread = 999999;
  let bestCenter = conceptPosLists[0][0];
  let hasAdjacentModifier = false;

  if (conceptPosLists.length >= 2) {
    for (let a = 0; a < conceptPosLists.length; a++) {
      for (let b = a + 1; b < conceptPosLists.length; b++) {
        for (const p1 of conceptPosLists[a]) {
          for (const p2 of conceptPosLists[b]) {
            const sp = Math.abs(p1 - p2);
            const mid = Math.floor((p1 + p2) / 2);
            let localModHit = false;
            if (parsed && parsed.contextModifiers.length > 0 && sp <= 140) {
              const localSlice = normHay.slice(Math.max(0, mid - 50), mid + 70);
              localModHit = parsed.contextModifiers.some((mod) =>
                localSlice.includes(mod)
              );
            }
            if (
              (localModHit && !hasAdjacentModifier && sp <= 140) ||
              (localModHit === hasAdjacentModifier && sp < minSpread)
            ) {
              minSpread = sp;
              bestCenter = mid;
              if (localModHit) hasAdjacentModifier = true;
            }
          }
        }
      }
    }
  }

  const proximityBonus =
    minSpread <= 45
      ? 140
      : minSpread <= 110
      ? 95
      : minSpread <= 220
      ? 55
      : minSpread <= 420
      ? 20
      : 0;

  let rulingBonus = 0;
  const windowText = normHay.slice(
    Math.max(0, bestCenter - 120),
    bestCenter + 220
  );
  for (const rw of RULING_SIGNAL_WORDS) {
    if (windowText.includes(rw)) {
      rulingBonus += 15;
      break;
    }
  }

  // Boost optional modifier words (e.g., "بعد", "پہلے", "جائز") appearing right near the cluster
  let modifierBonus = hasAdjacentModifier ? 65 : 0;
  if (!hasAdjacentModifier && parsed && parsed.contextModifiers.length > 0) {
    for (const mod of parsed.contextModifiers) {
      if (windowText.includes(mod)) {
        modifierBonus += 35;
      }
    }
  }

  const score =
    matchedConcepts * 150 +
    rawTermMatchCount * 10 +
    totalVariantHits * 8 +
    exactWordBonus +
    proximityBonus +
    modifierBonus +
    rulingBonus;

  return { matchedConcepts, score, bestCenter };
}

export function buildSmartSnippet(text: string, bestCenter: number): string {
  if (text.length <= 360) return text;
  let start = Math.max(0, bestCenter - 85);
  if (start > 0) {
    // Prefer snapping backward to a Urdu full stop or comma within 95 chars before bestCenter
    const lookbackStart = Math.max(0, bestCenter - 110);
    const segment = text.slice(lookbackStart, bestCenter);
    const periodIdx = segment.lastIndexOf('۔');
    if (periodIdx >= 0) {
      start = lookbackStart + periodIdx + 1;
      while (start < text.length && text[start] === ' ') start += 1;
    } else {
      const sp = text.indexOf(' ', start);
      if (sp > 0 && sp - start < 25) start = sp + 1;
    }
  }
  let end = Math.min(text.length, start + 360);
  if (end < text.length) {
    const sp = text.lastIndexOf(' ', end);
    if (sp > start + 180) end = sp;
  }
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}
