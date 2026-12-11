import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRightIcon as ArrowRight,
  MagnifyingGlassIcon as Search,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { SEARCH_ENTRIES_20 } from '../../data/portalData';
import { prefetchPageData } from '../../hooks';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const isPointerOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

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
    <dialog
      ref={dialogRef}
      aria-label="Pencarian SMOFBAR"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (isOpen) onClose();
      }}
      onPointerDown={(e) => {
        if (!('closedBy' in HTMLDialogElement.prototype)) {
          pressedOutsideRef.current = isPointerOutside(e);
        }
      }}
      onPointerUp={(e) => {
        if (
          !('closedBy' in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isPointerOutside(e)
        ) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="fixed inset-x-0 top-[76px] mx-auto w-[calc(100%-2rem)] max-w-[680px] rounded-[26px] bg-white/84 backdrop-blur-lg ring-1 ring-white/80 p-0 shadow-[0_24px_56px_-12px_rgba(20,20,20,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop:bg-[#1C1C1C]/35 backdrop:backdrop-blur-[2px] overflow-clip"
      data-node-id="1:258"
      data-name="Overlay / Pencarian SMOFBAR"
    >
      <div className="flex flex-col gap-[12px] items-start px-[20px] py-[18px] w-full">
        <div
          className="bg-white/72 relative rounded-full shrink-0 w-full flex items-center justify-between pl-[16px] pr-[10px] py-[8px] gap-3 ring-1 ring-black/10 shadow-[0_6px_18px_-6px_rgba(20,20,20,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]"
          data-node-id="1:259"
        >
          <Search className="size-4 text-[#0A6E61] shrink-0" aria-hidden="true" />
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
            className="bg-transparent font-jakarta text-[#1C1C1C] placeholder:text-[#6B6B6B] text-[14px] w-full rounded-full px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Tutup pencarian"
            className="bg-[#F0F0F0]/90 hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61] cursor-pointer rounded-full px-[12px] py-[6px] min-h-[32px] shrink-0 flex items-center gap-1 ring-1 ring-black/5 transition-colors"
          >
            <span className="font-mono font-semibold text-[10px] whitespace-nowrap">
              ESC
            </span>
            <X className="size-3" aria-hidden="true" />
          </button>
        </div>

        <p className="font-fira font-medium text-[#3D3D3D] text-[10.5px]">
          INDEKS PENCARIAN ({filtered.length} ENTRI) • ↑↓ PILIH • ENTER BUKA • ESC TUTUP
        </p>

        {filtered.length === 0 ? (
          <div className="w-full py-8 text-center bg-[#F5F5F5] border border-[#E6E6E6] rounded-[14px]">
            <p className="font-jakarta font-semibold text-[14px] text-[#1C1C1C]">
              Tidak ditemukan layanan dengan kata kunci &quot;{query}&quot;
            </p>
            <p className="font-jakarta text-[12px] text-[#3D3D3D] mt-1">
              Coba kata kunci seperti SRIKANDI, SAKTI, Sakernas, Susenas, MITBAR, atau Evaluasi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[8px] w-full max-h-[60vh] overflow-y-auto" data-node-id="1:264">
            {columns.map((items, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[6px]">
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
                          ? 'bg-[#DDF1EC] border-[#0A6E61] text-[#0A6E61] ring-1 ring-[#0A6E61]/30'
                          : item.isHighlightSage
                          ? 'bg-[#E6E6E6]/45 border-[#4DB6AC] text-[#1C1C1C] hover:bg-[#E6E6E6]/70'
                          : 'bg-[#F5F5F5] border-[#E6E6E6] text-[#1C1C1C] hover:bg-[#DDF1EC]'
                      } group border rounded-[10px] w-full px-[12px] py-[9px] flex items-center justify-between text-left cursor-pointer transition-colors`}
                    >
                      <span className="font-jakarta font-medium text-[12.5px] truncate">
                        {item.label}
                      </span>
                      <ArrowRight
                        className={`size-3.5 transition-opacity shrink-0 ${
                          isActive
                            ? 'opacity-100 text-[#0A6E61]'
                            : 'opacity-0 group-hover:opacity-100 text-[#3D3D3D]'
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
    </dialog>
  );
}
