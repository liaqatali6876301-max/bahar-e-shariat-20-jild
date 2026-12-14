import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mic,
  Search,
  Type,
} from 'lucide-react';
import {
  ALL_TOPICS,
  TopicFullData,
  TopicMeta,
} from '../data/topicsManifest';
import {
  ALL_SPEECHES_META,
  SpeechSeriesMeta,
  TOTAL_SPEECHES_COUNT,
} from '../data/speechSeriesManifest';
import { getCachedTopicData, loadTopicData } from '../data/topicLoader';
import {
  PreparedSpeech,
  ShariahRulingTag,
  buildTopicSpeeches,
  speechToPlainText,
} from '../data/speechBuilder';
import { normalizeUrdu } from '../data/urduSearch';
import { BookmarkItem } from './TopicDetailView';

function rulingTagStyle(tag: ShariahRulingTag): string {
  switch (tag) {
    case 'فرض و واجب':
      return 'border-amber-300/60 bg-amber-950/50 text-amber-200';
    case 'سنت، مستحب و بھلائی':
      return 'border-emerald-300/50 bg-emerald-950/50 text-emerald-200';
    case 'حلال و جائز':
      return 'border-sky-300/50 bg-sky-950/50 text-sky-200';
    case 'مکروہ و ناپسندیدہ':
      return 'border-orange-300/55 bg-orange-950/50 text-orange-200';
    case 'مفسد و باطل':
      return 'border-rose-300/55 bg-rose-950/50 text-rose-200';
    case 'حرام، ناجائز و ممنوع (بُرا عمل)':
      return 'border-red-400/70 bg-red-950/60 text-red-200';
    case 'بنیادی عقیدہ':
      return 'border-[#E5C158]/60 bg-[#143266] text-[#E5C158]';
    case 'عبرت و نصیحت':
      return 'border-blue-300/40 bg-[#102852] text-blue-100';
  }
}

interface SpeechManuscriptProps {
  topic: TopicMeta;
  data: TopicFullData;
  initialPartNumber?: number;
  onPartChange?: (partNumber: number) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onOpenTopicFull?: (topicId: string) => void;
}

export const SpeechManuscript: React.FC<SpeechManuscriptProps> = ({
  topic,
  data,
  initialPartNumber = 1,
  onPartChange,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicFull,
}) => {
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const speeches: PreparedSpeech[] = useMemo(
    () => buildTopicSpeeches(topic, data),
    [topic, data]
  );

  const [partNum, setPartNum] = useState<number>(initialPartNumber);

  useEffect(() => {
    setPartNum(initialPartNumber);
  }, [initialPartNumber, topic.id]);

  const speech =
    speeches.find((s) => s.partNumber === partNum) ?? speeches[0];

  const speechBookmarkId = speech.speechId;
  const isBookmarked = bookmarkedIds.has(speechBookmarkId);

  const handleCopyAll = () => {
    const plain = speechToPlainText(speech);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(plain).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectPart = (n: number) => {
    setPartNum(n);
    if (onPartChange) onPartChange(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bodySizeClass = largeFont
    ? 'text-base sm:text-lg leading-[2.6]'
    : 'text-sm sm:text-base leading-[2.45]';

  return (
    <article className="space-y-4">
      {/* Multi-part selector if this topic has multiple 50-60 min speeches */}
      {speeches.length > 1 && (
        <div className="rounded-2xl border border-[#E5C158]/30 bg-[#081733] p-3.5 space-y-2">
          <div className="text-xs font-bold text-[#E5C158]">
            اس موضوع کی تمام تقاریر ({speeches.length} حصے · ۵۰ تا ۶۰ منٹ فی تقریر):
          </div>
          <div className="flex flex-wrap gap-1.5">
            {speeches.map((sp) => (
              <button
                key={sp.speechId}
                type="button"
                onClick={() => handleSelectPart(sp.partNumber)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold tabular-nums transition-colors ${
                  sp.partNumber === speech.partNumber
                    ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                    : 'border-blue-200/20 bg-[#061124] text-white hover:border-[#E5C158]'
                }`}
              >
                حصہ {sp.partNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Speech Controls Strip */}
      <div className="rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#E5C158]">
          <span>تقریری مسودہ (مع مشکل الفاظ کے معنی) · ماخذ: بہارِ شریعت</span>
          <span className="tabular-nums">
            تقریباً {speech.estimatedMinutes} منٹ · {speech.wordCount.toLocaleString('en-US')} الفاظ
          </span>
        </div>

        <h2 className="mt-1.5 text-lg sm:text-xl font-bold text-white leading-[2.0]">
          {speech.topicOrder}. {speech.title}
        </h2>

        {/* Ruling Coverage Summary Bar */}
        <dl className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-blue-200/15 bg-[#061124]/85 p-2.5 text-center text-[10px] font-bold tabular-nums">
          <div>
            <dt className="text-amber-200">فرائض و واجبات</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.wajibat}</dd>
          </div>
          <div>
            <dt className="text-emerald-200">سنت و بھلائی</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.sunnatBhalai}</dd>
          </div>
          <div>
            <dt className="text-sky-200">حلال و جائز</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.halalJaiz}</dd>
          </div>
          <div>
            <dt className="text-orange-200">مکروہات</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.makrohat}</dd>
          </div>
          <div>
            <dt className="text-rose-200">مفسدات</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.mufsidaat}</dd>
          </div>
          <div>
            <dt className="text-red-200">حرام و ممنوعات (بُرا)</dt>
            <dd className="text-white text-xs">{speech.rulingBreakdown.haramMamnooaat}</dd>
          </div>
        </dl>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyAll}
            className="cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E5C158] bg-[#143266] px-3 py-1.5 text-xs font-bold text-[#E5C158] hover:bg-[#1A3F80] whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>مکمل تقریر نقل ہوگئی</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>مکمل تقریر نقل کریں</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              onToggleBookmark({
                id: speechBookmarkId,
                topicId: topic.id,
                topicTitle: topic.title,
                tab: 'speech',
                title: `تقریر: ${speech.title}`,
                excerpt: speech.openingText,
                reference: `تقریری بیان · بہارِ شریعت`,
              })
            }
            className={`cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
              isBookmarked
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-blue-200/20 bg-[#061124] text-white hover:bg-[#102852]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isBookmarked ? 'محفوظ شدہ' : 'محفوظ کریں'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLargeFont((v) => !v)}
            className={`cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
              largeFont
                ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                : 'border-blue-200/20 bg-[#061124] text-white hover:bg-[#102852]'
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{largeFont ? 'عام خط' : 'بڑا خط'}</span>
          </button>
        </div>
      </div>

      {/* Khutbah, Topic Ayah with Translation, Qala Rasul Allah ﷺ, Topic Hadith with Translation */}
      <section className="rounded-2xl border border-[#E5C158]/35 bg-[#0B1D3D] p-4 sm:p-5 space-y-4">
        <div className="rounded-xl border border-[#E5C158]/25 bg-[#061124]/85 p-3.5 sm:p-4 text-center">
          <p className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.45]">
            {speech.khutbahArabic}
          </p>
        </div>

        <div className="space-y-2 border-t border-blue-200/15 pt-3.5">
          <div className="text-[11px] font-bold text-[#E5C158]">
            {speech.openingAyah.label}
          </div>
          <p className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.4]">
            ﴿ {speech.openingAyah.arabic} ﴾
          </p>
          <p className={`font-bold text-white ${bodySizeClass}`}>
            ترجمہ: {speech.openingAyah.translation}
          </p>
          <p className="text-[11px] font-bold text-blue-200/80">
            ({speech.openingAyah.surahRef})
          </p>
        </div>

        <div className="space-y-2 border-t border-blue-200/15 pt-3.5">
          <p className="text-center text-base sm:text-lg font-bold text-[#E5C158] leading-[2.3]">
            {speech.hadithIntroArabic}
          </p>
          <div className="text-[11px] font-bold text-[#E5C158]">
            {speech.openingHadith.label}
          </div>
          <p className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.4]">
            {speech.openingHadith.arabic}
          </p>
          <p className={`font-bold text-white ${bodySizeClass}`}>
            ترجمہ: {speech.openingHadith.translation}
          </p>
          <p className="text-[11px] font-bold text-blue-200/80">
            ({speech.openingHadith.source})
          </p>
        </div>

        <div className="space-y-2 border-t border-blue-200/15 pt-3.5">
          <p className={`font-bold text-[#E5C158] ${bodySizeClass}`}>
            {speech.salutation}
          </p>
          <p className={`font-bold text-white ${bodySizeClass}`}>
            {speech.openingText}
          </p>
        </div>
      </section>

      {/* Structured Sections: ALL Ayat, Ahadith, Aqaid, Masail, Waqiat for this part */}
      {speech.sections.map((sec) => (
        <section
          key={sec.id}
          className="rounded-2xl border border-blue-200/15 bg-[#0B1D3D] p-4 sm:p-5 space-y-4"
        >
          <div className="border-b border-blue-200/15 pb-2.5">
            <h3 className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.0]">
              {sec.title}
            </h3>
            <p className={`mt-1 font-bold text-blue-100/95 ${bodySizeClass}`}>
              {sec.oratorIntro}
            </p>
          </div>

          <div className="space-y-4 divide-y divide-blue-200/10">
            {sec.blocks.map((block, idx) => (
              <div key={idx} className={idx > 0 ? 'pt-4 space-y-2' : 'space-y-2'}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {block.heading && (
                    <h4 className="text-xs sm:text-sm font-bold text-[#E5C158]">
                      {block.heading}
                    </h4>
                  )}
                  {block.rulingTag && (
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${rulingTagStyle(
                        block.rulingTag
                      )}`}
                    >
                      {block.rulingTag}
                    </span>
                  )}
                </div>

                {block.arabic && (
                  <p className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.3]">
                    {block.arabic}
                  </p>
                )}

                <p className={`font-bold text-white whitespace-pre-line ${bodySizeClass}`}>
                  {block.body}
                </p>

                {block.extra && (
                  <p className="text-xs sm:text-sm font-bold text-blue-100/90 leading-[2.3]">
                    {block.extra}
                  </p>
                )}

                {block.source && (
                  <p className="text-[11px] font-bold text-blue-200/75">
                    حوالہ: {block.source}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Closing Summary & Du'a */}
      <section className="rounded-2xl border border-[#E5C158]/30 bg-gradient-to-b from-[#0F264D] to-[#081733] p-4 sm:p-5 space-y-3">
        <h3 className="text-base font-bold text-[#E5C158]">
          خلاصۂ بیان و اختتامی دعا
        </h3>
        <p className={`font-bold text-white ${bodySizeClass}`}>
          {speech.closingSummary}
        </p>
        <p className={`font-bold text-[#E5C158] ${bodySizeClass}`}>
          {speech.closingDua}
        </p>

        {onOpenTopicFull && (
          <div className="pt-2 border-t border-blue-200/15">
            <button
              type="button"
              onClick={() => onOpenTopicFull(topic.id)}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold text-[#E5C158] hover:underline"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>اصل موضوع کے مکمل صفحات اور حوالہ جات دیکھیں</span>
            </button>
          </div>
        )}
      </section>
    </article>
  );
};

interface TaqareerViewProps {
  topics: TopicMeta[];
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onOpenTopicFull: (topicId: string) => void;
  onBackHome: () => void;
}

const SPEECHES_PER_PAGE = 30;

export const TaqareerView: React.FC<TaqareerViewProps> = ({
  topics,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicFull,
  onBackHome,
}) => {
  const [selectedSpeechMeta, setSelectedSpeechMeta] =
    useState<SpeechSeriesMeta | null>(null);
  const [selectedTopicIdFilter, setSelectedTopicIdFilter] = useState<string>('all');
  const [filterQuery, setFilterQuery] = useState<string>('');
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [topicData, setTopicData] = useState<TopicFullData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const selectedTopic = useMemo(
    () =>
      selectedSpeechMeta
        ? topics.find((t) => t.id === selectedSpeechMeta.topicId) ?? null
        : null,
    [selectedSpeechMeta, topics]
  );

  useEffect(() => {
    if (!selectedTopic) {
      setTopicData(null);
      setLoading(false);
      return;
    }
    const cached = getCachedTopicData(selectedTopic);
    if (cached) {
      setTopicData(cached);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    loadTopicData(selectedTopic)
      .then((loaded) => {
        if (!active) return;
        setTopicData(loaded);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedTopic]);

  useEffect(() => {
    setPageIdx(0);
  }, [filterQuery, selectedTopicIdFilter]);

  const filteredSpeeches = useMemo(() => {
    const q = normalizeUrdu(filterQuery.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    return ALL_SPEECHES_META.filter((sp) => {
      if (selectedTopicIdFilter !== 'all' && sp.topicId !== selectedTopicIdFilter) {
        return false;
      }
      if (terms.length === 0) return true;
      const hay = normalizeUrdu(`${sp.globalOrder} ${sp.title}`);
      return terms.every((term) => hay.includes(term));
    });
  }, [filterQuery, selectedTopicIdFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSpeeches.length / SPEECHES_PER_PAGE)
  );
  const safePage = Math.min(pageIdx, totalPages - 1);
  const visibleSpeeches = filteredSpeeches.slice(
    safePage * SPEECHES_PER_PAGE,
    (safePage + 1) * SPEECHES_PER_PAGE
  );

  if (selectedSpeechMeta && selectedTopic) {
    const idx = ALL_SPEECHES_META.findIndex(
      (s) => s.speechId === selectedSpeechMeta.speechId
    );
    const prevSpeech = idx > 0 ? ALL_SPEECHES_META[idx - 1] : null;
    const nextSpeech =
      idx >= 0 && idx < ALL_SPEECHES_META.length - 1
        ? ALL_SPEECHES_META[idx + 1]
        : null;

    return (
      <div className="px-4 py-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
          <button
            type="button"
            onClick={() => {
              setSelectedSpeechMeta(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#E5C158]"
          >
            <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
            <span>واپس {TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} تقاریر پر</span>
          </button>

          <span className="text-xs font-bold text-[#E5C158] tabular-nums">
            تقریر {selectedSpeechMeta.globalOrder.toLocaleString('en-US')} از{' '}
            {TOTAL_SPEECHES_COUNT.toLocaleString('en-US')}
          </span>
        </div>

        {loading || !topicData ? (
          <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center text-sm font-bold text-blue-100">
            تقریری مسودہ بہارِ شریعت سے تیار ہو رہا ہے...
          </div>
        ) : (
          <SpeechManuscript
            topic={selectedTopic}
            data={topicData}
            initialPartNumber={selectedSpeechMeta.partNumber}
            onPartChange={(partNumber) => {
              const target = ALL_SPEECHES_META.find(
                (s) => s.topicId === selectedTopic.id && s.partNumber === partNumber
              );
              if (target) setSelectedSpeechMeta(target);
            }}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={onToggleBookmark}
            onOpenTopicFull={onOpenTopicFull}
          />
        )}

        <nav
          aria-label="تقاریر کا تسلسل"
          className="mt-6 grid grid-cols-1 gap-2.5 border-t border-blue-200/15 pt-4"
        >
          {prevSpeech && (
            <button
              type="button"
              onClick={() => {
                setSelectedSpeechMeta(prevSpeech);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <ChevronRight className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
                <span className="truncate">
                  پچھلی تقریر ({prevSpeech.globalOrder}): {prevSpeech.title}
                </span>
              </span>
            </button>
          )}
          {nextSpeech && (
            <button
              type="button"
              onClick={() => {
                setSelectedSpeechMeta(nextSpeech);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
            >
              <span className="truncate">
                اگلی تقریر ({nextSpeech.globalOrder}): {nextSpeech.title}
              </span>
              <ChevronLeft className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
    );
  }

  return (
    <div className="px-4 py-5">
      <div className="flex items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#E5C158]"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>

        <span className="text-xs font-bold text-[#E5C158] tabular-nums">
          {filteredSpeeches.length.toLocaleString('en-US')} تقاریر
        </span>
      </div>

      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span>مکمل تقاریر فولڈر · صرف بہارِ شریعت</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white leading-[2.0]">
          بنی بنائی تقاریر — {TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} مکمل بیانات
        </h1>
        <p className="text-xs font-bold text-blue-100/90 leading-[2.2]">
          بہارِ شریعت کی تمام ۲۶۰ آیات، ۲,۳۴۶ احادیث، ۵۷۵ عقائد، ۱۰,۳۹۱ مسائل (واجبات، مکروہات، مفسدات، ممنوعات، حلال و حرام، جائز و ناجائز، اچھا و بُرا) اور ۷۵۱ مستند واقعات کو ۵۰ تا ۶۰ منٹ کی {TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} تقاریر میں جمع کیا گیا ہے، اور ہر مشکل لفظ کا (معنی) ساتھ درج ہے۔
        </p>

        <div className="space-y-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="تقریر کا نمبر یا عنوان تلاش کریں..."
              className="w-full rounded-xl border border-blue-200/20 bg-[#061124] py-2.5 pr-10 pl-3 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
            />
          </div>

          <select
            aria-label="موضوع کے لحاظ سے تقاریر دیکھیں"
            value={selectedTopicIdFilter}
            onChange={(e) => setSelectedTopicIdFilter(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-blue-200/20 bg-[#061124] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white focus:border-[#E5C158] focus:outline-none"
          >
            <option value="all">
              تمام ۱۲۵ موضوعات ({TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} تقاریر)
            </option>
            {ALL_TOPICS.map((t) => {
              const cnt = ALL_SPEECHES_META.filter((s) => s.topicId === t.id).length;
              return (
                <option key={t.id} value={t.id}>
                  {t.order}. {t.title} ({cnt} تقاریر)
                </option>
              );
            })}
          </select>
        </div>
      </header>

      {/* Top Pagination Strip */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-blue-200/15 bg-[#081733] px-3.5 py-2.5 text-xs font-bold">
          <button
            type="button"
            disabled={safePage <= 0}
            onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1.5 text-white disabled:opacity-40"
          >
            پچھلی ۳۰
          </button>
          <span className="text-[#E5C158] tabular-nums">
            صفحہ {safePage + 1} از {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1.5 text-white disabled:opacity-40"
          >
            اگلی ۳۰
          </button>
        </div>
      )}

      {/* List of Speeches */}
      <div className="mt-4 divide-y divide-blue-200/15 overflow-hidden rounded-2xl border border-blue-200/20 bg-[#081733]">
        {visibleSpeeches.length === 0 ? (
          <div className="p-8 text-center text-sm font-bold text-white">
            اس عنوان کی کوئی تقریر نہیں ملی۔
          </div>
        ) : (
          visibleSpeeches.map((sp) => (
            <button
              key={sp.speechId}
              type="button"
              onClick={() => {
                setSelectedSpeechMeta(sp);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex w-full min-h-[64px] cursor-pointer items-center justify-between gap-3 px-4 py-3 text-right transition-colors hover:bg-[#102852]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="shrink-0 text-xs font-bold text-[#E5C158] tabular-nums">
                    {sp.globalOrder}.
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-white leading-[2.0] group-hover:text-[#E5C158] transition-colors">
                    تقریر: {sp.title}
                  </h2>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] font-bold text-blue-100/80 tabular-nums">
                  <span className="text-[#E5C158]">تقریباً {sp.estimatedMinutes} منٹ</span>
                  <span aria-hidden="true">·</span>
                  <span>آیات: {sp.counts.ayat}</span>
                  <span aria-hidden="true">·</span>
                  <span>احادیث: {sp.counts.ahadith}</span>
                  <span aria-hidden="true">·</span>
                  <span>عقائد: {sp.counts.aqaid}</span>
                  <span aria-hidden="true">·</span>
                  <span>مسائل: {sp.counts.masail}</span>
                  <span aria-hidden="true">·</span>
                  <span>واقعات: {sp.counts.waqiat}</span>
                </div>
              </div>
              <ChevronLeft
                className="h-4 w-4 shrink-0 text-[#E5C158] transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-blue-200/15 bg-[#081733] px-3.5 py-2.5 text-xs font-bold">
          <button
            type="button"
            disabled={safePage <= 0}
            onClick={() => {
              setPageIdx((p) => Math.max(0, p - 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1.5 text-white disabled:opacity-40"
          >
            پچھلی ۳۰ تقاریر
          </button>
          <span className="text-[#E5C158] tabular-nums">
            صفحہ {safePage + 1} از {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => {
              setPageIdx((p) => Math.min(totalPages - 1, p + 1));
              window.scrollTo({ top: 180, behavior: 'smooth' });
            }}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#102852] px-3 py-1.5 text-white disabled:opacity-40"
          >
            اگلی ۳۰ تقاریر
          </button>
        </div>
      )}
    </div>
  );
};
