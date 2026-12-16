import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ALL_TOPICS,
  TOPIC_DISCIPLINES,
  TOTAL_TOPIC_STATS,
} from '../data/topicsManifest';
import { TOTAL_SAWALNAMA_COUNT } from '../data/sawalnamaStats';
import { TOTAL_SPEECHES_COUNT } from '../data/speechSeriesManifest';

interface AboutBookViewProps {
  onBackHome: () => void;
}

export const AboutBookView: React.FC<AboutBookViewProps> = ({
  onBackHome,
}) => {
  return (
    <div className="px-4 py-5">
      <div className="border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors hover:text-[#E5C158]"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>
      </div>

      <article className="mt-5 space-y-6 pb-6">
        <header className="rounded-2xl border border-[#E5C158]/30 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 sm:p-5 shadow-lg">
          <p className="text-xs font-bold text-[#E5C158]">
            کتاب اور ایپلیکیشن کا مکمل تعارف
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white leading-[2.0]">
            بہارِ شریعت ۲۰۲۷
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm font-bold text-blue-100/90 leading-[2.2]">
            تصنیفِ لطیف: صدر الشریعہ، بدرِ طریقت، حضرت علامہ مولانا مفتی محمد امجد علی اعظمی رحمۃ اللہ تعالیٰ علیہ
          </p>
        </header>

        {/* Author & Book Introduction */}
        <section className="space-y-2.5 border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            کتابِ مستطاب کا تعارف
          </h2>
          <p className="text-sm font-bold text-white leading-[2.35]">
            «بہارِ شریعت» فقہِ حنفی اور عقائدِ اہلِ سنت کا اردو زبان میں سب سے جامع اور مستند انسائیکلوپیڈیا ہے، جو ۲۰ حصوں (جلدوں) اور {TOTAL_TOPIC_STATS.pages.toLocaleString('en-US')} صفحات پر مشتمل ہے۔ اس میں عقائدِ اسلامیہ، عبادات، معاملات، نکاح و طلاق، اخلاقیات اور وراثت سمیت زندگی کے ہر شعبے کے شرعی احکام قرآن و حدیث اور معتبر کتبِ فقہ کی روشنی میں آسان اردو میں بیان کیے گئے ہیں۔
          </p>
        </section>

        {/* What This App Includes */}
        <section className="space-y-3 border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            اس ایپلیکیشن کی نمایاں سہولیات
          </h2>
          <ul className="space-y-2.5 text-sm font-bold text-blue-100/95 leading-[2.3]">
            <li>
              <span className="text-[#E5C158]">۱. بنی بنائی جامع تقاریر ({TOTAL_SPEECHES_COUNT.toLocaleString('en-US')} بیانات): </span>
              ہر موضوع کی تمام آیات، احادیث، عقائد، مسائل (واجبات، سنت و مستحب، حلال و جائز، مکروہات، مفسدات، حرام و ممنوعات) اور مستند واقعات کو خطبۂ مسنونہ اور مشکل فقہی اصطلاحات کے آسان معانی کے ساتھ ۵۰ تا ۶۰ منٹ کے بیانات میں ترتیب دیا گیا ہے۔
            </li>
            <li>
              <span className="text-[#E5C158]">۲. شرعی سوالنامہ ({TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')} سوالات و جوابات): </span>
              اصل کتاب کے متن سے ہر باب میں ۵۰۰ سے زائد آسان، واضح اور براہِ راست اردو سوالات و جوابات تیار کیے گئے ہیں تاکہ عام قاری اور طالبِ علم فوراً اصل حکم سمجھ سکے۔
            </li>
            <li>
              <span className="text-[#E5C158]">۳. دقیق و درست شرعی تلاش: </span>
              «کیا فرماتے ہیں علمائے کرام؟» سرچ بار کے ذریعے کسی بھی مسئلے یا سوال کا براہِ راست اور متعلقہ جواب تمام {ALL_TOPICS.length} موضوعات اور مکمل کتاب سے فوراً حاصل کیا جا سکتا ہے۔
            </li>
            <li>
              <span className="text-[#E5C158]">۴. مکمل کتاب PDF اور TXT صورت میں: </span>
              ۲۰ جلدوں کی مکمل کتاب ({TOTAL_TOPIC_STATS.pages.toLocaleString('en-US')} صفحات) کو پڑھنے، تلاش کرنے، متن نقل کرنے اور آف لائن محفوظ رکھنے کے لیے PDF اور صاف اردو TXT دونوں فائلیں شامل ہیں۔
            </li>
            <li>
              <span className="text-[#E5C158]">۵. مکمل آف لائن اور موبائل ایپ انسٹال: </span>
              ایپ کو موبائل یا کمپیوٹر پر انسٹال کر کے بغیر انٹرنیٹ (آف لائن) بھی پورا مطالعہ کیا جا سکتا ہے، نیز پسندیدہ مسائل و تقاریر کو «محفوظ» خانے میں رکھا جا سکتا ہے۔
            </li>
          </ul>
        </section>

        {/* 8 Abwab Coverage */}
        <section className="space-y-3 border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            آٹھ مرکزی ابواب اور {ALL_TOPICS.length.toLocaleString('en-US')} موضوعات
          </h2>
          <p className="text-xs sm:text-sm font-bold text-blue-100/90 leading-[2.2]">
            مکمل کتاب کو {TOPIC_DISCIPLINES.length} ابواب اور {ALL_TOPICS.length.toLocaleString('en-US')} مستقل موضوعات میں تقسیم کیا گیا ہے، اور ہر باب سے ۵۰۰ سے زائد مستند مسائل اور سوالات و جوابات شامل ہیں:
          </p>
          <div className="grid grid-cols-1 gap-1.5 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-3.5 text-xs sm:text-sm font-bold text-white">
            {TOPIC_DISCIPLINES.map((baab, i) => (
              <div key={baab} className="leading-[2.1]">
                <span className="text-[#E5C158] ml-2 tabular-nums">{i + 1}.</span>
                <span>{baab}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Live Cumulative Index */}
        <section className="border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            مجموعی معلوماتی اشاریہ (تازہ ترین اعداد و شمار)
          </h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-4 text-xs sm:text-sm font-bold">
            <div>
              <dt className="text-blue-100/80">کل مستقل موضوعات</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">
                {ALL_TOPICS.length.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">تیار تقاریر</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">
                {TOTAL_SPEECHES_COUNT.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">سوالات و جوابات</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">
                {TOTAL_SAWALNAMA_COUNT.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">شرعی مسائل</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">
                {TOTAL_TOPIC_STATS.masail.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">آیاتِ قرآنی</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.ayat.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">احادیثِ نبوی ﷺ</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.ahadith.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">عقائد و اصول</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.aqaid.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">مستند واقعات</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.waqiat.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">مکمل صفحات (۲۰ جلدیں)</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.pages.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل الفاظ</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">
                {TOTAL_TOPIC_STATS.words.toLocaleString('en-US')}
              </dd>
            </div>
          </dl>
        </section>
      </article>
    </div>
  );
};
