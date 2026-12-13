import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Lightbulb,
  Search,
} from 'lucide-react';
import {
  TopicFullData,
  TopicMeta,
  TopicTabKey,
} from '../data/topicsManifest';
import { getCachedTopicChunk, loadTopicChunk } from '../data/topicLoader';
import {
  FIQH_AQAID_GLOSSARY,
  explainAqeedahOrMasalah,
} from '../data/tashreehEngine';
import { evaluateUrduMatch, normalizeUrdu, parseUrduQuery } from '../data/urduSearch';
import { BookmarkItem } from './TopicDetailView';

interface TashreehBoxProps {
  title: string;
  text: string;
  kind: 'aqeedah' | 'masalah';
}

export const TashreehBox: React.FC<TashreehBoxProps> = ({
  title,
  text,
  kind,
}) => {
  const result = useMemo(
    () => explainAqeedahOrMasalah(title, text, kind),
    [title, text, kind]
  );

  return (
    <div className="mt-3 rounded-xl border border-[#E5C158]/30 bg-[#061124]/90 p-3.5 space-y-2">
      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#E5C158]">
        <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>آسان تشریح (عام فہم اردو)</span>
      </div>
      <p className="text-xs sm:text-sm font-bold text-blue-50 leading-[2.3]">
        {result.plainSummary}
      </p>
      <p className="text-xs font-bold text-[#E5C158]/95 leading-[2.2]">
        {result.rulingGuidance}
      </p>
      {result.difficultWords.length > 0 && (
        <div className="border-t border-blue-200/10 pt-2 space-y-1">
          <div className="text-[11px] font-bold text-blue-200/85">
            مشکل الفاظ کے آسان معنی:
          </div>
          {result.difficultWords.map((dw) => (
            <p
              key={dw.term}
              className="text-xs font-bold text-blue-100/90 leading-[2.15]"
            >
              <span className="text-[#E5C158]">{dw.term}:</span> {dw.meaning}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

interface TashreehViewProps {
  topics: TopicMeta[];
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onOpenTopicTab: (topicId: string, tab: TopicTabKey) => void;
  onBackHome: () => void;
}

interface IndexedEntry {
  id: string;
  kind: 'aqeedah' | 'masalah';
  topicId: string;
  topicTitle: string;
  title: string;
  text: string;
  reference: string;
}

const ITEMS_PER_PAGE = 20;
const ALL_CHUNKS = Array.from({ length: 20 }, (_, i) => i + 1);

export const TashreehView: React.FC<TashreehViewProps> = ({
  topics,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicTab,
  onBackHome,
}) => {
  const [mode, setMode] = useState<'entries' | 'glossary'>('entries');
  const [kindFilter, setKindFilter] = useState<'all' | 'aqeedah' | 'masalah'>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
            const payload = res[j];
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
    setPageIdx(0);
  }, [mode, kindFilter, selectedTopicId, query]);

  const activeEntries = useMemo(() => {
    if (mode !== 'entries') return [];
    const phraseNorm = normalizeUrdu(query.trim());
    const parsed = parseUrduQuery(query);
    const concepts = parsed.concepts;

    const targetTopics =
      selectedTopicId !== 'all'
        ? topics.filter((t) => t.id === selectedTopicId)
        : topics;

    if (!phraseNorm) {
      const list: IndexedEntry[] = [];
      for (const tMeta of targetTopics) {
        const tData = chunks[tMeta.chunkId]?.[tMeta.id];
        if (!tData) continue;
        if (kindFilter === 'all' || kindFilter === 'aqeedah') {
          for (const c of tData.aqaid) {
            list.push({
              id: c.id,
              kind: 'aqeedah',
              topicId: tMeta.id,
              topicTitle: tMeta.title,
              title: c.title,
              text: c.text,
              reference: c.reference,
            });
          }
        }
        if (kindFilter === 'all' || kindFilter === 'masalah') {
          for (const m of tData.masail) {
            list.push({
              id: m.id,
              kind: 'masalah',
              topicId: tMeta.id,
              topicTitle: tMeta.title,
              title: m.title,
              text: m.text,
              reference: m.reference,
            });
          }
        }
      }
      return list;
    }

    const scored: { entry: IndexedEntry; mc: number; sc: number }[] = [];
    for (const tMeta of targetTopics) {
      const tData = chunks[tMeta.chunkId]?.[tMeta.id];
      if (!tData) continue;
      const pool: { item: { id: string; title: string; text: string; reference: string }; kind: 'aqeedah' | 'masalah' }[] = [];
      if (kindFilter === 'all' || kindFilter === 'aqeedah') {
        for (const c of tData.aqaid) pool.push({ item: c, kind: 'aqeedah' });
      }
      if (kindFilter === 'all' || kindFilter === 'masalah') {
        for (const m of tData.masail) pool.push({ item: m, kind: 'masalah' });
      }
      for (const { item, kind } of pool) {
        const ev = evaluateUrduMatch(
          `${item.title} ${item.text} ${tMeta.title}`,
          phraseNorm,
          concepts,
          parsed
        );
        if (ev.matchedConcepts > 0) {
          scored.push({
            entry: {
              id: item.id,
              kind,
              topicId: tMeta.id,
              topicTitle: tMeta.title,
              title: item.title,
              text: item.text,
              reference: item.reference,
            },
            mc: ev.matchedConcepts,
            sc: ev.score,
          });
        }
      }
    }
    scored.sort((a, b) => b.mc - a.mc || b.sc - a.sc);
    return scored.map((x) => x.entry);
  }, [mode, chunks, kindFilter, selectedTopicId, query, topics]);

  const filteredGlossary = useMemo(() => {
    if (mode !== 'glossary') return [];
    const q = normalizeUrdu(query.trim());
    if (!q) return FIQH_AQAID_GLOSSARY;
    return FIQH_AQAID_GLOSSARY.filter((g) =>
      normalizeUrdu(`${g.term} ${g.meaning}`).includes(q)
    );
  }, [mode, query]);

  const totalPages = Math.max(1, Math.ceil(activeEntries.length / ITEMS_PER_PAGE));
  const safePage = Math.min(pageIdx, totalPages - 1);
  const visibleEntries = activeEntries.slice(
    safePage * ITEMS_PER_PAGE,
    (safePage + 1) * ITEMS_PER_PAGE
  );

  const handleCopyEntry = (entry: IndexedEntry) => {
    const t = explainAqeedahOrMasalah(entry.title, entry.text, entry.kind);
    const wordsLine =
      t.difficultWords.length > 0
        ? `\nمشکل الفاظ: ${t.difficultWords.map((w) => `${w.term}: ${w.meaning}`).join(' | ')}`
        : '';
    const full = `${entry.title}\n${entry.text}\n\n${t.plainSummary}\n${t.rulingGuidance}${wordsLine}\n(${entry.reference})`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(full).catch(() => {});
    }
    setCopiedId(entry.id);
    setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 1800);
  };

  return (
    <div className="px-4 py-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#E5C158]"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>

        <div className="text-xs font-bold text-[#E5C158] tabular-nums">
          {loadedChunkCount < ALL_CHUNKS.length
            ? `لوڈنگ: ${Math.round((loadedChunkCount / ALL_CHUNKS.length) * 100)}%`
            : '۵۷۵ عقائد · ۱۰,۳۹۱ مسائل'}
        </div>
      </div>

      {/* Header Card */}
      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span>عام فہم اردو وضاحت</span>
        </div>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-[2.0]">
          تشریحِ عقائد و مسائل
        </h1>
        <p className="mt-1 text-xs font-bold text-blue-100/90 leading-[2.2]">
          بہارِ شریعت کے مشکل فقہی اور اعتقادی الفاظ کا آسان اردو مطلب، سیدھا حکم اور ہر عقیدے و مسئلے کی عام فہم تشریح۔
        </p>

        {/* Main Switch Tabs */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode('entries')}
            className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
              mode === 'entries'
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-blue-200/15 bg-[#061124] text-white hover:bg-[#102852]'
            }`}
          >
            عقائد و مسائل کی تشریح
          </button>
          <button
            type="button"
            onClick={() => setMode('glossary')}
            className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
              mode === 'glossary'
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-blue-200/15 bg-[#061124] text-white hover:bg-[#102852]'
            }`}
          >
            مشکل الفاظ کی لغت ({FIQH_AQAID_GLOSSARY.length})
          </button>
        </div>

        {/* Search & Filters */}
        <div className="mt-3 space-y-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === 'entries'
                  ? 'کوئی بھی عقیدہ، مسئلہ یا مشکل لفظ تلاش کریں...'
                  : 'مشکل شرعی یا فقہی لفظ تلاش کریں (مثلاً: تنزیہہ، کفو، عول، استحاضہ)...'
              }
              className="w-full rounded-xl border border-blue-200/20 bg-[#061124] py-2.5 pr-10 pl-3 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
            />
          </div>

          {mode === 'entries' && (
            <>
              <select
                aria-label="موضوع منتخب کریں"
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-blue-200/20 bg-[#061124] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white focus:border-[#E5C158] focus:outline-none"
              >
                <option value="all">تمام ۱۲۵ موضوعات</option>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.order}. {t.title} ({t.counts.aqaid + t.counts.masail})
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: 'all', label: 'تمام (عقائد و مسائل)' },
                  { key: 'aqeedah', label: 'صرف عقائد' },
                  { key: 'masalah', label: 'صرف شرعی مسائل' },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setKindFilter(btn.key as 'all' | 'aqeedah' | 'masalah')}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      kindFilter === btn.key
                        ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                        : 'border-blue-200/15 bg-[#061124] text-white hover:bg-[#102852]'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      {/* Content Mode 1: Aqaid & Masail + Tashreeh */}
      {mode === 'entries' && (
        <>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200/15 bg-[#0B1D3D] px-4 py-2.5 text-xs font-bold">
            <span className="text-[#E5C158] tabular-nums">
              {activeEntries.length.toLocaleString('en-US')} اندراجات · صفحہ {safePage + 1} از {totalPages}
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 0}
                  onClick={() => {
                    setPageIdx((p) => Math.max(0, p - 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1 text-white disabled:opacity-40"
                >
                  پچھلا
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => {
                    setPageIdx((p) => Math.min(totalPages - 1, p + 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1 text-white disabled:opacity-40"
                >
                  اگلا
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-4">
            {visibleEntries.length === 0 ? (
              <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-sm font-bold text-blue-100">
                {loadedChunkCount === 0
                  ? 'عقائد و مسائل لوڈ ہو رہے ہیں...'
                  : 'اس تلاش کے مطابق کوئی عقیدہ یا مسئلہ نہیں ملا۔'}
              </div>
            ) : (
              visibleEntries.map((entry) => {
                const isBookmarked = bookmarkedIds.has(entry.id);
                const tabKey: TopicTabKey = entry.kind === 'aqeedah' ? 'aqaid' : 'masail';
                return (
                  <article
                    key={`${entry.topicId}-${entry.id}`}
                    className="rounded-2xl border border-blue-200/15 bg-[#0B1D3D] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/10 pb-2 text-[11px] font-bold text-[#E5C158]">
                      <span>
                        {entry.kind === 'aqeedah' ? 'عقیدہ' : 'شرعی مسئلہ'} · {entry.topicTitle}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenTopicTab(entry.topicId, tabKey)}
                          className="cursor-pointer inline-flex items-center gap-1 rounded-md border border-blue-200/20 bg-[#061124] px-2 py-1 text-[11px] font-bold text-white hover:border-[#E5C158]"
                        >
                          <BookOpen className="h-3 w-3 text-[#E5C158]" aria-hidden="true" />
                          <span>موضوع</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyEntry(entry)}
                          className="cursor-pointer inline-flex items-center gap-1 rounded-md border border-blue-200/20 bg-[#061124] px-2 py-1 text-[11px] font-bold text-white hover:bg-[#102852]"
                        >
                          {copiedId === entry.id ? (
                            <Check className="h-3 w-3 text-[#E5C158]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3 w-3 text-blue-200" aria-hidden="true" />
                          )}
                          <span>{copiedId === entry.id ? 'نقل' : 'نقل'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onToggleBookmark({
                              id: entry.id,
                              topicId: entry.topicId,
                              topicTitle: entry.topicTitle,
                              tab: tabKey,
                              title: entry.title,
                              excerpt: entry.text,
                              reference: entry.reference,
                            })
                          }
                          className={`cursor-pointer inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold ${
                            isBookmarked
                              ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                              : 'border-blue-200/20 bg-[#061124] text-white'
                          }`}
                        >
                          <Bookmark className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <h2 className="text-sm sm:text-base font-bold text-[#E5C158] leading-[2.1]">
                      {entry.title}
                    </h2>
                    <p className="text-sm font-bold text-white leading-[2.35]">
                      {entry.text}
                    </p>

                    <TashreehBox
                      title={entry.title}
                      text={entry.text}
                      kind={entry.kind}
                    />
                  </article>
                );
              })
            )}
          </div>
        </>
      )}

      {/* Content Mode 2: Glossary of Classical Islamic Terms */}
      {mode === 'glossary' && (
        <div className="mt-4 divide-y divide-blue-200/15 overflow-hidden rounded-2xl border border-blue-200/20 bg-[#081733]">
          {filteredGlossary.length === 0 ? (
            <div className="p-8 text-center text-sm font-bold text-white">
              اس لفظ سے متعلق کوئی اندراج لغت میں نہیں ملا۔
            </div>
          ) : (
            filteredGlossary.map((item) => (
              <div key={item.term} className="p-4 space-y-1">
                <h2 className="text-base font-bold text-[#E5C158]">
                  {item.term}
                </h2>
                <p className="text-sm font-bold text-white leading-[2.3]">
                  {item.meaning}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
