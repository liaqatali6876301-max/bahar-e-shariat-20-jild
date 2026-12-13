import React from 'react';
import { Bookmark, ChevronLeft, Trash2, X } from 'lucide-react';
import { TOPIC_TAB_LABELS, TopicTabKey } from '../data/topicsManifest';
import { BookmarkItem } from './TopicDetailView';

interface BookmarksDrawerProps {
  isOpen: boolean;
  bookmarks: BookmarkItem[];
  onClose: () => void;
  onRemoveBookmark: (id: string) => void;
  onOpenBookmark: (topicId: string, tab: TopicTabKey) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  bookmarks,
  onClose,
  onRemoveBookmark,
  onOpenBookmark,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="محفوظ مطالعہ"
    >
      <div className="flex h-full w-full max-w-md flex-col border-r border-blue-200/20 bg-[#061124] shadow-2xl">
        <div className="flex items-center justify-between border-b border-blue-200/15 px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <Bookmark className="h-5 w-5 text-[#E5C158]" aria-hidden="true" />
            <span>محفوظ مطالعہ</span>
            <span className="tabular-nums text-sm text-[#E5C158]">({bookmarks.length})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-blue-200/20 bg-[#0B1D3D] p-2 text-white hover:bg-[#102852]"
            aria-label="بند کریں"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {bookmarks.length === 0 ? (
            <div className="mt-12 rounded-xl border border-blue-200/15 bg-[#0B1D3D] p-6 text-center">
              <p className="text-base font-bold text-white">
                ابھی کوئی مضمون محفوظ نہیں کیا گیا۔
              </p>
              <p className="mt-2 text-sm font-bold text-blue-100/80 leading-[2.2]">
                کسی بھی موضوع میں جا کر آیات، احادیث، عقائد، مسائل یا واقعات کو «محفوظ کریں» بٹن سے یہاں شامل کر سکتے ہیں۔
              </p>
            </div>
          ) : (
            <div className="divide-y divide-blue-200/15">
              {bookmarks.map((item) => (
                <div key={item.id} className="py-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#E5C158]">
                    <span>
                      {item.topicTitle || 'موضوع'} ·{' '}
                      {TOPIC_TAB_LABELS[item.tab] || 'مطالعہ'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(item.id)}
                      className="cursor-pointer inline-flex items-center gap-1 text-blue-200/80 hover:text-white"
                      aria-label="حذف کریں"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ہٹائیں</span>
                    </button>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm font-bold text-blue-100/85 line-clamp-2 leading-[2.2]">
                    {item.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenBookmark(item.topicId || 't-001', item.tab || 'overview');
                      onClose();
                    }}
                    className="cursor-pointer mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#E5C158] hover:underline"
                  >
                    <span>موضوع میں کھولیں</span>
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
