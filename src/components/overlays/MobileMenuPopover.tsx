import React from 'react';
import { ArrowRightIcon as ArrowRight, XMarkIcon as X } from '@heroicons/react/24/outline';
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
        className={`bg-white border border-[#aec3b0] rounded-[20px] p-4 w-[330px] max-w-[calc(100vw-2rem)] max-h-[82vh] overflow-y-auto shadow-[0px_24px_56px_rgba(15,42,29,0.2)] flex flex-col gap-1.5 origin-top-right transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:307"
        data-name="Overlay / Mobile Menu Popover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e3eed4] pb-2.5 mb-1">
          <span className="font-fira font-semibold text-[10.5px] text-[#375534]">
            NAVIGASI SMOFBAR ({ORDERED_PAGE_IDS.length} KANAL)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#0f2a1d] hover:bg-[#375534] text-[#e3eed4] font-fira font-semibold text-[10px] px-3 py-1.5 rounded-full cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>TUTUP</span>
            <X className="size-3 text-[#aec3b0]" aria-hidden="true" />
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
                  ? 'bg-[#0f2a1d] text-[#e3eed4]'
                  : 'bg-[#f5f8f1] hover:bg-[#e3eed4] text-[#0f2a1d]'
              } group rounded-[12px] min-h-[44px] px-3.5 py-2 flex items-center justify-between text-left cursor-pointer transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{meta.title}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1 ${
                  active ? 'text-[#aec3b0]' : 'text-[#375534] group-hover:text-[#0f2a1d]'
                }`}
              >
                <span>{meta.code}</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
