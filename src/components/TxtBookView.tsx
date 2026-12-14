import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Search,
} from 'lucide-react';
import { annotateDifficultWords } from '../data/glossaryAnnotator';
import { normalizeUrdu } from '../data/urduSearch';

interface TxtBookViewProps {
  onBackHome: () => void;
}

interface TxtPage {
  pageNum: number;
  text: string;
}

const TXT_FILE_URL = '/data/20jildall.txt';
const TXT_CACHE_NAME = 'bahar-extra-data-v1';

let cachedTxtPages: TxtPage[] | null = null;
let cachedRawSizeBytes = 0;

function parseTxtPages(raw: string): TxtPage[] {
  const sections = raw.split(/^=== صفحہ (\d+) ===\r?\n/m);
  const pages: TxtPage[] = [];
  for (let i = 1; i < sections.length; i += 2) {
    const pageNum = parseInt(sections[i], 10);
    const text = (sections[i + 1] ?? '').trim();
    if (!Number.isNaN(pageNum)) {
      pages.push({ pageNum, text });
    }
  }
  return pages;
}

export const TxtBookView: React.FC<TxtBookViewProps> = ({ onBackHome }) => {
  const [pages, setPages] = useState<TxtPage[]>(() => cachedTxtPages ?? []);
  const [fileSizeMB, setFileSizeMB] = useState<string>(() =>
    cachedRawSizeBytes ? (cachedRawSizeBytes / (1024 * 1024)).toFixed(1) : '8.0'
  );
  const [loading, setLoading] = useState<boolean>(() => !cachedTxtPages);
  const [error, setError] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [jumpInput, setJumpInput] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (cachedTxtPages) {
      setPages(cachedTxtPages);
      setLoading(false);
      return;
    }
    let active = true;

    async function loadTxtFile() {
      try {
        let res: Response | undefined;
        if (typeof window !== 'undefined' && 'caches' in window) {
          const hit = await caches.match(TXT_FILE_URL);
          if (hit) res = hit;
        }
        if (!res) {
          res = await fetch(TXT_FILE_URL);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          if (typeof window !== 'undefined' && 'caches' in window) {
            const clone = res.clone();
            caches
              .open(TXT_CACHE_NAME)
              .then((c) => c.put(TXT_FILE_URL, clone))
              .catch(() => {});
          }
        }
        const raw = await res.text();
        const parsed = parseTxtPages(raw);
        cachedTxtPages = parsed;
        cachedRawSizeBytes = new Blob([raw]).size;
        if (!active) return;
        setPages(parsed);
        setFileSizeMB((cachedRawSizeBytes / (1024 * 1024)).toFixed(1));
        setLoading(false);
      } catch {
        if (!active) return;
        setError(true);
        setLoading(false);
      }
    }

    void loadTxtFile();
    return () => {
      active = false;
    };
  }, []);

  const searchMatches = useMemo(() => {
    const q = normalizeUrdu(searchQuery.trim());
    if (!q || q.length < 2) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    const hits: { idx: number; pageNum: number; snippet: string }[] = [];
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      const norm = normalizeUrdu(p.text);
      if (terms.every((t) => norm.includes(t))) {
        const firstPos = norm.indexOf(terms[0]);
        const start = Math.max(0, firstPos - 55);
        const end = Math.min(p.text.length, start + 190);
        const snippet =
          (start > 0 ? '... ' : '') +
          p.text.slice(start, end).replace(/\s+/g, ' ').trim() +
          (end < p.text.length ? ' ...' : '');
        hits.push({ idx: i, pageNum: p.pageNum, snippet });
        if (hits.length >= 60) break;
      }
    }
    return hits;
  }, [pages, searchQuery]);

  const activePage = pages[currentIdx];

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (Number.isNaN(num) || pages.length === 0) return;
    const clamped = Math.max(1, Math.min(pages.length, num));
    setCurrentIdx(clamped - 1);
    setJumpInput(String(clamped));
  };

  const goToPageIdx = (idx: number) => {
    if (pages.length === 0) return;
    const clamped = Math.max(0, Math.min(pages.length - 1, idx));
    setCurrentIdx(clamped);
    setJumpInput(String(pages[clamped].pageNum));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPage = () => {
    if (!activePage || !navigator.clipboard) return;
    const txt = `صفحہ ${activePage.pageNum}\n${annotateDifficultWords(activePage.text)}`;
    navigator.clipboard.writeText(txt).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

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
          20jildall.txt · {fileSizeMB} MB
        </span>
      </div>

      {/* Header + Download Bar */}
      <header className="mt-4 rounded-2xl border border-[#E5C158]/35 bg-gradient-to-b from-[#0F264D] to-[#0B1D3D] p-4 sm:p-5 shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>مکمل ۲۰ جلدیں (PDF سے تبدیل شدہ TXT فائل)</span>
            </div>
            <h1 className="mt-1 text-xl sm:text-2xl font-bold text-white leading-[2.0]">
              بہارِ شریعت — مکمل کتاب (20jildall.txt)
            </h1>
            <p className="mt-1 text-xs font-bold text-blue-100/85 leading-[2.1]">
              مکمل ۱,۲۸۱ صفحات سادہ اردو ٹیکسٹ فارمیٹ (.txt) میں محفوظ — آپ یہ فائل ڈاؤنلوڈ بھی کر سکتے ہیں اور ایپ میں بھی پڑھ سکتے ہیں۔
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={TXT_FILE_URL}
            download="20jildall.txt"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E5C158] bg-[#143266] px-4 py-2 text-xs sm:text-sm font-bold text-[#E5C158] shadow-md transition-colors hover:bg-[#1A3F80]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>TXT فائل ڈاؤنلوڈ کریں (20jildall.txt)</span>
          </a>

          {activePage && (
            <button
              type="button"
              onClick={handleCopyPage}
              className="cursor-pointer inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-blue-200/20 bg-[#061124] px-3.5 py-2 text-xs font-bold text-white hover:border-[#E5C158] hover:text-[#E5C158]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
                  <span>صفحہ نقل ہو گیا</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
                  <span>موجودہ صفحہ نقل کریں</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Search inside TXT file */}
        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="اس TXT فائل کے تمام ۱۲۸۱ صفحات میں کوئی لفظ تلاش کریں..."
            className="w-full rounded-xl border border-blue-200/20 bg-[#061124] py-2.5 pr-10 pl-4 text-xs sm:text-sm font-bold text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
          />
        </div>
      </header>

      {/* Search Matches inside TXT */}
      {searchQuery.trim().length >= 2 && (
        <section className="mt-4 rounded-2xl border border-blue-200/20 bg-[#081733] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#E5C158]">
            <span>TXT تلاش کے نتائج ({searchMatches.length}{searchMatches.length === 60 ? '+' : ''})</span>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="cursor-pointer text-blue-200 hover:text-white underline"
            >
              تلاش صاف کریں
            </button>
          </div>
          {searchMatches.length === 0 ? (
            <p className="text-xs font-bold text-blue-100/80">
              اس لفظ کے مطابق کوئی صفحہ نہیں ملا۔
            </p>
          ) : (
            <div className="max-h-64 space-y-2 overflow-y-auto pl-1">
              {searchMatches.map((m) => (
                <button
                  key={m.pageNum}
                  type="button"
                  onClick={() => {
                    goToPageIdx(m.idx);
                    setSearchQuery('');
                  }}
                  className="block w-full cursor-pointer rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-3 text-right hover:border-[#E5C158]"
                >
                  <div className="text-xs font-bold text-[#E5C158] tabular-nums">
                    صفحہ {m.pageNum} کھولیں ←
                  </div>
                  <p className="mt-1 text-xs font-bold text-white leading-[2.1]">
                    {annotateDifficultWords(m.snippet)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {loading && (
        <div className="mt-6 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-10 text-center text-sm font-bold text-blue-100">
          مکمل کتاب کی TXT فائل لوڈ ہو رہی ہے...
        </div>
      )}

      {error && !loading && (
        <div className="mt-6 rounded-xl border border-red-400/30 bg-[#0B1D3D] p-8 text-center text-sm font-bold text-white">
          TXT فائل لوڈ کرنے میں دشواری ہوئی۔ آپ اوپر دیے گئے بٹن سے فائل ڈاؤنلوڈ کر سکتے ہیں۔
        </div>
      )}

      {!loading && !error && activePage && (
        <div className="mt-5 space-y-4">
          {/* Page Jump Bar */}
          <form
            onSubmit={handleJump}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200/15 bg-[#081733] px-4 py-3"
          >
            <span className="text-xs sm:text-sm font-bold text-[#E5C158] tabular-nums">
              صفحہ {activePage.pageNum.toLocaleString('en-US')} از {pages.length.toLocaleString('en-US')}
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="txt-page-jump" className="text-xs font-bold text-blue-100/85">
                صفحہ نمبر:
              </label>
              <input
                id="txt-page-jump"
                type="number"
                min={1}
                max={pages.length}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-20 rounded-lg border border-blue-200/20 bg-[#061124] px-2 py-1 text-center text-xs sm:text-sm font-bold text-white tabular-nums focus:border-[#E5C158] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg border border-[#E5C158]/60 bg-[#102852] px-3 py-1 text-xs font-bold text-[#E5C158] hover:bg-[#17366D]"
              >
                جائیں
              </button>
            </div>
          </form>

          {/* TXT Page Content */}
          <article className="rounded-2xl border border-blue-200/15 bg-[#0B1D3D] p-5 sm:p-6 shadow-lg">
            <div className="whitespace-pre-wrap text-base sm:text-lg font-bold text-white leading-[2.5] text-right">
              {annotateDifficultWords(activePage.text)}
            </div>
          </article>

          {/* Prev / Next Page Controls */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={currentIdx <= 0}
              onClick={() => goToPageIdx(currentIdx - 1)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white disabled:opacity-40 hover:border-[#E5C158] hover:bg-[#102852]"
            >
              <ChevronRight className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
              <span>پچھلا صفحہ</span>
            </button>

            <span className="text-xs font-bold text-blue-100/85 tabular-nums">
              {activePage.pageNum} / {pages.length}
            </span>

            <button
              type="button"
              disabled={currentIdx >= pages.length - 1}
              onClick={() => goToPageIdx(currentIdx + 1)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-blue-200/20 bg-[#0B1D3D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white disabled:opacity-40 hover:border-[#E5C158] hover:bg-[#102852]"
            >
              <span>اگلا صفحہ</span>
              <ChevronLeft className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
