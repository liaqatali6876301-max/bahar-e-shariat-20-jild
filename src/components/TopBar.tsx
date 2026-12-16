import React from 'react';
import {
  Bookmark,
  BookOpen,
  FileText,
  HelpCircle,
  Info,
  Mic,
  Search,
} from 'lucide-react';
import { PWAInstallButton } from './PWAControls';

interface TopBarProps {
  activeSection: 'home' | 'txtbook' | 'taqareer' | 'sawalnama' | 'search' | 'about';
  bookmarkCount: number;
  onNavigateHome: () => void;
  onNavigateTxtBook: () => void;
  onNavigateTaqareer: () => void;
  onNavigateSawalnama: () => void;
  onNavigateSearch: () => void;
  onNavigateAbout: () => void;
  onOpenBookmarks: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  bookmarkCount,
  onNavigateHome,
  onNavigateTxtBook,
  onNavigateAbout,
  onOpenBookmarks,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5C158]/25 bg-[#061124]/95 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 px-3 py-2">
        <button
          type="button"
          onClick={onNavigateHome}
          className="cursor-pointer shrink-0 py-0.5 text-sm sm:text-base font-bold leading-[1.8] text-white transition-colors hover:text-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
        >
          بہارِ شریعت ۲۰۲۷
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onNavigateTxtBook}
            title="مکمل کتاب (20jildall.txt) پڑھیں یا ڈاؤنلوڈ کریں"
            className={`cursor-pointer inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
              activeSection === 'txtbook'
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-[#E5C158]/45 bg-[#0B1D3D] text-[#E5C158] hover:bg-[#102852] hover:border-[#E5C158]'
            }`}
          >
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>کتاب TXT</span>
          </button>

          <PWAInstallButton compact />

          <button
            type="button"
            onClick={onNavigateAbout}
            className={`cursor-pointer inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
              activeSection === 'about'
                ? 'border-[#E5C158] bg-[#143266] text-[#E5C158]'
                : 'border-blue-200/20 bg-[#0B1D3D] text-blue-100 hover:border-[#E5C158]/60 hover:text-[#E5C158]'
            }`}
          >
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>تعارف</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookmarks}
            className="cursor-pointer inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E5C158]/45 bg-[#0B1D3D] px-2 py-1 text-[11px] font-bold leading-[1.6] text-white transition-colors hover:bg-[#102852] hover:border-[#E5C158]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#E5C158] shrink-0" aria-hidden="true" />
            <span>محفوظ</span>
            {bookmarkCount > 0 && (
              <span className="tabular-nums text-[#E5C158]">({bookmarkCount})</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

interface MobileBottomNavProps {
  activeSection: 'home' | 'txtbook' | 'taqareer' | 'sawalnama' | 'search' | 'about';
  onNavigateHome: () => void;
  onNavigateTaqareer: () => void;
  onNavigateSawalnama: () => void;
  onNavigateSearch: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  onNavigateHome,
  onNavigateTaqareer,
  onNavigateSawalnama,
  onNavigateSearch,
}) => {
  return (
    <nav
      aria-label="موبائل نیویگیشن"
      className="fixed bottom-0 inset-x-0 z-40 mx-auto max-w-lg border-t border-[#E5C158]/25 bg-[#061124]/95 backdrop-blur-md"
    >
      <div className="grid min-h-[60px] grid-cols-4 items-center py-1">
        <button
          type="button"
          onClick={onNavigateHome}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
            activeSection === 'home' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>موضوعات</span>
        </button>

        <button
          type="button"
          onClick={onNavigateTaqareer}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
            activeSection === 'taqareer' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>تقاریر</span>
        </button>

        <button
          type="button"
          onClick={onNavigateSawalnama}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
            activeSection === 'sawalnama' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>سوالنامہ</span>
        </button>

        <button
          type="button"
          onClick={onNavigateSearch}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold leading-[1.6] transition-colors ${
            activeSection === 'search' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>تلاش</span>
        </button>
      </div>
    </nav>
  );
};
