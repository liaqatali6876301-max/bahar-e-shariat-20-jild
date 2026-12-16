import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Search,
} from 'lucide-react';
import {
  ALL_TOPICS,
  TOPIC_TAB_LABELS,
  TopicFullData,
  TopicMeta,
  TopicTabKey,
} from '../data/topicsManifest';
import { getCachedTopicData, loadTopicData } from '../data/topicLoader';
import { normalizeUrdu } from '../data/urduSearch';
import { SpeechManuscript } from './TaqareerView';
import { TOPIC_SPEECH_COUNTS } from '../data/speechSeriesManifest';
import { annotateDifficultWords } from '../data/glossaryAnnotator';

export interface BookmarkItem {
  id: string;
  topicId: string;
  topicTitle: string;
  tab: TopicTabKey;
  title: string;
  excerpt: string;
  reference: string;
}

interface TopicDetailViewProps {
  topic: TopicMeta;
  initialTab?: TopicTabKey;
  initialPage?: number;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onBackHome: () => void;
  onSelectTopic: (topicId: string, tab?: TopicTabKey) => void;
}

const ITEMS_PER_PAGE = 25;
const PAGES_PER_BATCH = 6;

const TAB_ORDER: TopicTabKey[] = [
  'speech',
  'ayat',
  'ahadith',
  'aqaid',
  'masail',
  'waqiat',
  'sawalnama',
  'fulltext',
];

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  initialTab = 'overview',
  initialPage,
  bookmarkedIds,
  onToggleBookmark,
  onBackHome,
  onSelectTopic,
}) => {
  const [activeTab, setActiveTab] = useState<TopicTabKey>(initialTab);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [data, setData] = useState<TopicFullData | null>(
    () => getCachedTopicData(topic) ?? null
  );
  const [loading, setLoading] = useState<boolean>(() => !getCachedTopicData(topic));
  const [loadError, setLoadError] = useState<boolean>(false);
  const [localFilter, setLocalFilter] = useState<string>('');
  const [itemPage, setItemPage] = useState<number>(0);

  const initialBatch = useMemo(() => {
    if (!initialPage) return 0;
    const clamped = Math.max(
      topic.startPage,
      Math.min(topic.endPage, initialPage)
    );
    return Math.floor((clamped - topic.startPage) / PAGES_PER_BATCH);
  }, [initialPage, topic.startPage, topic.endPage]);

  const [pageBatch, setPageBatch] = useState<number>(initialBatch);
  const [jumpInput, setJumpInput] = useState<string>(
    String(initialPage ?? topic.startPage)
  );

  useEffect(() => {
    let active = true;
    const cached = getCachedTopicData(topic);
    if (cached) {
      setData(cached);
      setLoading(false);
      setLoadError(false);
      return;
    }
    setLoading(true);
    setLoadError(false);
    loadTopicData(topic)
      .then((loaded) => {
        if (!active) return;
        setData(loaded);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [topic]);

  useEffect(() => {
    setItemPage(0);
    setLocalFilter('');
  }, [activeTab, topic.id]);

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const countForTab = (tab: TopicTabKey): number => {
    switch (tab) {
      case 'ayat':
        return topic.counts.ayat;
      case 'ahadith':
        return topic.counts.ahadith;
      case 'aqaid':
        return topic.counts.aqaid;
      case 'masail':
        return topic.counts.masail;
      case 'waqiat':
        return topic.counts.waqiat;
      case 'sawalnama':
        return topic.counts.sawalnama;
      case 'fulltext':
        return topic.counts.pages;
      case 'speech':
        return TOPIC_SPEECH_COUNTS[topic.id] ?? 1;
      case 'overview':
        return (
          topic.counts.ayat +
          topic.counts.ahadith +
          topic.counts.aqaid +
          topic.counts.masail +
          topic.counts.waqiat
        );
    }
  };

  const normFilter = normalizeUrdu(localFilter.trim());

  const filteredAyat = useMemo(() => {
    const list = data?.ayat ?? [];
    if (!normFilter) return list;
    return list.filter((a) =>
      normalizeUrdu(`${a.surahRef} ${a.arabic} ${a.translation} ${a.context}`).includes(
        normFilter
      )
    );
  }, [data, normFilter]);

  const filteredAhadith = useMemo(() => {
    const list = data?.ahadith ?? [];
    if (!normFilter) return list;
    return list.filter((h) =>
      normalizeUrdu(`${h.title} ${h.arabic ?? ''} ${h.text} ${h.narratorAndSource}`).includes(
        normFilter
      )
    );
  }, [data, normFilter]);

  const filteredAqaid = useMemo(() => {
    const list = data?.aqaid ?? [];
    if (!normFilter) return list;
    return list.filter((c) =>
      normalizeUrdu(`${c.title} ${c.text} ${c.reference}`).includes(normFilter)
    );
  }, [data, normFilter]);

  const filteredMasail = useMemo(() => {
    const list = data?.masail ?? [];
    if (!normFilter) return list;
    return list.filter((m) =>
      normalizeUrdu(`${m.title} ${m.text} ${m.reference}`).includes(normFilter)
    );
  }, [data, normFilter]);

  const filteredWaqiat = useMemo(() => {
    const list = data?.waqiat ?? [];
    if (!normFilter) return list;
    return list.filter((w) =>
      normalizeUrdu(`${w.title} ${w.narrative} ${w.lesson}`).includes(normFilter)
    );
  }, [data, normFilter]);

  const filteredSawalnama = useMemo(() => {
    const list = data?.sawalnama ?? [];
    if (!normFilter) return list;
    return list.filter((s) =>
      normalizeUrdu(`${s.question} ${s.answer}`).includes(normFilter)
    );
  }, [data, normFilter]);

  const filteredPages = useMemo(() => {
    const list = data?.pages ?? [];
    if (!normFilter) return list;
    return list.filter((pg) =>
      normalizeUrdu(pg.paragraphs.join(' ')).includes(normFilter)
    );
  }, [data, normFilter]);

  const totalPageBatches = Math.max(
    1,
    Math.ceil(filteredPages.length / PAGES_PER_BATCH)
  );
  const safeBatch = Math.min(pageBatch, totalPageBatches - 1);
  const visiblePages = filteredPages.slice(
    safeBatch * PAGES_PER_BATCH,
    (safeBatch + 1) * PAGES_PER_BATCH
  );

  const handleJumpToPage = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (Number.isNaN(num)) return;
    const idx = filteredPages.findIndex((p) => p.page >= num);
    if (idx >= 0) {
      setPageBatch(Math.floor(idx / PAGES_PER_BATCH));
    }
  };

  const renderPaginatedControls = (totalCount: number) => {
    const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
    if (totalPages <= 1) return null;
    const safePage = Math.min(itemPage, totalPages - 1);
    return (
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blue-200/15 pt-5">
        <button
          type="button"
          disabled={safePage === 0}
          onClick={() => {
            setItemPage((p) => Math.max(0, p - 1));
            window.scrollTo({ top: 240, behavior: 'smooth' });
          }}
          className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-blue-200/20 bg-[#0B1D3D] px-4 py-2 text-sm font-bold text-white disabled:opacity-40 hover:bg-[#102852]"
        >
          <ChevronRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>پچھلے اندراجات</span>
        </button>

        <span className="text-sm font-bold text-[#E5C158] tabular-nums">
          صفحہ {(safePage + 1).toLocaleString('en-US')} از{' '}
          {totalPages.toLocaleString('en-US')}
        </span>

        <button
          type="button"
          disabled={safePage >= totalPages - 1}
          onClick={() => {
            setItemPage((p) => Math.min(totalPages - 1, p + 1));
            window.scrollTo({ top: 240, behavior: 'smooth' });
          }}
          className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-blue-200/20 bg-[#0B1D3D] px-4 py-2 text-sm font-bold text-white disabled:opacity-40 hover:bg-[#102852]"
        >
          <span>اگلے اندراجات</span>
          <ChevronLeft className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
        </button>
      </div>
    );
  };

  const renderItemActions = (
    id: string,
    tab: TopicTabKey,
    title: string,
    excerpt: string,
    reference: string,
    copyText: string
  ) => {
    const isBookmarked = bookmarkedIds.has(id);
    const isCopied = copiedId === id;
    return (
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleCopy(id, copyText)}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-blue-200/15 bg-[#061124] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#102852] whitespace-nowrap"
        >
          {isCopied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
              <span>نقل ہو گیا</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
              <span>نقل</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() =>
            onToggleBookmark({
              id,
              topicId: topic.id,
              topicTitle: topic.title,
              tab,
              title,
              excerpt,
              reference,
            })
          }
          className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
            isBookmarked
              ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
              : 'border-blue-200/15 bg-[#061124] text-white hover:bg-[#102852]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isBookmarked ? 'محفوظ شدہ' : 'محفوظ کریں'}</span>
        </button>
      </div>
    );
  };

  const currentIdx = ALL_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? ALL_TOPICS[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < ALL_TOPICS.length - 1
      ? ALL_TOPICS[currentIdx + 1]
      : null;

  return (
    <div className="px-4 py-5">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors hover:text-[#E5C158]"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>

        <div className="text-xs font-bold text-[#E5C158] tabular-nums">
          موضوع {topic.order} از {ALL_TOPICS.length}
        </div>
      </div>

      {/* Topic Masthead */}
      <header className="mt-4 rounded-2xl border border-[#E5C158]/30 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 sm:p-5 shadow-lg">
        <h1 className="text-xl sm:text-2xl font-bold text-white leading-[2.0]">
          {topic.title}
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm font-bold text-blue-100/90 leading-[2.2]">
          {topic.subtitle}
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-blue-200/15 pt-4 text-center">
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">آیاتِ قرآنی</dt>
            <dd className="mt-0.5 text-base font-bold text-[#E5C158] tabular-nums">
              {topic.counts.ayat.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">احادیثِ نبوی</dt>
            <dd className="mt-0.5 text-base font-bold text-[#E5C158] tabular-nums">
              {topic.counts.ahadith.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">عقائد</dt>
            <dd className="mt-0.5 text-base font-bold text-white tabular-nums">
              {topic.counts.aqaid.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">مسائل</dt>
            <dd className="mt-0.5 text-base font-bold text-white tabular-nums">
              {topic.counts.masail.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">واقعات</dt>
            <dd className="mt-0.5 text-base font-bold text-white tabular-nums">
              {topic.counts.waqiat.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="rounded-xl border border-blue-200/15 bg-[#061124]/80 px-2 py-2">
            <dt className="text-[11px] font-bold text-blue-100/80">سوالنامہ</dt>
            <dd className="mt-0.5 text-base font-bold text-[#E5C158] tabular-nums">
              {topic.counts.sawalnama.toLocaleString('en-US')}
            </dd>
          </div>
          <div className="col-span-3 rounded-xl border border-blue-200/15 bg-[#061124]/80 px-3 py-2 flex items-center justify-between text-xs font-bold">
            <dt className="text-blue-100/80">کل الفاظ و صفحات</dt>
            <dd className="text-white tabular-nums">
              {topic.counts.words.toLocaleString('en-US')} الفاظ · {topic.counts.pages} صفحات
            </dd>
          </div>
        </dl>
      </header>

      {/* Topic Category Tabs */}
      <div
        className="mt-6 flex flex-wrap items-center gap-2 border-b border-blue-200/15 pb-4"
        role="tablist"
        aria-label="موضوع کے ابواب اور اقسام"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          className={`cursor-pointer rounded-lg border px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'overview'
              ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
              : 'border-blue-200/15 bg-[#081733] text-white hover:bg-[#102852]'
          }`}
        >
          مکمل موضوعاتی ترتیب ({countForTab('overview').toLocaleString('en-US')})
        </button>

        {TAB_ORDER.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-blue-200/15 bg-[#081733] text-white hover:bg-[#102852]'
            }`}
          >
            <span>{TOPIC_TAB_LABELS[tab]}</span>
            <span className="tabular-nums opacity-85">
              ({countForTab(tab).toLocaleString('en-US')})
            </span>
          </button>
        ))}
      </div>

      {/* In-Topic Filter Search */}
      {activeTab !== 'speech' && (
        <div className="mt-5 relative">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={localFilter}
            onChange={(e) => {
              setLocalFilter(e.target.value);
              setItemPage(0);
              setPageBatch(0);
            }}
            placeholder={`«${topic.title}» کے اندر کوئی لفظ یا مسئلہ تلاش کریں...`}
            className="w-full rounded-xl border border-blue-200/20 bg-[#0B1D3D] py-3 pr-11 pl-4 text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
          />
        </div>
      )}

      {/* Loading / Error States */}
      {loading && (
        <div className="mt-8 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-10 text-center text-base font-bold text-blue-100">
          موضوع کا مکمل متن اور حوالہ جات لوڈ ہو رہے ہیں...
        </div>
      )}

      {loadError && !loading && (
        <div className="mt-8 rounded-xl border border-red-400/30 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
          موضوع کے مواد کو لوڈ کرنے میں دشواری ہوئی۔ براہِ کرم صفحہ دوبارہ لوڈ کریں۔
        </div>
      )}

      {/* Main Content Body */}
      {!loading && !loadError && data && (
        <div className="mt-6 space-y-8">
          {/* TAB: READY-MADE SPEECH (تیار تقریر) */}
          {activeTab === 'speech' && (
            <SpeechManuscript
              topic={topic}
              data={data}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={onToggleBookmark}
            />
          )}

          {/* TAB: OVERVIEW (Shows Ayat, Ahadith, Aqaid, Masail, Waqiat together!) */}
          {activeTab === 'overview' && (
            <>
              {/* 1. آیاتِ قرآنی */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/15 pb-2">
                  <h2 className="text-xl font-bold text-[#E5C158]">
                    آیاتِ قرآنی ({filteredAyat.length.toLocaleString('en-US')})
                  </h2>
                  {filteredAyat.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('ayat')}
                      className="cursor-pointer text-xs sm:text-sm font-bold text-[#E5C158] hover:underline"
                    >
                      تمام آیات دیکھیں ←
                    </button>
                  )}
                </div>
                {filteredAyat.length === 0 ? (
                  <p className="text-sm font-bold text-blue-200/75">
                    اس موضوع کی آیات و دلائل «مکمل متن» اور متعلقہ مسائل میں درج ہیں۔
                  </p>
                ) : (
                  filteredAyat.slice(0, 4).map((a) => (
                    <article
                      key={a.id}
                      className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#E5C158]">
                          {a.surahRef}
                        </span>
                        {renderItemActions(
                          a.id,
                          'ayat',
                          a.surahRef,
                          annotateDifficultWords(a.translation),
                          a.sourcePage,
                          `${a.surahRef}\n${a.arabic}\n${annotateDifficultWords(a.translation)}\n(${a.sourcePage})`
                        )}
                      </div>
                      <p className="mt-3 text-lg sm:text-xl font-bold text-[#E5C158] leading-[2.3]">
                        {a.arabic}
                      </p>
                      <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                        {annotateDifficultWords(a.translation)}
                      </p>
                      <p className="mt-2 text-xs font-bold text-blue-200/75">
                        {a.sourcePage}
                      </p>
                    </article>
                  ))
                )}
              </section>

              {/* 2. احادیثِ نبوی */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/15 pb-2">
                  <h2 className="text-xl font-bold text-[#E5C158]">
                    احادیثِ نبوی ({filteredAhadith.length.toLocaleString('en-US')})
                  </h2>
                  {filteredAhadith.length > 4 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('ahadith')}
                      className="cursor-pointer text-xs sm:text-sm font-bold text-[#E5C158] hover:underline"
                    >
                      تمام احادیث دیکھیں ←
                    </button>
                  )}
                </div>
                {filteredAhadith.length === 0 ? (
                  <p className="text-sm font-bold text-blue-200/75">
                    اس عنوان سے متعلق مزید احادیث «مکمل متن» میں ملاحظہ فرمائیں۔
                  </p>
                ) : (
                  filteredAhadith.slice(0, 4).map((h) => (
                    <article
                      key={h.id}
                      className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                          {h.title}
                        </h3>
                        {renderItemActions(
                          h.id,
                          'ahadith',
                          h.title,
                          annotateDifficultWords(h.text),
                          h.narratorAndSource,
                          `${h.title}\n${h.arabic ?? ''}\n${annotateDifficultWords(h.text)}\n(${h.narratorAndSource})`
                        )}
                      </div>
                      {h.arabic && (
                        <p className="mt-2 text-lg font-bold text-[#E5C158] leading-[2.3]">
                          {h.arabic}
                        </p>
                      )}
                      <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                        {annotateDifficultWords(h.text)}
                      </p>
                      <p className="mt-2 text-xs font-bold text-blue-200/75">
                        {h.narratorAndSource}
                      </p>
                    </article>
                  ))
                )}
              </section>

              {/* 3. عقائد و اصول */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/15 pb-2">
                  <h2 className="text-xl font-bold text-[#E5C158]">
                    عقائد و اصول ({filteredAqaid.length.toLocaleString('en-US')})
                  </h2>
                  {filteredAqaid.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('aqaid')}
                      className="cursor-pointer text-xs sm:text-sm font-bold text-[#E5C158] hover:underline"
                    >
                      تمام عقائد دیکھیں ←
                    </button>
                  )}
                </div>
                {filteredAqaid.length === 0 ? (
                  <p className="text-sm font-bold text-blue-200/75">
                    اس عنوان کے تحت کوئی الگ اعتقادی شق درج نہیں، فقہی مسائل ذیل میں موجود ہیں۔
                  </p>
                ) : (
                  filteredAqaid.slice(0, 6).map((c) => (
                    <article
                      key={c.id}
                      className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                          {c.title}
                        </h3>
                        {renderItemActions(
                          c.id,
                          'aqaid',
                          c.title,
                          annotateDifficultWords(c.text),
                          c.reference,
                          `${c.title}\n${annotateDifficultWords(c.text)}\n(${c.reference})`
                        )}
                      </div>
                      <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                        {annotateDifficultWords(c.text)}
                      </p>
                      <p className="mt-2 text-xs font-bold text-blue-200/75">
                        {c.reference}
                      </p>
                    </article>
                  ))
                )}
              </section>

              {/* 4. شرعی مسائل */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/15 pb-2">
                  <h2 className="text-xl font-bold text-[#E5C158]">
                    شرعی مسائل ({filteredMasail.length.toLocaleString('en-US')})
                  </h2>
                  {filteredMasail.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('masail')}
                      className="cursor-pointer text-xs sm:text-sm font-bold text-[#E5C158] hover:underline"
                    >
                      تمام مسائل دیکھیں ←
                    </button>
                  )}
                </div>
                {filteredMasail.length === 0 ? (
                  <p className="text-sm font-bold text-blue-200/75">
                    اس موضوع کی مکمل تفصیل «عقائد و اصول» اور «مکمل متن» میں درج ہے۔
                  </p>
                ) : (
                  filteredMasail.slice(0, 6).map((m) => (
                    <article
                      key={m.id}
                      className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                          {m.title}
                        </h3>
                        {renderItemActions(
                          m.id,
                          'masail',
                          m.title,
                          annotateDifficultWords(m.text),
                          m.reference,
                          `${m.title}\n${annotateDifficultWords(m.text)}\n(${m.reference})`
                        )}
                      </div>
                      <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                        {annotateDifficultWords(m.text)}
                      </p>
                      <p className="mt-2 text-xs font-bold text-blue-200/75">
                        {m.reference}
                      </p>
                    </article>
                  ))
                )}
              </section>

              {/* 5. مستند واقعات */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/15 pb-2">
                  <h2 className="text-xl font-bold text-[#E5C158]">
                    مستند واقعات ({filteredWaqiat.length.toLocaleString('en-US')})
                  </h2>
                  {filteredWaqiat.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('waqiat')}
                      className="cursor-pointer text-xs sm:text-sm font-bold text-[#E5C158] hover:underline"
                    >
                      تمام واقعات دیکھیں ←
                    </button>
                  )}
                </div>
                {filteredWaqiat.length === 0 ? (
                  <p className="text-sm font-bold text-blue-200/75">
                    اس موضوع کی مزید تفصیلات «مکمل متن» ٹیب میں ملاحظہ کی جا سکتی ہیں۔
                  </p>
                ) : (
                  filteredWaqiat.slice(0, 4).map((w) => (
                    <article
                      key={w.id}
                      className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                          {w.title}
                        </h3>
                        {renderItemActions(
                          w.id,
                          'waqiat',
                          w.title,
                          annotateDifficultWords(w.narrative),
                          w.reference,
                          `${w.title}\n${annotateDifficultWords(w.narrative)}\n${annotateDifficultWords(w.lesson)}\n(${w.reference})`
                        )}
                      </div>
                      <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                        {annotateDifficultWords(w.narrative)}
                      </p>
                      <p className="mt-2 text-sm font-bold text-blue-100/90 leading-[2.3]">
                        حاصلِ سبق: {annotateDifficultWords(w.lesson)}
                      </p>
                      <p className="mt-2 text-xs font-bold text-blue-200/75">
                        {w.reference}
                      </p>
                    </article>
                  ))
                )}
              </section>

              <div className="flex flex-wrap items-center justify-center gap-3 border-t border-blue-200/15 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('speech');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="cursor-pointer rounded-xl border border-[#E5C158] bg-[#143266] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#E5C158] hover:bg-[#1A3F80]"
                >
                  اس موضوع کی تیار تقریر پڑھیں
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('fulltext')}
                  className="cursor-pointer rounded-xl border border-blue-200/25 bg-[#0B1D3D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
                >
                  مکمل حرف بحرف متن ({topic.counts.pages} صفحات)
                </button>
                {topic.counts.sawalnama > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('sawalnama')}
                    className="cursor-pointer rounded-xl border border-blue-200/25 bg-[#0B1D3D] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
                  >
                    سوالنامہ ({topic.counts.sawalnama} سوالات)
                  </button>
                )}
              </div>
            </>
          )}

          {/* TAB: AYAT */}
          {activeTab === 'ayat' && (
            <div className="space-y-4">
              {filteredAyat.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس تلاش کے مطابق کوئی آیتِ قرآنی نہیں ملی۔
                </div>
              ) : (
                <>
                  {filteredAyat
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((a) => (
                      <article
                        key={a.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm sm:text-base font-bold text-[#E5C158]">
                            {a.surahRef}
                          </span>
                          {renderItemActions(
                            a.id,
                            'ayat',
                            a.surahRef,
                            annotateDifficultWords(a.translation),
                            a.sourcePage,
                            `${a.surahRef}\n${a.arabic}\n${annotateDifficultWords(a.translation)}\n(${a.sourcePage})`
                          )}
                        </div>
                        <p className="mt-3 text-lg sm:text-xl font-bold text-[#E5C158] leading-[2.3]">
                          {a.arabic}
                        </p>
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          {annotateDifficultWords(a.translation)}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm font-bold text-blue-100/80">
                          {annotateDifficultWords(a.context)} · {a.sourcePage}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredAyat.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: AHADITH */}
          {activeTab === 'ahadith' && (
            <div className="space-y-4">
              {filteredAhadith.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس تلاش کے مطابق کوئی حدیثِ نبوی نہیں ملی۔
                </div>
              ) : (
                <>
                  {filteredAhadith
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((h) => (
                      <article
                        key={h.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                            {h.title}
                          </h3>
                          {renderItemActions(
                            h.id,
                            'ahadith',
                            h.title,
                            annotateDifficultWords(h.text),
                            h.narratorAndSource,
                            `${h.title}\n${h.arabic ?? ''}\n${annotateDifficultWords(h.text)}\n(${h.narratorAndSource})`
                          )}
                        </div>
                        {h.arabic && (
                          <p className="mt-2 text-lg font-bold text-[#E5C158] leading-[2.3]">
                            {h.arabic}
                          </p>
                        )}
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          {annotateDifficultWords(h.text)}
                        </p>
                        <p className="mt-2 text-xs font-bold text-blue-200/75">
                          {h.narratorAndSource}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredAhadith.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: AQAID */}
          {activeTab === 'aqaid' && (
            <div className="space-y-4">
              {filteredAqaid.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس تلاش کے مطابق کوئی عقیدہ نہیں ملا۔
                </div>
              ) : (
                <>
                  {filteredAqaid
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((c) => (
                      <article
                        key={c.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                            {c.title}
                          </h3>
                          {renderItemActions(
                            c.id,
                            'aqaid',
                            c.title,
                            annotateDifficultWords(c.text),
                            c.reference,
                            `${c.title}\n${annotateDifficultWords(c.text)}\n(${c.reference})`
                          )}
                        </div>
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          {annotateDifficultWords(c.text)}
                        </p>
                        <p className="mt-2 text-xs font-bold text-blue-200/75">
                          {c.reference}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredAqaid.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: MASAIL */}
          {activeTab === 'masail' && (
            <div className="space-y-4">
              {filteredMasail.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس تلاش کے مطابق کوئی مسئلہ نہیں ملا۔
                </div>
              ) : (
                <>
                  {filteredMasail
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((m) => (
                      <article
                        key={m.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                            {m.title}
                          </h3>
                          {renderItemActions(
                            m.id,
                            'masail',
                            m.title,
                            annotateDifficultWords(m.text),
                            m.reference,
                            `${m.title}\n${annotateDifficultWords(m.text)}\n(${m.reference})`
                          )}
                        </div>
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          {annotateDifficultWords(m.text)}
                        </p>
                        <p className="mt-2 text-xs font-bold text-blue-200/75">
                          {m.reference}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredMasail.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: WAQIAT */}
          {activeTab === 'waqiat' && (
            <div className="space-y-4">
              {filteredWaqiat.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس تلاش کے مطابق کوئی واقعہ نہیں ملا۔
                </div>
              ) : (
                <>
                  {filteredWaqiat
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((w) => (
                      <article
                        key={w.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-[#E5C158]">
                            {w.title}
                          </h3>
                          {renderItemActions(
                            w.id,
                            'waqiat',
                            w.title,
                            annotateDifficultWords(w.narrative),
                            w.reference,
                            `${w.title}\n${annotateDifficultWords(w.narrative)}\n${annotateDifficultWords(w.lesson)}\n(${w.reference})`
                          )}
                        </div>
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          {annotateDifficultWords(w.narrative)}
                        </p>
                        <p className="mt-2 text-sm font-bold text-blue-100/90 leading-[2.3]">
                          حاصلِ سبق: {annotateDifficultWords(w.lesson)}
                        </p>
                        <p className="mt-2 text-xs font-bold text-blue-200/75">
                          {w.reference}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredWaqiat.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: SAWALNAMA */}
          {activeTab === 'sawalnama' && (
            <div className="space-y-4">
              {filteredSawalnama.length === 0 ? (
                <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-base font-bold text-white">
                  اس موضوع کے سوالنامے میں کوئی اندراج نہیں ملا۔
                </div>
              ) : (
                <>
                  {filteredSawalnama
                    .slice(itemPage * ITEMS_PER_PAGE, (itemPage + 1) * ITEMS_PER_PAGE)
                    .map((sq) => (
                      <article
                        key={sq.id}
                        className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold text-[#E5C158]">
                            سوال و جواب · صفحہ {sq.page}
                          </span>
                          {renderItemActions(
                            sq.id,
                            'sawalnama',
                            annotateDifficultWords(sq.question),
                            annotateDifficultWords(sq.answer),
                            sq.reference,
                            `سوال: ${annotateDifficultWords(sq.question)}\nجواب: ${annotateDifficultWords(sq.answer)}\n(${sq.reference})`
                          )}
                        </div>
                        <h3 className="mt-2 text-base sm:text-lg font-bold text-[#E5C158] leading-[2.3]">
                          سوال: {annotateDifficultWords(sq.question)}
                        </h3>
                        <p className="mt-2 text-base font-bold text-white leading-[2.4]">
                          جواب: {annotateDifficultWords(sq.answer)}
                        </p>
                        <p className="mt-2 text-xs font-bold text-blue-200/75">
                          {sq.reference}
                        </p>
                      </article>
                    ))}
                  {renderPaginatedControls(filteredSawalnama.length)}
                </>
              )}
            </div>
          )}

          {/* TAB: FULL VERBATIM TEXT (clean header without extra 3 buttons) */}
          {activeTab === 'fulltext' && (
            <div className="space-y-6">
              <form
                onSubmit={handleJumpToPage}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200/15 bg-[#081733] px-5 py-3.5"
              >
                <div className="text-xs sm:text-sm font-bold text-blue-100/90 tabular-nums">
                  مکمل متنِ موضوع: صفحات {topic.startPage} تا {topic.endPage} · بخش{' '}
                  {safeBatch + 1} از {totalPageBatches}
                </div>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="topic-page-jump"
                    className="text-xs font-bold text-blue-100/80"
                  >
                    صفحہ نمبر:
                  </label>
                  <input
                    id="topic-page-jump"
                    type="number"
                    min={topic.startPage}
                    max={topic.endPage}
                    value={jumpInput}
                    onChange={(e) => setJumpInput(e.target.value)}
                    className="w-20 rounded-lg border border-blue-200/20 bg-[#061124] px-2.5 py-1 text-center text-sm font-bold text-white tabular-nums focus:border-[#E5C158] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg border border-[#E5C158]/60 bg-[#102852] px-3 py-1 text-xs font-bold text-[#E5C158] hover:bg-[#17366D]"
                  >
                    جائیں
                  </button>
                </div>
              </form>

              {visiblePages.map((pg) => (
                <article
                  key={pg.page}
                  className="rounded-2xl border border-blue-200/15 bg-[#0B1D3D] p-6 sm:p-8 shadow-lg"
                >
                  <header className="border-b border-blue-200/15 pb-3 mb-4 flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold text-[#E5C158] tabular-nums">
                      صفحہ {pg.page} · {topic.title}
                    </span>
                  </header>
                  <div className="space-y-4">
                    {pg.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-base sm:text-lg font-bold text-white leading-[2.6] text-right"
                      >
                        {annotateDifficultWords(para)}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              {totalPageBatches > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-blue-200/15 pt-5">
                  <button
                    type="button"
                    disabled={safeBatch === 0}
                    onClick={() => {
                      setPageBatch((b) => Math.max(0, b - 1));
                      window.scrollTo({ top: 240, behavior: 'smooth' });
                    }}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-blue-200/20 bg-[#0B1D3D] px-4 py-2 text-sm font-bold text-white disabled:opacity-40 hover:bg-[#102852]"
                  >
                    <ChevronRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
                    <span>پچھلے صفحات</span>
                  </button>
                  <span className="text-sm font-bold text-[#E5C158] tabular-nums">
                    بخش {safeBatch + 1} از {totalPageBatches}
                  </span>
                  <button
                    type="button"
                    disabled={safeBatch >= totalPageBatches - 1}
                    onClick={() => {
                      setPageBatch((b) => Math.min(totalPageBatches - 1, b + 1));
                      window.scrollTo({ top: 240, behavior: 'smooth' });
                    }}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-blue-200/20 bg-[#0B1D3D] px-4 py-2 text-sm font-bold text-white disabled:opacity-40 hover:bg-[#102852]"
                  >
                    <span>اگلے صفحات</span>
                    <ChevronLeft className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Prev / Next Standalone Topic Navigation */}
      <nav
        aria-label="موضوعاتی تسلسل"
        className="mt-8 grid grid-cols-1 gap-2.5 border-t border-blue-200/15 pt-5"
      >
        {prevTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id, 'overview')}
            className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <ChevronRight className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
              <span className="break-words leading-[1.95]">پچھلا: {prevTopic.title}</span>
            </span>
          </button>
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic.id, 'overview')}
            className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
          >
            <span className="break-words leading-[1.95]">اگلا: {nextTopic.title}</span>
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  );
};
