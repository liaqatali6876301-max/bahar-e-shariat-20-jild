import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_TOPICS, TOTAL_TOPIC_STATS } from '../data/topicsManifest';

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

      <article className="mt-5 space-y-6">
        <header>
          <p className="text-xs font-bold text-[#E5C158]">
            معلوماتی تعارف
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white leading-[2.0]">
            بہارِ شریعت ۲۰۲۷
          </h1>
        </header>

        <section className="space-y-3 border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            موضوعاتی ترتیب و مکمل متن
          </h2>
          <p className="text-sm font-bold text-white leading-[2.3]">
            اس ایپلیکیشن میں بہارِ شریعت کا پورا متن (۱۲۸۱ صفحات اور {TOTAL_TOPIC_STATS.words.toLocaleString('en-US')} الفاظ) حرف بحرف محفوظ کیا گیا ہے اور تمام {ALL_TOPICS.length} موضوعات کو اوپر سے نیچے ایک ایک کر کے منظم فہرست کی صورت میں پیش کیا گیا ہے۔
          </p>
          <p className="text-sm font-bold text-blue-100/90 leading-[2.3]">
            ہر موضوع — مثلاً توحید، رسالت، ملائکہ، برزخ، حشر و نشر، جنت و دوزخ، ولایت، طہارت، نماز، زکوٰۃ، روزہ، حج، نکاح، طلاق، تجارت اور وراثت — کے تحت آیاتِ قرآنی، احادیثِ نبوی، عقائد، شرعی مسائل، مستند واقعات اور سوالنامہ مکمل تفصیل کے ساتھ مہیا کیے گئے ہیں۔
          </p>
        </section>

        <section className="border-t border-blue-200/15 pt-5">
          <h2 className="text-base font-bold text-[#E5C158]">
            مجموعی معلوماتی اشاریہ
          </h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-4 text-xs sm:text-sm font-bold">
            <div>
              <dt className="text-blue-100/80">کل مستقل موضوعات</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">{ALL_TOPICS.length.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل صفحات</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">{TOTAL_TOPIC_STATS.pages.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل الفاظ</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">{TOTAL_TOPIC_STATS.words.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل آیاتِ قرآنی</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">{TOTAL_TOPIC_STATS.ayat.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل احادیثِ نبوی</dt>
              <dd className="mt-1 text-xl text-[#E5C158] tabular-nums">{TOTAL_TOPIC_STATS.ahadith.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل عقائد و اصول</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">{TOTAL_TOPIC_STATS.aqaid.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل شرعی مسائل</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">{TOTAL_TOPIC_STATS.masail.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt className="text-blue-100/80">کل مستند واقعات</dt>
              <dd className="mt-1 text-xl text-white tabular-nums">{TOTAL_TOPIC_STATS.waqiat.toLocaleString('en-US')}</dd>
            </div>
          </dl>
        </section>
      </article>
    </div>
  );
};
