import React, { useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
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
        animateIn ? 'bg-black/45 backdrop-blur-[2px] opacity-100' : 'bg-black/0 backdrop-blur-none opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian SMOFBAR"
        className={`bg-[#fbfcfc] border border-[#d2ddda] flex flex-col gap-[12px] items-start overflow-clip px-[21px] py-[19px] relative rounded-[16px] shadow-[0px_22px_48px_0px_rgba(0,0,0,0.24)] w-full max-w-[680px] origin-top transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
        data-node-id="1:258"
        data-name="Overlay / Pencarian SMOFBAR (20 Entri)"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-[#1a454f] relative rounded-[10px] shrink-0 w-full flex items-center justify-between pl-[14px] pr-[12px] py-[10px] gap-3 focus-within:ring-2 focus-within:ring-[#e5c158]"
          data-node-id="1:259"
        >
          <Search aria-hidden="true" className="size-4 text-[#e5c158] shrink-0" />
          <label htmlFor="smofbar-search-input" className="visually-hidden">
            Cari layanan di SMOFBAR
          </label>
          <input
            id="smofbar-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari di SMOFBAR (Matriks, Struktur, Evaluasi, Potret, Survei)..."
            className="bg-transparent font-jakarta text-[#f3f7f6] placeholder:text-[#cadce0] text-[14px] w-full focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="bg-[#235c69] hover:bg-[#2b6d7c] rounded-[6px] px-[10px] py-[6px] shrink-0 flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-bold text-[#e5c158] text-[10px] whitespace-nowrap">
              ESC TUTUP
            </span>
            <X aria-hidden="true" className="size-3 text-[#e5c158]" />
          </button>
        </div>

        <p className="font-fira font-bold text-[#566c72] text-[10px]">
          INDEKS PENCARIAN INSTAN ({SEARCH_ENTRIES_20.length} ENTRI TERINDEKS) - KLIK UNTUK NAVIGASI
        </p>

        {filtered.length === 0 ? (
          <div className="w-full py-8 text-center bg-[#f4f7f6] border border-[#dce6e3] rounded-[10px]">
            <p className="font-jakarta font-semibold text-[14px] text-[#1e2f34]">
              Tidak ditemukan layanan dengan kata kunci &quot;{query}&quot;
            </p>
            <p className="font-jakarta text-[12px] text-[#566c72] mt-1">
              Coba kata kunci seperti SRIKANDI, SAKTI, Sakernas, Susenas, MITBAR, atau Evaluasi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] w-full" data-node-id="1:264">
            {columns.map((items, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[5px]">
                {items.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={`${
                      item.isHighlightSage
                        ? 'bg-[#e6efe8] border-[#c5d7ca] text-[#1a454f] hover:bg-[#dbe7de]'
                        : 'bg-[#f4f7f6] border-[#dce6e3] text-[#1e2f34] hover:bg-[#eaf0ee]'
                    } group border rounded-[6px] w-full px-[11px] py-[9px] flex items-center justify-between text-left transition-all duration-150 hover:translate-x-0.5`}
                  >
                    <span className="font-jakarta font-semibold text-[12px] truncate">
                      {item.label}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-3 opacity-0 group-hover:opacity-100 text-[#235c69] transition-opacity shrink-0" />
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
