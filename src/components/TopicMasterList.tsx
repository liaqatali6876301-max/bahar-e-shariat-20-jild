import React, { useMemo, useState } from 'react';
import { ChevronLeft, Lightbulb, Mic, Search } from 'lucide-react';
import { TopicMeta, TopicTabKey } from '../data/topicsManifest';
import { TOTAL_SAWALNAMA_COUNT } from '../data/sawalnamaStats';
import { normalizeUrdu } from '../data/urduSearch';

interface TopicMasterListProps {
  topics: TopicMeta[];
  onSelectTopic: (topicId: string, initialTab?: TopicTabKey) => void;
  onOpenTashreeh: () => void;
  onOpenTaqareer: () => void;
  onOpenSawalnama: () => void;
}

export const TopicMasterList: React.FC<TopicMasterListProps> = ({
  topics,
  onSelectTopic,
  onOpenTashreeh,
  onOpenTaqareer,
  onOpenSawalnama,
}) => {
  const [topicFilterQuery, setTopicFilterQuery] = useState<string>('');

  const filteredTopics = useMemo(() => {
    const q = normalizeUrdu(topicFilterQuery.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    if (terms.length === 0) return topics;
    return topics.filter((t) => {
      const hay = normalizeUrdu(`${t.order} ${t.title} ${t.subtitle}`);
      return terms.every((term) => hay.includes(term));
    });
  }, [topics, topicFilterQuery]);

  return (
    <section
      aria-label="مکمل موضوعاتی فہرست"
      className="px-4 pb-8"
    >
      {/* Compact Action Strips: Tashreeh + Ready-Made Speeches + Sawalnama */}
      <div className="mb-4 space-y-2.5">
        <button
          type="button"
          onClick={onOpenTashreeh}
          className="group flex w-full min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#E5C158]/50 bg-gradient-to-l from-[#143266] to-[#0C2044] px-4 py-3 text-right transition-colors hover:border-[#E5C158] hover:from-[#1A3F80]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Lightbulb className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#E5C158] truncate">
                تشریحِ عقائد و مسائل (آسان اردو وضاحت)
              </div>
              <div className="text-[11px] font-bold text-blue-100/85 truncate">
                عام آدمی کے لیے مشکل الفاظ کے معنی اور سادہ تشریح
              </div>
            </div>
          </div>
          <ChevronLeft
            className="h-4 w-4 shrink-0 text-[#E5C158] transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onOpenTaqareer}
          className="group flex w-full min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-2.5 text-right transition-colors hover:border-[#E5C158] hover:bg-[#102852]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Mic className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-[#E5C158] truncate">
                بنی بنائی تقاریر — {topics.length} موضوعات (مع آسان تشریح)
              </div>
            </div>
          </div>
          <ChevronLeft
            className="h-4 w-4 shrink-0 text-[#E5C158] transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onOpenSawalnama}
          className="group flex w-full min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-2.5 text-right transition-colors hover:border-[#E5C158] hover:bg-[#102852]"
        >
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-white group-hover:text-[#E5C158] truncate">
              سوالنامہ — {TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} شرعی سوالات و جوابات
            </div>
          </div>
          <ChevronLeft
            className="h-4 w-4 shrink-0 text-[#E5C158] transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Topic Quick Filter & Count Header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-white">
          مکمل موضوعاتی فہرست
        </h2>
        <span className="text-xs font-bold text-[#E5C158] tabular-nums whitespace-nowrap">
          {filteredTopics.length.toLocaleString('en-US')} از {topics.length.toLocaleString('en-US')} موضوعات
        </span>
      </div>

      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={topicFilterQuery}
          onChange={(e) => setTopicFilterQuery(e.target.value)}
          placeholder="۱۲۵ موضوعات میں تلاش کریں (مثلاً: توحید، رسالت، ملائکہ، برزخ، نماز، زکوٰۃ)..."
          className="w-full rounded-xl border border-blue-200/20 bg-[#0B1D3D] py-2.5 pr-10 pl-3 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
        />
      </div>

      {/* Top-to-Bottom Vertical List of All 125 Individual Topics (Zero Grouped Disciplines) */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-8 text-center">
          <p className="text-sm font-bold text-white">
            اس نام سے کوئی موضوع نہیں ملا۔
          </p>
          <button
            type="button"
            onClick={() => setTopicFilterQuery('')}
            className="cursor-pointer mt-3 rounded-lg border border-[#E5C158] bg-[#102852] px-4 py-2 text-xs font-bold text-[#E5C158] hover:bg-[#17366D]"
          >
            تمام موضوعات دکھائیں
          </button>
        </div>
      ) : (
        <div className="divide-y divide-blue-200/15 overflow-hidden rounded-2xl border border-blue-200/20 bg-[#081733]">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id, 'overview')}
              className="group flex w-full min-h-[60px] cursor-pointer items-center justify-between gap-3 px-4 py-3 text-right transition-colors hover:bg-[#102852] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E5C158]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="shrink-0 text-xs font-bold text-[#E5C158] tabular-nums">
                    {topic.order}.
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-[2.0] group-hover:text-[#E5C158] transition-colors">
                    {topic.title}
                  </h3>
                </div>

                <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-bold text-blue-100/80 tabular-nums">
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
                className="h-4 w-4 shrink-0 text-[#E5C158] transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
