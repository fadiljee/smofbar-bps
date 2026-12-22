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
      className={`fixed inset-0 z-50 flex items-start justify-end p-4 pt-20 transition-opacity duration-200 ease-out ${
        animateIn ? 'bg-black/40 opacity-100' : 'bg-black/0 opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi SMOFBAR"
        className={`bg-white/82 dark:bg-[#0D1628]/94 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/85 dark:ring-white/12 rounded-[22px] p-4 w-[330px] max-w-[calc(100vw-2rem)] max-h-[82vh] overflow-y-auto shadow-[0_24px_56px_-12px_rgba(15,23,42,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col gap-1.5 origin-top-right transition-[transform,opacity] duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:307"
        data-name="Overlay / Mobile Menu Popover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DCEEFF] dark:border-white/10 pb-2.5 mb-1">
          <span className="font-fira font-semibold text-[10.5px] text-[#334155]">
            NAVIGASI SMOFBAR ({ORDERED_PAGE_IDS.length} KANAL)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#0B63CE] hover:bg-[#084FB0] text-white font-fira font-semibold text-[10px] px-3 py-1.5 rounded-full cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>TUTUP</span>
            <X className="size-3 text-white" aria-hidden="true" />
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
                  ? 'bg-[#0B63CE] text-white dark:bg-[#0D6EFD]/32 dark:text-[#7DD3FC] dark:ring-1 dark:ring-[#60A5FA]/35'
                  : 'bg-white/65 hover:bg-[#E8F3FF]/90 text-[#0F172A] dark:bg-[#17233B]/82 dark:hover:bg-[#132945] dark:text-[#F0F6FC]'
              } group rounded-[12px] min-h-[44px] px-3.5 py-2 flex items-center justify-between text-left cursor-pointer transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{meta.title}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1 ${
                  active ? 'text-[#E6E6E6]' : 'text-[#3D3D3D] group-hover:text-[#1C1C1C]'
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
