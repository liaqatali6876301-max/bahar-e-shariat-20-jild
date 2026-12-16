import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, Search } from 'lucide-react';
import {
  TOPIC_TAB_LABELS,
  TopicFullData,
  TopicMeta,
  TopicTabKey,
} from '../data/topicsManifest';
import { TOTAL_SAWALNAMA_COUNT } from '../data/sawalnamaStats';
import { getCachedTopicChunk, loadTopicChunk } from '../data/topicLoader';
import {
  buildSmartSnippet,
  evaluateUrduMatch,
  normalizeUrdu,
  parseUrduQuery,
} from '../data/urduSearch';

interface SearchResult {
  id: string;
  topicId: string;
  topicTitle: string;
  tab: TopicTabKey;
  pageJump?: number;
  title: string;
  snippet: string;
  dedupText: string;
  reference: string;
  matchedConcepts: number;
  minSpread: number;
  score: number;
}

interface SearchResultsViewProps {
  topics: TopicMeta[];
  query: string;
  onQueryChange: (q: string) => void;
  onSelectResult: (topicId: string, tab: TopicTabKey, pageJump?: number) => void;
  onBackHome: () => void;
}

type FilterCategory =
  | 'all'
  | 'sawalnama'
  | 'masail'
  | 'aqaid'
  | 'ayat'
  | 'ahadith'
  | 'waqiat'
  | 'fulltext';

const ALL_CHUNKS = Array.from({ length: 20 }, (_, i) => i + 1);

const TAB_PRIORITY: Record<TopicTabKey, number> = {
  sawalnama: 7,
  masail: 6,
  aqaid: 5,
  ahadith: 4,
  ayat: 3,
  waqiat: 2,
  fulltext: 1,
  speech: 0,
  overview: 0,
};

function makeSearchDedupKey(text: string): string {
  return normalizeUrdu(text)
    .replace(
      /^(?:سوال|جواب|مسئلہ|عقیدہ|حدیث)\s*(?:\(?\s*[\d۰-۹]+\s*\)?)?\s*[:：]?\s*/g,
      ''
    )
    .replace(/[…۔،؛:：؟!«»"“”()[\]\-–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 46);
}

export const SearchResultsView: React.FC<SearchResultsViewProps> = ({
  topics,
  query,
  onQueryChange,
  onSelectResult,
  onBackHome,
}) => {
  const [category, setCategory] = useState<FilterCategory>('all');
  const [chunks, setChunks] = useState<Record<number, Record<string, TopicFullData>>>(() => {
    const initial: Record<number, Record<string, TopicFullData>> = {};
    for (const c of ALL_CHUNKS) {
      const cached = getCachedTopicChunk(c);
      if (cached) initial[c] = cached;
    }
    return initial;
  });
  const [loadedChunkCount, setLoadedChunkCount] = useState<number>(
    () => Object.keys(chunks).length
  );
  const [visibleLimit, setVisibleLimit] = useState<number>(20);

  useEffect(() => {
    let cancelled = false;
    async function loadAll() {
      const pending = ALL_CHUNKS.filter((c) => !chunks[c]);
      const batchSize = 5;
      for (let i = 0; i < pending.length; i += batchSize) {
        if (cancelled) return;
        const batch = pending.slice(i, i + batchSize);
        const loaded = await Promise.all(
          batch.map((c) => loadTopicChunk(c).catch(() => null))
        );
        if (cancelled) return;
        setChunks((prev) => {
          const next = { ...prev };
          for (let j = 0; j < batch.length; j++) {
            const payload = loaded[j];
            if (payload) next[batch[j]] = payload;
          }
          setLoadedChunkCount(Object.keys(next).length);
          return next;
        });
      }
    }
    loadAll();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setVisibleLimit(20);
  }, [query, category]);

  const results = useMemo(() => {
    const phraseNorm = normalizeUrdu(query.trim());
    const parsed = parseUrduQuery(query);
    const concepts = parsed.concepts;
    const needConcepts = concepts.length;

    const tightFullList: SearchResult[] = [];
    const looseFullList: SearchResult[] = [];
    const partialList: SearchResult[] = [];
    const minPartialConcepts = needConcepts >= 3 ? Math.max(2, needConcepts - 1) : 1;

    const pushCandidate = (item: SearchResult) => {
      if (!phraseNorm) {
        tightFullList.push(item);
        return;
      }
      if (item.matchedConcepts >= needConcepts) {
        if (needConcepts <= 1 || item.minSpread <= 190) {
          tightFullList.push(item);
        } else if (item.minSpread <= 340) {
          looseFullList.push(item);
        }
      } else if (
        item.matchedConcepts >= minPartialConcepts &&
        (item.matchedConcepts === 1 || item.minSpread <= 180)
      ) {
        partialList.push(item);
      }
    };

    for (const topicMeta of topics) {
      const tData = chunks[topicMeta.chunkId]?.[topicMeta.id];
      if (!tData) continue;

      // 1. Sawalnama
      if (category === 'all' || category === 'sawalnama') {
        for (const sq of tData.sawalnama) {
          const combined = `${sq.question} ${sq.answer}`;
          const ev = evaluateUrduMatch(combined, phraseNorm, concepts, parsed);
          if (ev.matchedConcepts > 0) {
            const ansStart = sq.question.length + 1;
            const snippet = buildSmartSnippet(
              sq.answer,
              Math.max(0, ev.bestCenter - ansStart)
            );
            pushCandidate({
              id: sq.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'sawalnama',
              pageJump: sq.page,
              title: sq.question,
              snippet,
              dedupText: sq.answer,
              reference: sq.reference,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 32,
            });
          }
        }
      }

      // 2. Masail
      if (category === 'all' || category === 'masail') {
        for (const m of tData.masail) {
          const ev = evaluateUrduMatch(
            `${m.title} ${m.text}`,
            phraseNorm,
            concepts,
            parsed
          );
          if (ev.matchedConcepts > 0) {
            const snippet = buildSmartSnippet(
              m.text,
              Math.max(0, ev.bestCenter - m.title.length - 1)
            );
            pushCandidate({
              id: m.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'masail',
              pageJump: m.page,
              title: m.title,
              snippet,
              dedupText: m.text,
              reference: m.reference,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 28,
            });
          }
        }
      }

      // 3. Aqaid
      if (category === 'all' || category === 'aqaid') {
        for (const c of tData.aqaid) {
          const ev = evaluateUrduMatch(
            `${c.title} ${c.text}`,
            phraseNorm,
            concepts,
            parsed
          );
          if (ev.matchedConcepts > 0) {
            const snippet = buildSmartSnippet(
              c.text,
              Math.max(0, ev.bestCenter - c.title.length - 1)
            );
            pushCandidate({
              id: c.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'aqaid',
              pageJump: c.page,
              title: c.title,
              snippet,
              dedupText: c.text,
              reference: c.reference,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 24,
            });
          }
        }
      }

      // 4. Ayat
      if (category === 'all' || category === 'ayat') {
        for (const a of tData.ayat) {
          const ev = evaluateUrduMatch(
            `${a.surahRef} ${a.arabic} ${a.translation} ${a.context}`,
            phraseNorm,
            concepts,
            parsed
          );
          if (ev.matchedConcepts > 0) {
            pushCandidate({
              id: a.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'ayat',
              pageJump: a.page,
              title: a.surahRef,
              snippet: buildSmartSnippet(a.translation, ev.bestCenter),
              dedupText: a.translation,
              reference: a.sourcePage,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 16,
            });
          }
        }
      }

      // 5. Ahadith
      if (category === 'all' || category === 'ahadith') {
        for (const h of tData.ahadith) {
          const ev = evaluateUrduMatch(
            `${h.title} ${h.arabic ?? ''} ${h.text}`,
            phraseNorm,
            concepts,
            parsed
          );
          if (ev.matchedConcepts > 0) {
            pushCandidate({
              id: h.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'ahadith',
              pageJump: h.page,
              title: h.title,
              snippet: buildSmartSnippet(h.text, ev.bestCenter),
              dedupText: h.text,
              reference: h.narratorAndSource,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 16,
            });
          }
        }
      }

      // 6. Waqiat
      if (category === 'all' || category === 'waqiat') {
        for (const w of tData.waqiat) {
          const ev = evaluateUrduMatch(
            `${w.title} ${w.narrative} ${w.lesson}`,
            phraseNorm,
            concepts,
            parsed
          );
          if (ev.matchedConcepts > 0) {
            pushCandidate({
              id: w.id,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'waqiat',
              pageJump: w.page,
              title: w.title,
              snippet: buildSmartSnippet(w.narrative, ev.bestCenter),
              dedupText: w.narrative,
              reference: w.reference,
              matchedConcepts: ev.matchedConcepts,
              minSpread: ev.minSpread,
              score: ev.score + 14,
            });
          }
        }
      }

      // 7. Verbatim full pages
      if (category === 'fulltext' || (category === 'all' && phraseNorm.length >= 2)) {
        for (const pg of tData.pages) {
          let bestEv = { matchedConcepts: 0, score: 0, bestCenter: 0, minSpread: 999999 };
          let bestPara = '';
          for (const para of pg.paragraphs) {
            const ev = evaluateUrduMatch(para, phraseNorm, concepts, parsed);
            if (
              ev.matchedConcepts > bestEv.matchedConcepts ||
              (ev.matchedConcepts === bestEv.matchedConcepts && ev.score > bestEv.score)
            ) {
              bestEv = ev;
              bestPara = para;
            }
          }
          if (bestEv.matchedConcepts > 0 && bestPara) {
            const snippet = buildSmartSnippet(bestPara, bestEv.bestCenter);
            pushCandidate({
              id: `ft-${topicMeta.id}-p${pg.page}`,
              topicId: topicMeta.id,
              topicTitle: topicMeta.title,
              tab: 'fulltext',
              pageJump: pg.page,
              title: `${topicMeta.title} — صفحہ ${pg.page}`,
              snippet,
              dedupText: snippet.replace(/^…|…$/g, ''),
              reference: `${topicMeta.title}، صفحہ ${pg.page}`,
              matchedConcepts: bestEv.matchedConcepts,
              minSpread: bestEv.minSpread,
              score: bestEv.score,
            });
          }
        }
      }
    }

    if (!phraseNorm) {
      return tightFullList.slice(0, 60);
    }

    // Choose focused pool: tight matches first; only fall back to loose/partial if empty
    let pool = tightFullList;
    if (pool.length === 0) {
      pool = looseFullList;
    }
    if (pool.length === 0) {
      pool = partialList.slice(0, 30);
    }

    // Sort by score descending, preferring structured tabs over raw fulltext on ties
    pool.sort(
      (a, b) =>
        b.score - a.score || TAB_PRIORITY[b.tab] - TAB_PRIORITY[a.tab]
    );

    // Deduplicate identical/overlapping passages across sawalnama/masail/fulltext
    const seen = new Set<string>();
    const deduped: SearchResult[] = [];
    for (const item of pool) {
      const k1 = makeSearchDedupKey(item.dedupText);
      const k2 = makeSearchDedupKey(item.snippet);
      if ((k1 && seen.has(k1)) || (k2 && seen.has(k2))) continue;
      if (k1) seen.add(k1);
      if (k2) seen.add(k2);
      deduped.push(item);
      if (category === 'all' && deduped.length >= 45) break;
      if (category !== 'all' && deduped.length >= 100) break;
    }

    return deduped;
  }, [topics, chunks, query, category]);

  const filterButtons: { key: FilterCategory; label: string }[] = [
    { key: 'all', label: 'تمام نتائج' },
    { key: 'sawalnama', label: 'سوالنامہ' },
    { key: 'masail', label: 'مسائل' },
    { key: 'aqaid', label: 'عقائد' },
    { key: 'ayat', label: 'آیات' },
    { key: 'ahadith', label: 'احادیث' },
    { key: 'waqiat', label: 'واقعات' },
    { key: 'fulltext', label: 'کتاب کا متن' },
  ];

  const hasQuery = query.trim().length > 0;

  return (
    <div className="px-4 py-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors hover:text-[#E5C158] whitespace-nowrap"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>
        <div className="flex items-center gap-3 text-xs font-bold text-[#E5C158] tabular-nums">
          {loadedChunkCount < ALL_CHUNKS.length && (
            <span className="text-blue-200/80">
              لوڈنگ: {Math.round((loadedChunkCount / ALL_CHUNKS.length) * 100)}%
            </span>
          )}
          <span>نتائج: {results.length.toLocaleString('en-US')}</span>
        </div>
      </div>

      {/* Calm & Simple Search Header */}
      <div className="mt-4 rounded-2xl border border-[#E5C158]/30 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg">
        <h1 className="text-lg sm:text-xl font-bold text-[#E5C158] leading-[2.0]">
          کیا فرماتے ہیں علمائے کرام؟
        </h1>
        <p className="mt-0.5 text-xs font-bold text-blue-100/85 leading-[2.0]">
          اپنا شرعی سوال یا مسئلہ لکھیں اور {TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} سوالات و مکمل کتاب سے سیدھا جواب دیکھیں۔
        </p>

        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="شرعی مسئلہ یا سوال لکھیں..."
            className="w-full rounded-xl border border-[#E5C158]/40 bg-[#061124] py-2.5 pr-10 pl-4 text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setCategory(btn.key)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                category === btn.key
                  ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                  : 'border-blue-200/15 bg-[#061124] text-white/90 hover:bg-[#102852]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center">
          <p className="text-base font-bold text-white">
            {loadedChunkCount < ALL_CHUNKS.length
              ? 'مکمل کتاب لوڈ ہو رہی ہے، براہِ کرم لحظہ بھر انتظار فرمائیں...'
              : 'اس تلاش کے مطابق کوئی واضح مسئلہ یا سوال نہیں ملا۔'}
          </p>
          <p className="mt-2 text-xs font-bold text-blue-200/80">
            سادہ الفاظ لکھ کر تلاش کریں، مثلاً: میت کو غسل دینے کے بعد نہانا، نماز قصر، زکوٰۃ کا نصاب، نکاح۔
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 space-y-3">
            {results.slice(0, visibleLimit).map((item, idx) => {
              const isBestMatch = hasQuery && idx === 0;
              return (
                <button
                  key={`${item.topicId}-${item.tab}-${item.id}`}
                  type="button"
                  onClick={() =>
                    onSelectResult(item.topicId, item.tab, item.pageJump)
                  }
                  className={`group block w-full rounded-2xl border p-4 text-right cursor-pointer transition-colors ${
                    isBestMatch
                      ? 'border-[#E5C158]/60 bg-[#0F264D] hover:bg-[#143266]'
                      : 'border-blue-200/15 bg-[#0B1D3D] hover:border-[#E5C158]/50 hover:bg-[#102852]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#E5C158]">
                    <div>
                      {isBestMatch && (
                        <span className="ml-2 text-white">موزوں ترین جواب ·</span>
                      )}
                      <span>{item.topicTitle}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-blue-200/80">
                        {TOPIC_TAB_LABELS[item.tab]}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E5C158]">
                      تفصیل
                      <ChevronLeft
                        className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm sm:text-base font-bold text-[#E5C158] leading-[2.1]">
                    {item.tab === 'sawalnama' ? `سوال: ${item.title}` : item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-bold text-white leading-[2.3]">
                    {item.tab === 'sawalnama' ? `جواب: ${item.snippet}` : item.snippet}
                  </p>
                  <p className="mt-2 text-[11px] font-bold text-blue-200/70">
                    {item.reference}
                  </p>
                </button>
              );
            })}
          </div>

          {results.length > visibleLimit && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + 20)}
                className="cursor-pointer rounded-xl border border-[#E5C158] bg-[#102852] px-6 py-2 text-xs sm:text-sm font-bold text-[#E5C158] hover:bg-[#17366D]"
              >
                مزید متعلقہ نتائج ({(results.length - visibleLimit).toLocaleString('en-US')})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
