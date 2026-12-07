import React, { useRef, useState } from 'react';
import {
  ArrowRightIcon as ArrowRight,
  MagnifyingGlassIcon as Search,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { SEARCH_ENTRIES_20 } from '../../data/portalData';
import { useAnimatedOverlay } from '../../hooks';
import { PageId, SearchEntryItem } from '../../types';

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
  const inputRef = useRef<HTMLInputElement>(null);

  const { shouldRender, animateIn } = useAnimatedOverlay(isOpen, {
    closeDelayMs: 220,
    onOpen: () => setQuery(''),
    onEntered: () => inputRef.current?.focus(),
  });

  if (!shouldRender) return null;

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

  const handleSelect = (item: SearchEntryItem) => {
    onNavigate(item.pageId, item.sectionAnchor);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center pt-[84px] px-4 transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/45 opacity-100' : 'bg-black/0 opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian SMOFBAR"
        className={`bg-white border border-[#aec3b0] flex flex-col gap-[12px] items-start overflow-clip px-[20px] py-[18px] relative rounded-[22px] shadow-[0px_24px_56px_rgba(15,42,29,0.22)] w-full max-w-[680px] origin-top transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:258"
        data-name="Overlay / Pencarian SMOFBAR"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-[#0f2a1d] relative rounded-full shrink-0 w-full flex items-center justify-between pl-[16px] pr-[10px] py-[8px] gap-3"
          data-node-id="1:259"
        >
          <Search className="size-4 text-[#aec3b0] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Kata kunci pencarian SMOFBAR"
            placeholder="Cari layanan, matriks, struktur, evaluasi, atau survei..."
            className="bg-transparent font-jakarta text-[#e3eed4] placeholder:text-[#aec3b0] text-[14px] w-full focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="bg-[#1d3c2b] hover:bg-[#375534] cursor-pointer rounded-full px-[12px] py-[6px] shrink-0 flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-semibold text-[#e3eed4] text-[10px] whitespace-nowrap">
              ESC
            </span>
            <X className="size-3 text-[#e3eed4]" aria-hidden="true" />
          </button>
        </div>

        <p className="font-fira font-medium text-[#375534] text-[10.5px]">
          INDEKS PENCARIAN ({SEARCH_ENTRIES_20.length} ENTRI) • KLIK UNTUK NAVIGASI
        </p>

        {filtered.length === 0 ? (
          <div className="w-full py-8 text-center bg-[#f5f8f1] border border-[#aec3b0] rounded-[14px]">
            <p className="font-jakarta font-semibold text-[14px] text-[#0f2a1d]">
              Tidak ditemukan layanan dengan kata kunci &quot;{query}&quot;
            </p>
            <p className="font-jakarta text-[12px] text-[#375534] mt-1">
              Coba kata kunci seperti SRIKANDI, SAKTI, Sakernas, Susenas, MITBAR, atau Evaluasi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[8px] w-full max-h-[60vh] overflow-y-auto" data-node-id="1:264">
            {columns.map((items, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[6px]">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`${
                      item.isHighlightSage
                        ? 'bg-[#aec3b0]/45 border-[#6b9071] text-[#0f2a1d] hover:bg-[#aec3b0]/70'
                        : 'bg-[#f5f8f1] border-[#aec3b0] text-[#0f2a1d] hover:bg-[#e3eed4]'
                    } group border rounded-[10px] w-full px-[12px] py-[9px] flex items-center justify-between text-left cursor-pointer transition-colors`}
                  >
                    <span className="font-jakarta font-medium text-[12.5px] truncate">
                      {item.label}
                    </span>
                    <ArrowRight
                      className="size-3.5 opacity-0 group-hover:opacity-100 text-[#375534] transition-opacity shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
