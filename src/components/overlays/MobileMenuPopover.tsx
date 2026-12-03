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
      className={`fixed inset-0 z-50 flex items-start justify-end p-4 pt-[68px] transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/45 backdrop-blur-[2px] opacity-100' : 'bg-black/0 backdrop-blur-none opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Mobile SMOFBAR"
        className={`bg-[#1a454f] border border-[#3a6e7c] rounded-[14px] p-4 w-[320px] max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col gap-1.5 origin-top-right transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:307"
        data-name="Overlay / Mobile Menu Popover (320px)"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#346571] pb-2.5 mb-1">
          <span className="font-fira font-bold text-[10.5px] text-[#e5c158]">
            MENU MOBILE SMOFBAR (12 KANAL)
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu mobile"
            className="bg-[#235c69] hover:bg-[#2b6d7c] text-[#f3f7f6] font-fira font-bold text-[10px] px-3 min-h-[36px] rounded-[6px] flex items-center gap-1 transition-colors"
          >
            <span>TUTUP</span>
            <X aria-hidden="true" className="size-3" />
          </button>
        </div>

        {ORDERED_PAGE_IDS.map((id) => {
          const meta = PAGES_META[id];
          const active = currentPage === id;
          return (
            <button
              type="button"
              key={id}
              aria-current={active ? 'page' : undefined}
              onClick={() => handleSelect(id)}
              className={`${
                active
                  ? 'bg-[#235c69] border border-[#e5c158]/50 text-[#e5c158]'
                  : 'bg-[#1e4f5b] hover:bg-[#235c69] text-[#f3f7f6]'
              } group rounded-[8px] px-3 py-2.5 min-h-[44px] flex items-center justify-between text-left transition-all duration-150`}
            >
              <span className="font-jakarta font-semibold text-[12.5px]">{meta.title}</span>
              <span className="font-fira text-[10px] text-[#b6cdd3] group-hover:text-[#e5c158] flex items-center gap-1">
                <span>{meta.code}</span>
                <ArrowRight aria-hidden="true" className="size-3" />
              </span>
            </button>
          );
        })}

        <div className="border-t border-[#346571] pt-2 mt-1 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => handleSelect('M1')}
            className="bg-[#14363f] hover:bg-[#1e4f5b] border border-[#346571] rounded-[8px] px-3 py-2.5 min-h-[44px] flex items-center justify-between text-left transition-colors"
          >
            <span className="font-fira font-semibold text-[11px] text-[#cadce0]">
              Simulasi Mobile 390px (M1 &amp; M2)
            </span>
            <span className="font-fira font-bold text-[10px] text-[#e5c158] flex items-center gap-1">
              <span>M1</span>
              <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect('00')}
            className="bg-[#14363f] hover:bg-[#1e4f5b] border border-[#346571] rounded-[8px] px-3 py-2.5 min-h-[44px] flex items-center justify-between text-left transition-colors"
          >
            <span className="font-fira font-semibold text-[11px] text-[#cadce0]">
              Peta Situs &amp; Alur Presentasi
            </span>
            <span className="font-fira font-bold text-[10px] text-[#e5c158] flex items-center gap-1">
              <span>00</span>
              <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
