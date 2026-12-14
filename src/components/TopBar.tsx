import React from 'react';
import {
  Bookmark,
  BookOpen,
  HelpCircle,
  Info,
  Lightbulb,
  Mic,
  Search,
} from 'lucide-react';
import { PWAInstallButton } from './PWAControls';

interface TopBarProps {
  activeSection: 'home' | 'tashreeh' | 'taqareer' | 'sawalnama' | 'search' | 'about';
  bookmarkCount: number;
  onNavigateHome: () => void;
  onNavigateTashreeh: () => void;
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
  onNavigateAbout,
  onOpenBookmarks,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5C158]/20 bg-[#061124]/95 backdrop-blur-md">
      <div className="flex h-12 items-center justify-between gap-2 px-4">
        <button
          type="button"
          onClick={onNavigateHome}
          className="cursor-pointer whitespace-nowrap shrink-0 text-lg font-bold text-white transition-colors hover:text-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
        >
          بہارِ شریعت ۲۰۲۷
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton compact />

          <button
            type="button"
            onClick={onNavigateAbout}
            className={`cursor-pointer inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap px-2 text-xs font-bold transition-colors ${
              activeSection === 'about'
                ? 'text-[#E5C158] underline underline-offset-4'
                : 'text-blue-100/85 hover:text-[#E5C158]'
            }`}
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>تعارف</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookmarks}
            className="cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#E5C158]/45 bg-[#0B1D3D] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#102852] hover:border-[#E5C158]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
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
  activeSection: 'home' | 'tashreeh' | 'taqareer' | 'sawalnama' | 'search' | 'about';
  onNavigateHome: () => void;
  onNavigateTashreeh: () => void;
  onNavigateTaqareer: () => void;
  onNavigateSawalnama: () => void;
  onNavigateSearch: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  onNavigateHome,
  onNavigateTashreeh,
  onNavigateTaqareer,
  onNavigateSawalnama,
  onNavigateSearch,
}) => {
  return (
    <nav
      aria-label="موبائل نیویگیشن"
      className="fixed bottom-0 inset-x-0 z-40 mx-auto max-w-lg border-t border-[#E5C158]/25 bg-[#061124]/95 backdrop-blur-md"
    >
      <div className="grid h-14 grid-cols-5 items-center">
        <button
          type="button"
          onClick={onNavigateHome}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
            activeSection === 'home' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">موضوعات</span>
        </button>

        <button
          type="button"
          onClick={onNavigateTashreeh}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
            activeSection === 'tashreeh' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">تشریح</span>
        </button>

        <button
          type="button"
          onClick={onNavigateTaqareer}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
            activeSection === 'taqareer' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">تقاریر</span>
        </button>

        <button
          type="button"
          onClick={onNavigateSawalnama}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
            activeSection === 'sawalnama' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">سوالنامہ</span>
        </button>

        <button
          type="button"
          onClick={onNavigateSearch}
          className={`cursor-pointer flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
            activeSection === 'search' ? 'text-[#E5C158]' : 'text-blue-100/80 hover:text-white'
          }`}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">تلاش</span>
        </button>
      </div>
    </nav>
  );
};
