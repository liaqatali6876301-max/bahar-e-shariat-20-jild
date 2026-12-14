import React, { useState } from 'react';
import { CheckCircle2, CloudDownload, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import {
  useOfflineBookSync,
  useOnlineStatus,
  usePWAInstall,
} from '../hooks/usePWA';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'unavailable') {
        setShowGuideModal(true);
      }
    } else {
      setShowGuideModal(true);
    }
  };

  const buttonLabel = compact
    ? 'انسٹال'
    : isIOS
    ? 'آئی فون پر انسٹال کریں'
    : 'ایپ انسٹال کریں';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          compact
            ? 'cursor-pointer inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-[#E5C158]/50 bg-[#102852] px-2.5 py-1 text-[11px] font-bold text-[#E5C158] transition-colors hover:bg-[#173870]'
            : 'cursor-pointer inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#E5C158] bg-[#143266] px-4 py-2 text-xs sm:text-sm font-bold text-[#E5C158] shadow-md transition-colors hover:bg-[#1A3F80]'
        }
      >
        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ایپ انسٹال کرنے کا طریقہ"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#E5C158]/40 bg-[#0B1D3D] p-5 text-right shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-blue-200/15 pb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#E5C158]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>موبائل یا کمپیوٹر میں ایپ انسٹال کریں</span>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="بند کریں"
                className="cursor-pointer rounded-lg p-1 text-blue-200/80 hover:bg-[#143266] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-3 space-y-2.5 text-xs font-bold text-white leading-[2.2]">
                <p className="text-blue-100/90">
                  آئی فون یا آئی پیڈ (Safari) میں انسٹال کرنے کے لیے:
                </p>
                <p className="flex items-start gap-2 rounded-xl border border-blue-200/15 bg-[#061124] p-2.5">
                  <Share className="mt-1 h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
                  <span>۱۔ نیچے سفاری بار میں «Share» بٹن دبائیں۔</span>
                </p>
                <p className="rounded-xl border border-blue-200/15 bg-[#061124] p-2.5">
                  ۲۔ فہرست میں نیچے جا کر «Add to Home Screen» پر ٹیپ کریں اور «Add» دبا دیں۔
                </p>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5 text-xs font-bold text-white leading-[2.2]">
                <p className="text-blue-100/90">
                  اینڈرائیڈ یا کروم براؤزر میں انسٹال کرنے کے لیے:
                </p>
                <p className="rounded-xl border border-blue-200/15 bg-[#061124] p-2.5">
                  ۱۔ اگر ایپ کسی پریویو فریم میں کھلی ہو تو پہلے اسے براؤزر کے نئے ٹیب میں کھولیں۔
                </p>
                <p className="rounded-xl border border-blue-200/15 bg-[#061124] p-2.5">
                  ۲۔ کروم کے مینیو (⋮) میں «Install App» یا «Add to Home screen» منتخب کریں — ایپ آپ کے فون کی ہوم اسکرین پر آ جائے گی۔
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-4 w-full cursor-pointer rounded-xl border border-[#E5C158] bg-[#143266] py-2.5 text-xs font-bold text-[#E5C158] hover:bg-[#1A3F80]"
            >
              سمجھ گیا
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineAndInstallStrip: React.FC = () => {
  const { isInstalled } = usePWAInstall();
  const { cachedCount, totalChunks, isComplete, isSyncing, error, syncAllChunks } =
    useOfflineBookSync();
  const isOnline = useOnlineStatus();

  const percent = Math.round((cachedCount / totalChunks) * 100);

  return (
    <section className="px-4 pb-3">
      <div className="rounded-2xl border border-[#E5C158]/25 bg-[#081733] p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            {isComplete ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">
                  مکمل ایپ آف لائن دستیاب ہے ({cachedCount}/{totalChunks} حصے محفوظ)
                </span>
              </>
            ) : (
              <>
                <CloudDownload className="h-4 w-4 shrink-0 text-[#E5C158]" aria-hidden="true" />
                <span>
                  آف لائن استعمال: {cachedCount} از {totalChunks} حصے محفوظ
                </span>
              </>
            )}
          </div>

          {!isInstalled && <PWAInstallButton />}
        </div>

        {!isComplete && (
          <>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#040D1E]">
              <div
                className="h-full bg-[#E5C158] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold text-blue-100/80 leading-[1.9]">
                بغیر انٹرنیٹ تمام ۱۲۵ موضوعات، تقاریر اور سوالنامہ چلانے کے لیے محفوظ کریں۔
              </p>
              <button
                type="button"
                disabled={isSyncing || !isOnline}
                onClick={syncAllChunks}
                className="cursor-pointer inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5C158]/70 bg-[#102852] px-3 py-1 text-xs font-bold text-[#E5C158] hover:bg-[#173870] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap"
              >
                <CloudDownload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isSyncing
                    ? `محفوظ ہو رہا ہے (${cachedCount}/${totalChunks})...`
                    : 'مکمل کتاب آف لائن محفوظ کریں'}
                </span>
              </button>
            </div>
          </>
        )}

        {error && (
          <p className="text-[11px] font-bold text-amber-300 leading-[1.9]">{error}</p>
        )}
      </div>
    </section>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 left-4 z-50 flex items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-600/95 px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>آف لائن موڈ — محفوظ شدہ ڈیٹا استعمال ہو رہا ہے</span>
    </div>
  );
};
