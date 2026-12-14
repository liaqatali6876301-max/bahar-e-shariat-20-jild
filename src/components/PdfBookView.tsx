import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, FileText } from 'lucide-react';

interface PdfBookViewProps {
  onBackHome: () => void;
  onOpenTxtBook: () => void;
}

const PDF_FILE_URL = '/data/20jildall.pdf';
const PDF_CACHE_NAME = 'bahar-extra-data-v1';

export const PdfBookView: React.FC<PdfBookViewProps> = ({
  onBackHome,
  onOpenTxtBook,
}) => {
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string>(PDF_FILE_URL);
  const [cachedReady, setCachedReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;

    async function cachePdfForOffline() {
      try {
        if (typeof window === 'undefined' || !('caches' in window)) return;
        let res = await caches.match(PDF_FILE_URL);
        if (!res) {
          const fetched = await fetch(PDF_FILE_URL);
          if (!fetched.ok) return;
          const cache = await caches.open(PDF_CACHE_NAME);
          await cache.put(PDF_FILE_URL, fetched.clone());
          res = fetched;
        }
        const blob = await res.blob();
        createdUrl = URL.createObjectURL(blob);
        if (active) {
          setPdfBlobUrl(createdUrl);
          setCachedReady(true);
        }
      } catch {
        // Fallback to direct PDF_FILE_URL
      }
    }

    void cachePdfForOffline();
    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, []);

  return (
    <div className="px-4 py-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/15 pb-3.5">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors hover:text-[#E5C158]"
        >
          <ArrowRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
          <span>واپس ۱۲۵ موضوعات پر جائیں</span>
        </button>

        <span className="text-xs font-bold text-[#E5C158] tabular-nums">
          20jildall.pdf · 4.7 MB {cachedReady ? '· آف لائن محفوظ' : ''}
        </span>
      </div>

      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 sm:p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>مکمل ۲۰ جلدیں (۱,۲۸۱ صفحات) — اصل PDF کتاب</span>
        </div>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-[2.0]">
          بہارِ شریعت — مکمل کتاب (20jildall.pdf)
        </h1>
        <p className="mt-1 text-xs font-bold text-blue-100/85 leading-[2.1]">
          آپ مکمل PDF فائل براہِ راست ڈاؤنلوڈ کر سکتے ہیں یا نیچے دیے گئے ویور میں ملاحظہ فرما سکتے ہیں۔
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={PDF_FILE_URL}
            download="20jildall.pdf"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E5C158] bg-[#143266] px-4 py-2 text-xs sm:text-sm font-bold text-[#E5C158] shadow-md transition-colors hover:bg-[#1A3F80]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>PDF فائل ڈاؤنلوڈ کریں (20jildall.pdf)</span>
          </a>

          <button
            type="button"
            onClick={onOpenTxtBook}
            className="cursor-pointer inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-blue-200/20 bg-[#061124] px-3.5 py-2 text-xs font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
          >
            <FileText className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
            <span>موبائل کے لیے TXT ریڈر کھولیں</span>
          </button>
        </div>
      </header>

      <section className="mt-4 overflow-hidden rounded-2xl border border-blue-200/20 bg-[#0B1D3D] shadow-lg">
        <object
          data={pdfBlobUrl}
          type="application/pdf"
          className="h-[68vh] min-h-[420px] w-full bg-[#061124]"
        >
          <iframe
            src={PDF_FILE_URL}
            title="بہارِ شریعت مکمل PDF"
            className="h-[68vh] min-h-[420px] w-full border-0 bg-[#061124]"
          />
        </object>
      </section>
    </div>
  );
};
