import React from 'react';
import { ArrowRightIcon as ArrowRight, XMarkIcon as X } from '@heroicons/react/24/outline';
import { MORE_MENU_ITEMS } from '../../data/portalData';
import { useAnimatedOverlay } from '../../hooks';
import { PageId } from '../../types';

interface MoreMenuOverlayProps {
  isOpen: boolean;
  currentPage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function MoreMenuOverlay({
  isOpen,
  currentPage,
  onClose,
  onNavigate,
}: MoreMenuOverlayProps) {
  const { shouldRender, animateIn } = useAnimatedOverlay(isOpen, { closeDelayMs: 240 });

  if (!shouldRender) return null;

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-end pt-[78px] pr-4 sm:pr-8 lg:pr-[72px] transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/30 opacity-100' : 'bg-black/0 opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Lainnya"
        className={`bg-white border border-[#E4E1DA] flex flex-col gap-[6px] items-start overflow-clip p-[16px] relative rounded-[20px] shadow-[0px_20px_48px_rgba(20,20,20,0.16)] w-[350px] max-w-[calc(100vw-2rem)] origin-top-right transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:217"
        data-name="Overlay / Menu More"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#EBFA9C] relative shrink-0 w-full pb-[10px] mb-1 px-[4px] flex items-center justify-between">
          <p className="font-fira font-semibold text-[#6A6A64] text-[10.5px] tracking-wide">
            MENU LAINNYA • {MORE_MENU_ITEMS.length} KANAL
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu lainnya"
            className="bg-[#F6F3EE] hover:bg-[#EBFA9C] border border-[#E4E1DA] cursor-pointer rounded-full px-[10px] py-[4px] flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-semibold text-[#141414] text-[10px]">ESC</span>
            <X className="size-3 text-[#6A6A64]" aria-hidden="true" />
          </button>
        </div>

        {MORE_MENU_ITEMS.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`${
                active
                  ? 'bg-[#141414] text-[#EBFA9C]'
                  : 'bg-[#F6F3EE] hover:bg-[#EBFA9C] text-[#141414]'
              } group cursor-pointer rounded-[12px] w-full px-[12px] py-[9.5px] flex items-center justify-between text-left transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{item.label}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1.5 ${
                  active ? 'text-[#E4E1DA]' : 'text-[#6A6A64] group-hover:text-[#141414]'
                }`}
              >
                <span>{item.code}</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => handleSelect('14')}
          className={`${
            currentPage === '14'
              ? 'bg-[#141414] text-[#E4E1DA]'
              : 'bg-[#E4E1DA] hover:bg-[#CFCBC2] text-[#141414] hover:text-white'
          } cursor-pointer rounded-[12px] w-full px-[13px] py-[10px] mt-1 flex items-center justify-between text-left transition-colors`}
        >
          <span className="font-jakarta font-semibold text-[13px]">
            Analisis Angket Evaluasi SMOFBAR
          </span>
          <span className="font-fira font-bold text-[10px] flex items-center gap-1">
            <span>14</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
