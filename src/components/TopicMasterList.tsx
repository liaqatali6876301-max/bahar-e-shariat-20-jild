import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  FileDown,
  FileText,
  HelpCircle,
  Mic,
  Search,
} from 'lucide-react';
import { TopicMeta, TopicTabKey } from '../data/topicsManifest';
import { TOTAL_SAWALNAMA_COUNT } from '../data/sawalnamaStats';
import { TOTAL_SPEECHES_COUNT } from '../data/speechSeriesManifest';
import { normalizeUrdu } from '../data/urduSearch';

interface TopicMasterListProps {
  topics: TopicMeta[];
  onSelectTopic: (topicId: string, initialTab?: TopicTabKey) => void;
  onOpenTaqareer: () => void;
  onOpenSawalnama: () => void;
  onOpenPdfBook: () => void;
  onOpenTxtBook: () => void;
}

export const TopicMasterList: React.FC<TopicMasterListProps> = ({
  topics,
  onSelectTopic,
  onOpenTaqareer,
  onOpenSawalnama,
  onOpenPdfBook,
  onOpenTxtBook,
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

  const equalFolders = [
    {
      id: 'taqareer',
      title: 'بنی بنائی تقاریر',
      meta: `${TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} بیانات · ۵۰-۶۰ منٹ`,
      icon: Mic,
      onClick: onOpenTaqareer,
    },
    {
      id: 'sawalnama',
      title: 'شرعی سوالنامہ',
      meta: `${TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} سوالات و جوابات`,
      icon: HelpCircle,
      onClick: onOpenSawalnama,
    },
    {
      id: 'pdfbook',
      title: 'مکمل کتاب (PDF)',
      meta: '۲۰ جلدیں · ۱,۲۸۱ صفحات',
      icon: FileDown,
      onClick: onOpenPdfBook,
    },
    {
      id: 'txtbook',
      title: 'مکمل کتاب (TXT)',
      meta: 'آسان مطالعہ و ڈاؤنلوڈ',
      icon: FileText,
      onClick: onOpenTxtBook,
    },
  ];

  return (
    <section aria-label="مکمل موضوعاتی فہرست" className="px-4 pb-8">
      {/* Equal-Sized 2x2 Folder Grid for Mobile Display */}
      <div className="mb-4 grid grid-cols-2 items-stretch gap-2.5">
        {equalFolders.map((folder) => {
          const Icon = folder.icon;
          return (
            <button
              key={folder.id}
              type="button"
              onClick={folder.onClick}
              className="group relative flex min-h-[108px] h-full w-full cursor-pointer flex-col justify-between gap-2 rounded-xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0A1B39] p-3 text-right shadow-sm transition-colors hover:border-[#E5C158] hover:from-[#143266] hover:to-[#0E234A]"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5C158]/35 bg-[#061124]/90 text-[#E5C158]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <ChevronLeft
                  className="h-4 w-4 shrink-0 text-[#E5C158]/80 transition-transform group-hover:-translate-x-0.5 group-hover:text-[#E5C158]"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 w-full">
                <div className="break-words text-xs sm:text-sm font-bold leading-[1.85] text-white group-hover:text-[#E5C158]">
                  {folder.title}
                </div>
                <div className="break-words text-[11px] font-bold leading-[1.8] text-blue-100/80 tabular-nums">
                  {folder.meta}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Topic Quick Filter & Count Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-white leading-[1.9]">مکمل موضوعاتی فہرست</h2>
        <span className="text-xs font-bold text-[#E5C158] tabular-nums">
          {filteredTopics.length.toLocaleString('en-US')} از{' '}
          {topics.length.toLocaleString('en-US')} موضوعات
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
          placeholder="۱۲۵ موضوعات میں تلاش کریں (مثلاً: توحید، رسالت، نماز، زکوٰۃ)..."
          className="w-full rounded-xl border border-blue-200/20 bg-[#0B1D3D] py-2.5 pr-10 pl-3 text-xs sm:text-sm font-bold leading-[1.9] text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
        />
      </div>

      {/* Top-to-Bottom Vertical List of All 125 Individual Topics */}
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
        <div className="divide-y divide-blue-200/15 rounded-2xl border border-blue-200/20 bg-[#081733]">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id, 'overview')}
              className="group flex w-full min-h-[68px] cursor-pointer items-center justify-between gap-3 px-4 py-3 text-right transition-colors hover:bg-[#102852] first:rounded-t-2xl last:rounded-b-2xl focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E5C158]"
            >
              <div className="min-w-0 flex-1 break-words">
                <div className="flex items-baseline gap-2">
                  <span className="shrink-0 text-xs font-bold text-[#E5C158] tabular-nums">
                    {topic.order}.
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-[2.1] group-hover:text-[#E5C158] transition-colors">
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
