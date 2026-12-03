import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_ENTRIES_20 } from '../data/portalData';
import { PageId, SearchEntryItem } from '../types/smofbar';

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
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animateIn, setAnimateIn] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setShouldRender(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimateIn(true);
          inputRef.current?.focus();
        });
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setAnimateIn(false);
      const timer = setTimeout(() => setShouldRender(false), 220);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? SEARCH_ENTRIES_20.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.keywords.toLowerCase().includes(normalized)
      )
    : SEARCH_ENTRIES_20;

  const colLeft = normalized
    ? filtered.slice(0, Math.ceil(filtered.length / 2))
    : SEARCH_ENTRIES_20.slice(0, 8);
  const colRight = normalized
    ? filtered.slice(Math.ceil(filtered.length / 2))
    : SEARCH_ENTRIES_20.slice(8, 16);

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
        className={`bg-white border border-[#d6e0de] flex flex-col gap-[12px] items-start overflow-clip px-[21px] py-[19px] relative rounded-[16px] shadow-[0px_22px_48px_0px_rgba(0,0,0,0.32)] w-full max-w-[680px] origin-top transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
        data-node-id="1:258"
        data-name="Overlay / Pencarian SMOFBAR (20 Entri)"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-[#0c343d] relative rounded-[10px] shrink-0 w-full flex items-center justify-between pl-[14px] pr-[12px] py-[10px] gap-3"
          data-node-id="1:259"
        >
          <Search className="size-4 text-[#facc15] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari di SMOFBAR (Matriks, Struktur, Evaluasi, Potret, Survei)..."
            className="bg-transparent font-jakarta text-[#f8faf9] placeholder:text-[#c2d8dc] text-[14px] w-full focus:outline-none"
          />
          <button
            onClick={onClose}
            className="bg-[#134f5c] hover:bg-[#195f6f] cursor-pointer rounded-[6px] px-[10px] py-[5px] shrink-0 flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-bold text-[#facc15] text-[10px] whitespace-nowrap">
              ESC TUTUP
            </span>
            <X className="size-3 text-[#facc15]" />
          </button>
        </div>

        <p className="font-fira font-bold text-[#546a70] text-[10px]">
          INDEKS PENCARIAN INSTAN (16 ENTRI TERINDEKS) - KLIK UNTUK NAVIGASI
        </p>

        {filtered.length === 0 ? (
          <div className="w-full py-8 text-center bg-[#f7f9f8] border border-[#e2eae8] rounded-[10px]">
            <p className="font-jakarta font-semibold text-[14px] text-[#0e1d21]">
              Tidak ditemukan layanan dengan kata kunci "{query}"
            </p>
            <p className="font-jakarta text-[12px] text-[#546a70] mt-1">
              Coba kata kunci seperti SRIKANDI, SAKTI, Sakernas, Susenas, MITBAR, atau Evaluasi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] w-full" data-node-id="1:264">
            <div className="flex flex-col gap-[5px]">
              {colLeft.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  className={`${
                    item.isHighlightSage
                      ? 'bg-[#e7f0e4] border-[#c5d9bf] text-[#0c343d] hover:bg-[#dbe8d7]'
                      : 'bg-[#f7f9f8] border-[#e2eae8] text-[#0e1d21] hover:bg-[#eef3f1]'
                  } group border rounded-[6px] w-full px-[11px] py-[8px] flex items-center justify-between text-left cursor-pointer transition-all duration-150 hover:translate-x-0.5`}
                >
                  <span className="font-jakarta font-semibold text-[12px] truncate">
                    {item.label}
                  </span>
                  <ArrowRight className="size-3 opacity-0 group-hover:opacity-100 text-[#134f5c] transition-opacity shrink-0" />
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-[5px]">
              {colRight.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  className={`${
                    item.isHighlightSage
                      ? 'bg-[#e7f0e4] border-[#c5d9bf] text-[#0c343d] hover:bg-[#dbe8d7]'
                      : 'bg-[#f7f9f8] border-[#e2eae8] text-[#0e1d21] hover:bg-[#eef3f1]'
                  } group border rounded-[6px] w-full px-[11px] py-[8px] flex items-center justify-between text-left cursor-pointer transition-all duration-150 hover:translate-x-0.5`}
                >
                  <span className="font-jakarta font-semibold text-[12px] truncate">
                    {item.label}
                  </span>
                  <ArrowRight className="size-3 opacity-0 group-hover:opacity-100 text-[#134f5c] transition-opacity shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
