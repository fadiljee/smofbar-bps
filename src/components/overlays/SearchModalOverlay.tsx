import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_ENTRIES_20 } from '../../data/portalData';
import { prefetchPageData } from '../../hooks';
import { PageId, SearchEntryItem } from '../../types';
import { DialogContent, DialogRoot, DialogTitle } from '../ui/dialog';

interface SearchModalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, anchor?: string) => void;
}

export function SearchModalOverlay({
  isOpen,
  onClose,
  onNavigate,
}: SearchModalOverlayProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listboxId = useId();
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? SEARCH_ENTRIES_20.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.keywords.toLowerCase().includes(normalized)
      )
    : SEARCH_ENTRIES_20;

  const midpoint = Math.ceil(filtered.length / 2);
  const columns = [filtered.slice(0, midpoint), filtered.slice(midpoint)];

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1;

  useEffect(() => {
    if (safeActiveIndex >= 0) {
      optionRefs.current[safeActiveIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [safeActiveIndex]);

  const handleSelect = (item: SearchEntryItem) => {
    onNavigate(item.pageId, item.sectionAnchor);
    onClose();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229 && safeActiveIndex >= 0) {
      e.preventDefault();
      handleSelect(filtered[safeActiveIndex]);
    }
  };

  return (
    <DialogRoot open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="top-12 sm:top-20 translate-y-0 max-w-[680px] rounded-[20px] bg-white border border-[#DCE5F0] p-0 shadow-2xl overflow-hidden">
        <DialogTitle className="sr-only">Pencarian SMOFBAR</DialogTitle>
        <div className="flex flex-col gap-3 p-4 sm:p-5 w-full">
          <div className="bg-[#F4F7FB] relative rounded-xl shrink-0 w-full flex items-center justify-between pl-3.5 pr-2 py-1.5 gap-2 border border-[#7A8CA3] focus-within:bg-white focus-within:border-[#0B63CE] focus-within:ring-4 focus-within:ring-[#E8F3FF] transition-colors">
            <Search className="size-4 text-[#0A58CA] shrink-0" aria-hidden="true" />
            <input
              type="search"
              role="combobox"
              aria-expanded={filtered.length > 0}
              aria-controls={listboxId}
              aria-activedescendant={
                safeActiveIndex >= 0 ? `${listboxId}-opt-${filtered[safeActiveIndex].id}` : undefined
              }
              aria-label="Cari halaman atau layanan"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Cari halaman atau layanan"
              className="bg-transparent text-[#0F172A] placeholder:text-[#526075] text-[16px] sm:text-[14px] w-full min-h-10 px-1 focus-visible:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pencarian"
              className="bg-white hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] rounded-xl px-3 min-h-11 sm:min-h-9 shrink-0 inline-flex items-center gap-1 border border-[#DCE5F0] transition-colors"
            >
              <span className="font-mono font-semibold text-[12px] whitespace-nowrap">
                Esc
              </span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#526075] px-0.5">
            <span className="font-medium tabular-nums">
              {filtered.length} hasil tersedia
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px]">
              <kbd className="rounded border border-[#C5D1E0] bg-[#F4F7FB] px-1.5 py-0.5 font-mono text-[12px]">↑↓</kbd>
              <span>Pilih</span>
              <kbd className="rounded border border-[#C5D1E0] bg-[#F4F7FB] px-1.5 py-0.5 font-mono text-[12px]">Enter</kbd>
              <span>Buka</span>
            </span>
          </div>

          <div
            id={listboxId}
            role="listbox"
            aria-label="Hasil pencarian"
            className="h-[min(360px,55dvh)] overflow-y-auto pr-0.5 w-full"
          >
            {filtered.length === 0 ? (
              <div className="py-12 w-full flex flex-col items-center justify-center text-center bg-[#F4F7FB] border border-[#DCE5F0] rounded-xl px-6">
                <p className="font-semibold text-[14px] text-[#0F172A]">
                  Tidak ditemukan layanan untuk &quot;{query}&quot;
                </p>
                <p className="text-[13px] text-[#526075] mt-1">
                  Coba kata kunci seperti Aktivitas, Sakernas, Susenas, MITBAR, atau Evaluasi
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                {columns.map((items, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-2">
                    {items.map((item, idxInCol) => {
                      const flatIdx = colIdx === 0 ? idxInCol : midpoint + idxInCol;
                      const isActive = flatIdx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            optionRefs.current[flatIdx] = el;
                          }}
                          id={`${listboxId}-opt-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => {
                            setActiveIndex(flatIdx);
                            prefetchPageData(item.pageId);
                          }}
                          className={`${
                            isActive
                              ? 'bg-[#E8F3FF] border-[#0B63CE] text-[#0A58CA]'
                              : item.isHighlightSage
                              ? 'bg-[#F4F7FB] border-[#93C5FD] text-[#0F172A] hover:bg-[#E8F3FF]'
                              : 'bg-white border-[#DCE5F0] text-[#0F172A] hover:bg-[#F4F7FB]'
                          } group border rounded-xl w-full min-h-11 px-3 py-2 flex items-center justify-between text-left transition-colors`}
                        >
                          <span className="font-medium text-[13px] truncate">
                            {item.label}
                          </span>
                          <ArrowRight
                            className={`size-4 shrink-0 ml-2 transition-opacity ${
                              isActive
                                ? 'opacity-100 text-[#0A58CA]'
                                : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-[#526075]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </DialogRoot>
  );
}
