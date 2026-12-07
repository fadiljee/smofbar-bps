import React from 'react';
import { ArrowRight, X } from 'lucide-react';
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
        className={`bg-white border border-[#e4e3de] flex flex-col gap-[6px] items-start overflow-clip p-[16px] relative rounded-[20px] shadow-[0px_20px_48px_rgba(17,18,16,0.16)] w-[350px] max-w-[calc(100vw-2rem)] origin-top-right transition-all duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:217"
        data-name="Overlay / Menu More"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#efeee9] relative shrink-0 w-full pb-[10px] mb-1 px-[4px] flex items-center justify-between">
          <p className="font-fira font-semibold text-[#5a5c55] text-[10.5px] tracking-wide">
            MENU LAINNYA • {MORE_MENU_ITEMS.length} KANAL
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu lainnya"
            className="bg-[#f6f5f2] hover:bg-[#efeee9] border border-[#e4e3de] cursor-pointer rounded-full px-[10px] py-[4px] flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-semibold text-[#111210] text-[10px]">ESC</span>
            <X className="size-3 text-[#5a5c55]" aria-hidden="true" />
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
                  ? 'bg-[#111210] text-white'
                  : 'bg-[#f6f5f2] hover:bg-[#efeee9] text-[#111210]'
              } group cursor-pointer rounded-[12px] w-full px-[12px] py-[9.5px] flex items-center justify-between text-left transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{item.label}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1.5 ${
                  active ? 'text-[#c8f135]' : 'text-[#5a5c55] group-hover:text-[#111210]'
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
              ? 'bg-[#111210] text-[#c8f135]'
              : 'bg-[#c8f135] hover:bg-[#d4f755] text-[#111210]'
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

        <button
          type="button"
          onClick={() => handleSelect('00')}
          className="bg-white hover:bg-[#f6f5f2] border border-[#e4e3de] cursor-pointer rounded-[12px] w-full px-[13px] py-[9px] flex items-center justify-between text-left transition-colors"
        >
          <span className="font-jakarta font-medium text-[#5a5c55] text-[12px]">
            Lihat Peta Situs &amp; Alur Presentasi
          </span>
          <span className="font-fira font-bold text-[#111210] text-[10px] flex items-center gap-1">
            <span>00</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
