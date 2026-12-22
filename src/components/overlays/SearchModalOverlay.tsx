import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Search,
  X,
} from 'lucide-react';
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
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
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
    } else if (e.key === 'Enter' && safeActiveIndex >= 0) {
      e.preventDefault();
      handleSelect(filtered[safeActiveIndex]);
    }
  };

  return (
    <DialogRoot open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="top-20 translate-y-0 max-w-[680px] rounded-[24px] bg-white/84 dark:bg-[#0D1628]/94 backdrop-blur-2xl backdrop-saturate-150 border-0 ring-1 ring-white/85 dark:ring-white/12 p-0 shadow-[0_24px_60px_-12px_rgba(15,23,42,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden"
        data-node-id="1:258"
        data-name="Overlay / Pencarian SMOFBAR"
      >
        <DialogTitle className="sr-only">Pencarian SMOFBAR</DialogTitle>
        <div className="flex flex-col gap-3 p-4 sm:p-5 w-full">
          <div
            className="bg-white/75 dark:bg-[#17233B] relative rounded-xl shrink-0 w-full flex items-center justify-between pl-3.5 pr-2 py-1.5 gap-2.5 ring-1 ring-black/8 dark:ring-white/10 focus-within:bg-white dark:focus-within:bg-[#1D2C49] focus-within:ring-2 focus-within:ring-[#0B63CE] dark:focus-within:ring-[#60A5FA] transition-colors"
            data-node-id="1:259"
          >
            <Search className="size-4 text-[#0A58CA] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              aria-label="Kata kunci pencarian SMOFBAR"
              placeholder="Cari layanan, matriks, struktur, evaluasi, atau survei..."
              className="bg-transparent text-[#1C1C1C] placeholder:text-[#6B6B6B] text-[14px] w-full h-9 px-1 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pencarian"
              className="bg-white hover:bg-[#E8F3FF] text-[#526075] hover:text-[#0A58CA] cursor-pointer rounded-full px-2.5 h-8 shrink-0 flex items-center gap-1 ring-1 ring-black/8 transition-colors"
            >
              <span className="font-mono font-semibold text-[10.5px] whitespace-nowrap">
                Esc
              </span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#6B6B6B] px-0.5">
            <span className="font-medium tabular-nums">
              Indeks pencarian ({filtered.length} entri)
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px]">
              <kbd className="rounded border border-[#E0E0E0] bg-[#FAFAFA] px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd>
              <span>Pilih</span>
              <kbd className="rounded border border-[#E0E0E0] bg-[#FAFAFA] px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd>
              <span>Buka</span>
            </span>
          </div>

          <div className="h-[360px] max-h-[55vh] overflow-y-auto pr-0.5 w-full" data-node-id="1:264">
            {filtered.length === 0 ? (
              <div className="h-full w-full flex flex-col items-center justify-center text-center bg-[#FAFAFA] border border-[#E6E6E6] rounded-xl px-6">
                <p className="font-semibold text-[14px] text-[#1C1C1C]">
                  Tidak ditemukan layanan dengan kata kunci &quot;{query}&quot;
                </p>
                <p className="text-[12.5px] text-[#595959] mt-1">
                  Coba kata kunci seperti SRIKANDI, SAKTI, Sakernas, Susenas, MITBAR, atau Evaluasi.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                {columns.map((items, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-1.5">
                    {items.map((item, idxInCol) => {
                      const flatIdx = colIdx === 0 ? idxInCol : midpoint + idxInCol;
                      const isActive = flatIdx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => {
                            setActiveIndex(flatIdx);
                            prefetchPageData(item.pageId);
                          }}
                          className={`${
                            isActive
                              ? 'bg-[#E8F3FF] border-[#0B63CE] text-[#0A58CA] ring-1 ring-[#0B63CE]/25 dark:bg-[#132945] dark:border-[#60A5FA] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/30'
                              : item.isHighlightSage
                              ? 'bg-[#F0F6FE]/90 border-[#93C5FD] text-[#0F172A] hover:bg-[#E8F3FF]/85 dark:bg-[#122644]/85 dark:border-[#60A5FA]/35 dark:text-[#F0F6FC] dark:hover:bg-[#173257]'
                              : 'bg-white/65 border-black/8 text-[#0F172A] hover:bg-white/95 dark:bg-[#17233B]/85 dark:border-white/10 dark:text-[#F0F6FC] dark:hover:bg-[#1D2C49]'
                          } group border rounded-xl w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pointer transition-colors`}
                        >
                          <span className="font-medium text-[12.5px] truncate">
                            {item.label}
                          </span>
                          <ArrowRight
                            className={`size-3.5 transition-opacity shrink-0 ${
                              isActive
                                ? 'opacity-100 text-[#0A58CA]'
                                : 'opacity-0 group-hover:opacity-100 text-[#525252]'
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
