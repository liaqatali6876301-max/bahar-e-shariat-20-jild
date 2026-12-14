import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Eye,
  EyeOff,
  Search,
} from 'lucide-react';
import { SawalnamaEntry } from '../data/types';
import { TOTAL_SAWALNAMA_COUNT } from '../data/sawalnamaStats';
import {
  TopicFullData,
  TopicMeta,
} from '../data/topicsManifest';
import { getCachedTopicChunk, loadTopicChunk } from '../data/topicLoader';
import { evaluateUrduMatch, normalizeUrdu, parseUrduQuery } from '../data/urduSearch';
import { annotateDifficultWords } from '../data/glossaryAnnotator';
import { BookmarkItem } from './TopicDetailView';

interface SawalnamaViewProps {
  topics: TopicMeta[];
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onOpenTopicPage: (topicId: string, page: number) => void;
  onBackHome: () => void;
}

interface IndexedSawal {
  item: SawalnamaEntry;
  topicId: string;
  topicTitle: string;
}

const QUESTIONS_PER_PAGE = 25;
const ALL_CHUNKS = Array.from({ length: 20 }, (_, i) => i + 1);

export const SawalnamaView: React.FC<SawalnamaViewProps> = ({
  topics,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicPage,
  onBackHome,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [subTopicFilter, setSubTopicFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [hideAnswers, setHideAnswers] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pageIdx, setPageIdx] = useState<number>(0);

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

  // If user selects a specific topic, prioritize loading its chunk first
  useEffect(() => {
    if (selectedTopicId !== 'all') {
      const tMeta = topics.find((t) => t.id === selectedTopicId);
      if (tMeta && !chunks[tMeta.chunkId]) {
        loadTopicChunk(tMeta.chunkId)
          .then((byTopic) => {
            setChunks((prev) => {
              const next = { ...prev, [tMeta.chunkId]: byTopic };
              setLoadedChunkCount(Object.keys(next).length);
              return next;
            });
          })
          .catch(() => {});
      }
    }
  }, [selectedTopicId, topics, chunks]);

  // Background stream all chunks in batches of 5
  useEffect(() => {
    let cancelled = false;
    async function loadAll() {
      const pending = ALL_CHUNKS.filter((c) => !chunks[c]);
      const batchSize = 5;
      for (let i = 0; i < pending.length; i += batchSize) {
        if (cancelled) return;
        const batch = pending.slice(i, i + batchSize);
        const res = await Promise.all(
          batch.map((c) => loadTopicChunk(c).catch(() => null))
        );
        if (cancelled) return;
        setChunks((prev) => {
          const next = { ...prev };
          for (let j = 0; j < batch.length; j++) {
            const data = res[j];
            if (data) next[batch[j]] = data;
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
    setPageIdx(0);
  }, [selectedTopicId, subTopicFilter, query]);

  const selectableTopics = useMemo(() => {
    return topics.filter((t) => t.counts.sawalnama > 0);
  }, [topics]);

  const activeItems = useMemo(() => {
    const phraseNorm = normalizeUrdu(query.trim());
    const parsed = parseUrduQuery(query);
    const concepts = parsed.concepts;

    const targetTopics =
      selectedTopicId !== 'all'
        ? topics.filter((t) => t.id === selectedTopicId)
        : topics;

    if (!phraseNorm) {
      const list: IndexedSawal[] = [];
      for (const tMeta of targetTopics) {
        const tData = chunks[tMeta.chunkId]?.[tMeta.id];
        if (!tData) continue;
        for (const item of tData.sawalnama) {
          if (subTopicFilter !== 'all' && item.topic !== subTopicFilter) continue;
          list.push({
            item,
            topicId: tMeta.id,
            topicTitle: tMeta.title,
          });
        }
      }
      return list;
    }

    const scored: { entry: IndexedSawal; mc: number; sc: number }[] = [];
    for (const tMeta of targetTopics) {
      const tData = chunks[tMeta.chunkId]?.[tMeta.id];
      if (!tData) continue;
      for (const item of tData.sawalnama) {
        if (subTopicFilter !== 'all' && item.topic !== subTopicFilter) continue;
        const ev = evaluateUrduMatch(
          `${item.question} ${item.answer} ${tMeta.title}`,
          phraseNorm,
          concepts,
          parsed
        );
        if (ev.matchedConcepts > 0) {
          scored.push({
            entry: {
              item,
              topicId: tMeta.id,
              topicTitle: tMeta.title,
            },
            mc: ev.matchedConcepts,
            sc: ev.score,
          });
        }
      }
    }
    scored.sort((a, b) => b.mc - a.mc || b.sc - a.sc);
    return scored.map((x) => x.entry);
  }, [chunks, selectedTopicId, subTopicFilter, query, topics]);

  const totalPages = Math.max(1, Math.ceil(activeItems.length / QUESTIONS_PER_PAGE));
  const safePage = Math.min(pageIdx, totalPages - 1);
  const visibleSlice = activeItems.slice(
    safePage * QUESTIONS_PER_PAGE,
    (safePage + 1) * QUESTIONS_PER_PAGE
  );

  const handleCopy = (item: SawalnamaEntry) => {
    const text = `سوال: ${annotateDifficultWords(item.question)}\nجواب: ${annotateDifficultWords(item.answer)}\n(${item.reference})`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const subTopicButtons = [
    { key: 'all', label: 'تمام سوالات' },
    { key: 'شرعی مسئلہ', label: 'شرعی مسائل' },
    { key: 'ذیلی مسئلہ', label: 'ذیلی مسائل' },
    { key: 'عقیدہ و اصول', label: 'عقائد و اصول' },
    { key: 'اصول و قواعد', label: 'اصول و قواعد' },
  ];

  return (
    <div className="px-4 py-5">
      {/* Top Return & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors hover:text-[#E5C158] whitespace-nowrap"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#E5C158] tabular-nums">
          {loadedChunkCount < ALL_CHUNKS.length && (
            <span className="text-blue-200/80">
              لوڈنگ: {Math.round((loadedChunkCount / ALL_CHUNKS.length) * 100)}%
            </span>
          )}
          <span>
            {TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} سوالات
          </span>
        </div>
      </div>

      {/* Royal Header Card */}
      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 sm:p-5 shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white leading-[2.0]">
              سوالنامہ — {TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} شرعی سوالات و جوابات
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              setHideAnswers((h) => !h);
              setRevealedIds(new Set());
            }}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              hideAnswers
                ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                : 'border-blue-200/25 bg-[#061124] text-white hover:border-[#E5C158]'
            }`}
          >
            {hideAnswers ? (
              <>
                <Eye className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
                <span>جوابات ظاہر کریں</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
                <span>جواب چھپائیں</span>
              </>
            )}
          </button>
        </div>

        {/* Search & Individual Topic Selector */}
        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="سوالنامہ میں کوئی لفظ یا سوال تلاش کریں..."
              className="w-full rounded-xl border border-blue-200/20 bg-[#061124] py-2.5 pr-10 pl-4 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
            />
          </div>

          <div>
            <select
              aria-label="موضوع منتخب کریں"
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full cursor-pointer rounded-xl border border-blue-200/20 bg-[#061124] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white focus:border-[#E5C158] focus:outline-none"
            >
              <option value="all">
                تمام موضوعات ({TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} سوالات)
              </option>
              {selectableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.order}. {t.title} ({t.counts.sawalnama.toLocaleString('en-US')})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {subTopicButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setSubTopicFilter(btn.key)}
              className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                subTopicFilter === btn.key
                  ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                  : 'border-blue-200/15 bg-[#061124] text-white hover:bg-[#102852]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </header>

      {/* Top Pagination Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200/15 bg-[#0B1D3D] px-5 py-3.5 text-xs sm:text-sm font-bold">
        <span className="text-[#E5C158] tabular-nums">
          نتائج: {activeItems.length.toLocaleString('en-US')} سوالات · صفحہ {safePage + 1} از {totalPages.toLocaleString('en-US')}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 0}
            onClick={() => {
              setPageIdx((p) => Math.max(0, p - 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3.5 py-1.5 text-white hover:border-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            پچھلے ۲۵ سوالات
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => {
              setPageIdx((p) => Math.min(totalPages - 1, p + 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3.5 py-1.5 text-white hover:border-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            اگلے ۲۵ سوالات
          </button>
        </div>
      </div>

      {/* Questions & Answers List */}
      <div className="mt-6 space-y-6">
        {visibleSlice.length === 0 ? (
          <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-10 text-center text-base font-bold text-blue-100">
            {loadedChunkCount === 0
              ? 'سوالنامہ لوڈ ہو رہا ہے...'
              : 'اس تلاش کے مطابق کوئی سوال نہیں ملا۔'}
          </div>
        ) : (
          visibleSlice.map(({ item, topicId, topicTitle }, idx) => {
            const globalNum = safePage * QUESTIONS_PER_PAGE + idx + 1;
            const isRevealed = !hideAnswers || revealedIds.has(item.id);
            const isBookmarked = bookmarkedIds.has(item.id);

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-blue-200/15 bg-[#0B1D3D] p-4 sm:p-5 transition-colors hover:border-[#E5C158]/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/15 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#E5C158]">
                    <span className="tabular-nums">سوال {globalNum.toLocaleString('en-US')}</span>
                    <span aria-hidden="true" className="text-blue-200/40">·</span>
                    <span>{topicTitle}</span>
                    <span aria-hidden="true" className="text-blue-200/40">·</span>
                    <span className="tabular-nums text-blue-200/85">صفحہ {item.page}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenTopicPage(topicId, item.page)}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-blue-200/20 bg-[#061124] px-3 py-1 text-xs font-bold text-white hover:border-[#E5C158] whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
                      <span>موضوع و متن دیکھیں</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-blue-200/20 bg-[#061124] px-3 py-1 text-xs font-bold text-white hover:bg-[#102852] whitespace-nowrap"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
                          <span>نقل ہوگیا</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-blue-200" aria-hidden="true" />
                          <span>نقل کریں</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmark({
                          id: item.id,
                          topicId,
                          topicTitle,
                          tab: 'sawalnama',
                          title: item.question,
                          excerpt: item.answer,
                          reference: item.reference,
                        })
                      }
                      className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
                        isBookmarked
                          ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                          : 'border-blue-200/20 bg-[#061124] text-white hover:bg-[#102852]'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isBookmarked ? 'محفوظ شدہ' : 'محفوظ کریں'}</span>
                    </button>
                  </div>
                </div>

                {/* Question */}
                <h2 className="mt-4 text-lg sm:text-xl font-bold text-white leading-[2.35]">
                  <span className="text-[#E5C158] ml-2">سوال:</span>
                  {annotateDifficultWords(item.question)}
                </h2>

                {/* Answer */}
                {isRevealed ? (
                  <div className="mt-4 rounded-xl border border-[#E5C158]/25 bg-[#102852]/75 px-5 py-4">
                    <p className="text-base sm:text-lg font-bold text-white leading-[2.4]">
                      <span className="text-[#E5C158] ml-2">جواب:</span>
                      {annotateDifficultWords(item.answer)}
                    </p>
                    <p className="mt-2 text-xs font-bold text-blue-200/80">
                      حوالہ: {item.reference}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-[#E5C158] bg-[#102852] px-4 py-2 text-xs sm:text-sm font-bold text-[#E5C158] hover:bg-[#17366D]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>جواب دیکھیں</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Bottom Pagination Bar */}
      {totalPages > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200/15 bg-[#0B1D3D] px-5 py-3.5 text-xs sm:text-sm font-bold">
          <span className="text-blue-100/85 tabular-nums">
            صفحہ {safePage + 1} از {totalPages.toLocaleString('en-US')}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 0}
              onClick={() => {
                setPageIdx((p) => Math.max(0, p - 1));
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
              className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3.5 py-1.5 text-white hover:border-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              پچھلے ۲۵ سوالات
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => {
                setPageIdx((p) => Math.min(totalPages - 1, p + 1));
                window.scrollTo({ top: 180, behavior: 'smooth' });
              }}
              className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3.5 py-1.5 text-white hover:border-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              اگلے ۲۵ سوالات
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
