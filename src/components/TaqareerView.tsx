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
import { getCachedTopicData, loadTopicData } from '../data/topicLoader';
import {
  PreparedSpeech,
  buildTopicSpeech,
  speechToPlainText,
} from '../data/speechBuilder';
import { normalizeUrdu } from '../data/urduSearch';
import { BookmarkItem } from './TopicDetailView';

interface SpeechManuscriptProps {
  topic: TopicMeta;
  data: TopicFullData;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onOpenTopicFull?: (topicId: string) => void;
}

export const SpeechManuscript: React.FC<SpeechManuscriptProps> = ({
  topic,
  data,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicFull,
}) => {
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [showTashreeh, setShowTashreeh] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const speech: PreparedSpeech = useMemo(
    () => buildTopicSpeech(topic, data),
    [topic, data]
  );

  const speechBookmarkId = `speech-${topic.id}`;
  const isBookmarked = bookmarkedIds.has(speechBookmarkId);

  const handleCopyAll = () => {
    const plain = speechToPlainText(speech);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(plain).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const bodySizeClass = largeFont
    ? 'text-base sm:text-lg leading-[2.6]'
    : 'text-sm sm:text-base leading-[2.45]';

  return (
    <article className="space-y-4">
      {/* Speech Controls Strip */}
      <div className="rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#E5C158]">
          <span>تقریری مسودہ (آسان تشریح سمیت) · ماخذ: بہارِ شریعت</span>
          <span className="tabular-nums">
            تقریباً {speech.estimatedMinutes} منٹ · {speech.wordCount.toLocaleString('en-US')} الفاظ
          </span>
        </div>

        <h2 className="mt-1.5 text-lg sm:text-xl font-bold text-white leading-[2.0]">
          {speech.order}. {speech.title}
        </h2>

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
            onClick={() => setShowTashreeh((v) => !v)}
            className={`cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
              showTashreeh
                ? 'border-[#E5C158] bg-[#102852] text-[#E5C158]'
                : 'border-blue-200/20 bg-[#061124] text-white hover:bg-[#102852]'
            }`}
          >
            <span>{showTashreeh ? 'آسان تشریح: چالو' : 'آسان تشریح دکھائیں'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onToggleBookmark({
                id: speechBookmarkId,
                topicId: topic.id,
                topicTitle: topic.title,
                tab: 'speech',
                title: `تقریر: ${topic.title}`,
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

      {/* Structured Sections: Ayat, Ahadith, Aqaid, Masail, Waqiat */}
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
                {block.heading && (
                  <h4 className="text-xs sm:text-sm font-bold text-[#E5C158]">
                    {block.heading}
                  </h4>
                )}
                {block.arabic && (
                  <p className="text-base sm:text-lg font-bold text-[#E5C158] leading-[2.3]">
                    {block.arabic}
                  </p>
                )}
                <p className={`font-bold text-white ${bodySizeClass}`}>
                  {block.body}
                </p>

                {showTashreeh && block.tashreeh && (
                  <div className="rounded-xl border border-[#E5C158]/30 bg-[#061124]/90 p-3.5 space-y-2">
                    <div className="text-[11px] font-bold text-[#E5C158]">
                      آسان تشریح (عام فہم اردو)
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-blue-50 leading-[2.3]">
                      {block.tashreeh.plainSummary}
                    </p>
                    <p className="text-xs font-bold text-[#E5C158]/95 leading-[2.2]">
                      {block.tashreeh.rulingGuidance}
                    </p>
                    {block.tashreeh.difficultWords.length > 0 && (
                      <div className="border-t border-blue-200/10 pt-2 space-y-1">
                        <div className="text-[11px] font-bold text-blue-200/85">
                          مشکل الفاظ کے آسان معنی:
                        </div>
                        {block.tashreeh.difficultWords.map((dw) => (
                          <p
                            key={dw.term}
                            className="text-xs font-bold text-blue-100/90 leading-[2.15]"
                          >
                            <span className="text-[#E5C158]">{dw.term}:</span>{' '}
                            {dw.meaning}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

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

export const TaqareerView: React.FC<TaqareerViewProps> = ({
  topics,
  bookmarkedIds,
  onToggleBookmark,
  onOpenTopicFull,
  onBackHome,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [filterQuery, setFilterQuery] = useState<string>('');
  const [topicData, setTopicData] = useState<TopicFullData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const selectedTopic = useMemo(
    () => (selectedTopicId ? topics.find((t) => t.id === selectedTopicId) ?? null : null),
    [selectedTopicId, topics]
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

  const filteredTopics = useMemo(() => {
    const q = normalizeUrdu(filterQuery.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    if (terms.length === 0) return topics;
    return topics.filter((t) => {
      const hay = normalizeUrdu(`${t.order} ${t.title} ${t.subtitle}`);
      return terms.every((term) => hay.includes(term));
    });
  }, [topics, filterQuery]);

  if (selectedTopic) {
    const idx = ALL_TOPICS.findIndex((t) => t.id === selectedTopic.id);
    const prevTopic = idx > 0 ? ALL_TOPICS[idx - 1] : null;
    const nextTopic =
      idx >= 0 && idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null;

    return (
      <div className="px-4 py-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
          <button
            type="button"
            onClick={() => {
              setSelectedTopicId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#E5C158]"
          >
            <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
            <span>واپس ۱۲۵ تقاریر کی فہرست پر</span>
          </button>

          <span className="text-xs font-bold text-[#E5C158] tabular-nums">
            تقریر {selectedTopic.order} از {ALL_TOPICS.length}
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
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={onToggleBookmark}
            onOpenTopicFull={onOpenTopicFull}
          />
        )}

        <nav
          aria-label="تقاریر کا تسلسل"
          className="mt-6 grid grid-cols-1 gap-2.5 border-t border-blue-200/15 pt-4"
        >
          {prevTopic && (
            <button
              type="button"
              onClick={() => {
                setSelectedTopicId(prevTopic.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <ChevronRight className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
                <span className="truncate">پچھلی تقریر: {prevTopic.title}</span>
              </span>
            </button>
          )}
          {nextTopic && (
            <button
              type="button"
              onClick={() => {
                setSelectedTopicId(nextTopic.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-3 text-right text-xs sm:text-sm font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
            >
              <span className="truncate">اگلی تقریر: {nextTopic.title}</span>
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
          {filteredTopics.length} تقاریر
        </span>
      </div>

      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span>ماخذ: صرف بہارِ شریعت</span>
        </div>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-[2.0]">
          بنی بنائی تقاریر — ۱۲۵ موضوعات
        </h1>
        <p className="mt-1 text-xs font-bold text-blue-100/90 leading-[2.2]">
          ہر موضوع پر آیاتِ قرآنی، احادیثِ نبوی ﷺ، عقائد، مسائل اور مستند واقعات پر مبنی مکمل تقریری انداز میں بیان، جو سو فیصد بہارِ شریعت سے ماخوذ ہیں۔
        </p>

        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="کسی بھی تقریر کا عنوان تلاش کریں..."
            className="w-full rounded-xl border border-blue-200/20 bg-[#061124] py-2.5 pr-10 pl-3 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
          />
        </div>
      </header>

      {/* Top-to-Bottom List of All 125 Ready-Made Speeches */}
      <div className="mt-4 divide-y divide-blue-200/15 overflow-hidden rounded-2xl border border-blue-200/20 bg-[#081733]">
        {filteredTopics.length === 0 ? (
          <div className="p-8 text-center text-sm font-bold text-white">
            اس عنوان کی کوئی تقریر نہیں ملی۔
          </div>
        ) : (
          filteredTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setSelectedTopicId(topic.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex w-full min-h-[60px] cursor-pointer items-center justify-between gap-3 px-4 py-3 text-right transition-colors hover:bg-[#102852]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="shrink-0 text-xs font-bold text-[#E5C158] tabular-nums">
                    {topic.order}.
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-white leading-[2.0] group-hover:text-[#E5C158] transition-colors">
                    تقریر: {topic.title}
                  </h2>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] font-bold text-blue-100/80 tabular-nums">
                  <span>آیات: {topic.counts.ayat}</span>
                  <span aria-hidden="true">·</span>
                  <span>احادیث: {topic.counts.ahadith}</span>
                  <span aria-hidden="true">·</span>
                  <span>عقائد: {topic.counts.aqaid}</span>
                  <span aria-hidden="true">·</span>
                  <span>مسائل: {topic.counts.masail}</span>
                  <span aria-hidden="true">·</span>
                  <span>واقعات: {topic.counts.waqiat}</span>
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
    </div>
  );
};
