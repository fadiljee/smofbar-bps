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
        className={`bg-white border border-[#E4E1DA] flex flex-col gap-[12px] items-start overflow-clip px-[20px] py-[18px] relative rounded-[22px] shadow-[0px_24px_56px_rgba(20,20,20,0.22)] w-full max-w-[680px] origin-top transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:258"
        data-name="Overlay / Pencarian SMOFBAR"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-[#141414] relative rounded-full shrink-0 w-full flex items-center justify-between pl-[16px] pr-[10px] py-[8px] gap-3"
          data-node-id="1:259"
        >
          <Search className="size-4 text-[#E4E1DA] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Kata kunci pencarian SMOFBAR"
            placeholder="Cari layanan, matriks, struktur, evaluasi, atau survei..."
            className="bg-transparent font-jakarta text-[#EBFA9C] placeholder:text-[#E4E1DA] text-[14px] w-full focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="bg-[#232323] hover:bg-[#6A6A64] cursor-pointer rounded-full px-[12px] py-[6px] shrink-0 flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-semibold text-[#EBFA9C] text-[10px] whitespace-nowrap">
              ESC
            </span>
            <X className="size-3 text-[#EBFA9C]" aria-hidden="true" />
          </button>
        </div>

        <p className="font-fira font-medium text-[#6A6A64] text-[10.5px]">
          INDEKS PENCARIAN ({SEARCH_ENTRIES_20.length} ENTRI) • KLIK UNTUK NAVIGASI
        </p>

        {filtered.length === 0 ? (
          <div className="w-full py-8 text-center bg-[#F6F3EE] border border-[#E4E1DA] rounded-[14px]">
            <p className="font-jakarta font-semibold text-[14px] text-[#141414]">
              Tidak ditemukan layanan dengan kata kunci &quot;{query}&quot;
            </p>
            <p className="font-jakarta text-[12px] text-[#6A6A64] mt-1">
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
                        ? 'bg-[#E4E1DA]/45 border-[#CFCBC2] text-[#141414] hover:bg-[#E4E1DA]/70'
                        : 'bg-[#F6F3EE] border-[#E4E1DA] text-[#141414] hover:bg-[#EBFA9C]'
                    } group border rounded-[10px] w-full px-[12px] py-[9px] flex items-center justify-between text-left cursor-pointer transition-colors`}
                  >
                    <span className="font-jakarta font-medium text-[12.5px] truncate">
                      {item.label}
                    </span>
                    <ArrowRight
                      className="size-3.5 opacity-0 group-hover:opacity-100 text-[#6A6A64] transition-opacity shrink-0"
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
