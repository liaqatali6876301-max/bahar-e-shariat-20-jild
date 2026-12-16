import React, { useEffect, useMemo, useState } from 'react';
import { FileDown, Search } from 'lucide-react';
import {
  ALL_TOPICS,
  TopicTabKey,
} from './data/topicsManifest';
import { MobileBottomNav, TopBar } from './components/TopBar';
import { TopicMasterList } from './components/TopicMasterList';
import { BookmarkItem, TopicDetailView } from './components/TopicDetailView';
import { TaqareerView } from './components/TaqareerView';
import { SawalnamaView } from './components/SawalnamaView';
import { SearchResultsView } from './components/SearchResultsView';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { AboutBookView } from './components/AboutBookView';
import { TxtBookView } from './components/TxtBookView';
import { PdfBookView } from './components/PdfBookView';
import { OfflineAndInstallStrip, OfflineIndicator } from './components/PWAControls';

const BOOKMARKS_STORAGE_KEY = 'bahar_shariat_topic_bookmarks_v2';

export default function App() {
  const [view, setView] = useState<
    'home' | 'txtbook' | 'pdfbook' | 'taqareer' | 'sawalnama' | 'topic' | 'search' | 'about'
  >('home');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(ALL_TOPICS[0].id);
  const [selectedTab, setSelectedTab] = useState<TopicTabKey>('overview');
  const [selectedPageJump, setSelectedPageJump] = useState<number | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (b): b is BookmarkItem =>
          Boolean(b && typeof b.id === 'string' && typeof b.topicId === 'string')
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookmarks]);

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.id)),
    [bookmarks]
  );

  const selectedTopic = useMemo(
    () => ALL_TOPICS.find((t) => t.id === selectedTopicId) ?? ALL_TOPICS[0],
    [selectedTopicId]
  );

  const handleOpenTopic = (
    topicId: string,
    tab: TopicTabKey = 'overview',
    jumpToPage?: number
  ) => {
    setSelectedTopicId(topicId);
    setSelectedTab(tab);
    setSelectedPageJump(jumpToPage);
    setView('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      if (exists) {
        return prev.filter((b) => b.id !== item.id);
      }
      return [item, ...prev];
    });
  };

  const handleRemoveBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleHomeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeNavSection: 'home' | 'txtbook' | 'taqareer' | 'sawalnama' | 'search' | 'about' =
    view === 'txtbook'
      ? 'txtbook'
      : view === 'taqareer'
      ? 'taqareer'
      : view === 'sawalnama'
      ? 'sawalnama'
      : view === 'search'
      ? 'search'
      : view === 'about'
      ? 'about'
      : 'home';

  return (
    <div className="min-h-screen bg-[#020814] text-white font-nastaliq">
      {/* Dedicated Mobile Display Shell */}
      <div className="mx-auto flex min-h-screen max-w-lg flex-col overflow-x-hidden bg-gradient-to-b from-[#040D1E] via-[#061124] to-[#050E20] sm:border-x sm:border-[#E5C158]/20 sm:shadow-2xl pb-20">
        <TopBar
          activeSection={activeNavSection}
          bookmarkCount={bookmarks.length}
          onNavigateHome={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateTxtBook={() => {
            setView('txtbook');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateTaqareer={() => {
            setView('taqareer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSawalnama={() => {
            setView('sawalnama');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSearch={() => {
            setView('search');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateAbout={() => {
            setView('about');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenBookmarks={() => setIsBookmarksOpen(true)}
        />

        <main className="flex-1 min-w-0">
          {view === 'home' && (
            <>
              {/* Main Page Header: بہارِ شریعت ۲۰۲۷ with PDF File access on the left */}
              <section className="px-4 pt-5 pb-4">
                <div className="rounded-2xl border border-[#E5C158]/30 bg-gradient-to-b from-[#0C2044] to-[#081733] px-4 py-5 text-center shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="hidden sm:inline-block sm:w-[78px] shrink-0" aria-hidden="true" />
                    <h1 className="flex-1 text-center text-xl sm:text-3xl font-bold text-[#E5C158] leading-[2.0] text-balance">
                      بہارِ شریعت ۲۰۲۷
                    </h1>
                    <button
                      type="button"
                      onClick={() => {
                        setView('pdfbook');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      title="مکمل کتاب (20jildall.pdf) دیکھیں یا ڈاؤنلوڈ کریں"
                      className="cursor-pointer shrink-0 inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E5C158]/50 bg-[#0B1D3D] px-2.5 py-1 text-[11px] font-bold leading-[1.6] text-[#E5C158] transition-colors hover:border-[#E5C158] hover:bg-[#143266]"
                    >
                      <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>کتاب PDF</span>
                    </button>
                  </div>

                  {/* Compact «کیا فرماتے ہیں علمائے کرام» Search Bar */}
                  <form onSubmit={handleHomeSearchSubmit} className="mt-4 text-right">
                    <label
                      htmlFor="kya-farmate-search"
                      className="mb-1.5 block text-xs font-bold leading-[1.85] text-blue-100/90"
                    >
                      کیا فرماتے ہیں علمائے کرام؟
                    </label>
                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5C158]"
                        aria-hidden="true"
                      />
                      <input
                        id="kya-farmate-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="شرعی مسئلہ یا سوال لکھیں..."
                        className="w-full rounded-xl border border-[#E5C158]/35 bg-[#061124] py-2.5 pr-9 pl-20 text-xs sm:text-sm font-bold leading-[1.9] text-white placeholder:text-blue-200/60 focus:border-[#E5C158] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer absolute left-1.5 top-1/2 -translate-y-1/2 rounded-lg border border-[#E5C158] bg-[#143266] px-3 py-1 text-xs font-bold leading-[1.6] text-[#E5C158] hover:bg-[#1A3F80]"
                      >
                        تلاش
                      </button>
                    </div>
                  </form>
                </div>
              </section>

              <OfflineAndInstallStrip />

              {/* Top-to-Bottom List of All 125 Standalone Topics */}
              <TopicMasterList
                topics={ALL_TOPICS}
                onSelectTopic={(topicId, tab) => handleOpenTopic(topicId, tab)}
                onOpenTaqareer={() => {
                  setView('taqareer');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenSawalnama={() => {
                  setView('sawalnama');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenPdfBook={() => {
                  setView('pdfbook');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTxtBook={() => {
                  setView('txtbook');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </>
          )}

          {view === 'taqareer' && (
            <TaqareerView
              topics={ALL_TOPICS}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onOpenTopicFull={(topicId) => handleOpenTopic(topicId, 'overview')}
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'sawalnama' && (
            <SawalnamaView
              topics={ALL_TOPICS}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onOpenTopicPage={(topicId, pg) =>
                handleOpenTopic(topicId, 'fulltext', pg)
              }
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'topic' && (
            <TopicDetailView
              key={`${selectedTopic.id}-${selectedTab}-${selectedPageJump ?? 'top'}`}
              topic={selectedTopic}
              initialTab={selectedTab}
              initialPage={selectedPageJump}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectTopic={(topicId, tab) => handleOpenTopic(topicId, tab)}
            />
          )}

          {view === 'search' && (
            <SearchResultsView
              topics={ALL_TOPICS}
              query={searchQuery}
              onQueryChange={setSearchQuery}
              onSelectResult={(topicId, tab, pageJump) =>
                handleOpenTopic(topicId, tab, pageJump)
              }
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'about' && (
            <AboutBookView
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'txtbook' && (
            <TxtBookView
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'pdfbook' && (
            <PdfBookView
              onBackHome={() => {
                setView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTxtBook={() => {
                setView('txtbook');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </main>

        <MobileBottomNav
          activeSection={activeNavSection}
          onNavigateHome={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateTaqareer={() => {
            setView('taqareer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSawalnama={() => {
            setView('sawalnama');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateSearch={() => {
            setView('search');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <BookmarksDrawer
          isOpen={isBookmarksOpen}
          bookmarks={bookmarks}
          onClose={() => setIsBookmarksOpen(false)}
          onRemoveBookmark={handleRemoveBookmark}
          onOpenBookmark={(topicId, tab) => handleOpenTopic(topicId, tab)}
        />

        <OfflineIndicator />
      </div>
    </div>
  );
}
