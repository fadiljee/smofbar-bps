import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../../data/portalData';
import { useAnimatedOverlay } from '../../hooks';
import { PageId } from '../../types';

interface MobileMenuPopoverProps {
  isOpen: boolean;
  currentPage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function MobileMenuPopover({
  isOpen,
  currentPage,
  onClose,
  onNavigate,
}: MobileMenuPopoverProps) {
  const { shouldRender, animateIn } = useAnimatedOverlay(isOpen, { closeDelayMs: 240 });

  if (!shouldRender) return null;

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-end p-4 pt-[78px] transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/40 opacity-100' : 'bg-black/0 opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi SMOFBAR"
        className={`bg-white border border-[#e4e3de] rounded-[20px] p-4 w-[330px] max-w-[calc(100vw-2rem)] max-h-[82vh] overflow-y-auto shadow-[0px_24px_56px_rgba(17,18,16,0.2)] flex flex-col gap-1.5 origin-top-right transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:307"
        data-name="Overlay / Mobile Menu Popover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#efeee9] pb-2.5 mb-1">
          <span className="font-fira font-semibold text-[10.5px] text-[#5a5c55]">
            NAVIGASI SMOFBAR ({ORDERED_PAGE_IDS.length} KANAL)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#111210] hover:bg-[#262823] text-white font-fira font-semibold text-[10px] px-3 py-1.5 rounded-full cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>TUTUP</span>
            <X className="size-3 text-[#c8f135]" aria-hidden="true" />
          </button>
        </div>

        {ORDERED_PAGE_IDS.map((id) => {
          const meta = PAGES_META[id];
          const active = currentPage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`${
                active
                  ? 'bg-[#111210] text-white'
                  : 'bg-[#f6f5f2] hover:bg-[#efeee9] text-[#111210]'
              } group rounded-[12px] min-h-[44px] px-3.5 py-2 flex items-center justify-between text-left cursor-pointer transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{meta.title}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1 ${
                  active ? 'text-[#c8f135]' : 'text-[#5a5c55] group-hover:text-[#111210]'
                }`}
              >
                <span>{meta.code}</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
            </button>
          );
        })}

        <div className="border-t border-[#efeee9] pt-2 mt-1 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => handleSelect('00')}
            className="bg-[#c8f135] hover:bg-[#d4f755] rounded-[12px] min-h-[44px] px-3.5 py-2 flex items-center justify-between text-left cursor-pointer transition-colors"
          >
            <span className="font-jakarta font-semibold text-[12.5px] text-[#111210]">
              Peta Situs &amp; Alur Presentasi
            </span>
            <span className="font-fira font-bold text-[10px] text-[#111210] flex items-center gap-1">
              <span>00</span>
              <ArrowRight className="size-3" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
