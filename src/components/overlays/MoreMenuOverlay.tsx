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
      className={`fixed inset-0 z-50 flex items-start justify-end pt-[72px] pr-4 sm:pr-8 lg:pr-[80px] transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/30 backdrop-blur-[2px] opacity-100' : 'bg-black/0 backdrop-blur-none opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Lainnya"
        className={`bg-[#1a454f] border border-[#3a6e7c] flex flex-col gap-[6px] items-start overflow-clip p-[17px] relative rounded-[14px] shadow-[0px_20px_44px_0px_rgba(0,0,0,0.28)] w-[350px] origin-top-right transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:217"
        data-name="Overlay / Menu More (10 Halaman)"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#346571] relative shrink-0 w-full pb-[10px] mb-1 px-[4px] flex items-center justify-between">
          <p className="font-fira font-bold text-[#e5c158] text-[10.5px] tracking-wide">
            MENU LAINNYA • 6 SUBPAGE + EVALUASI
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu lainnya"
            className="bg-[#235c69] hover:bg-[#2b6d7c] rounded-[6px] px-[8px] py-[4px] flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-bold text-[#f3f7f6] text-[10px]">ESC</span>
            <X aria-hidden="true" className="size-3 text-[#cadce0]" />
          </button>
        </div>

        {MORE_MENU_ITEMS.map((item, idx) => {
          const active = currentPage === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => handleSelect(item.id)}
              style={{ transitionDelay: animateIn ? `${idx * 18}ms` : '0ms' }}
              className={`${
                active
                  ? 'bg-[#235c69] border border-[#e5c158]/60 text-[#e5c158]'
                  : 'bg-[#1e4f5b] hover:bg-[#265f6e] border border-transparent text-[#f3f7f6]'
              } group rounded-[8px] w-full px-[12px] py-[9px] flex items-center justify-between text-left transition-all duration-150 hover:translate-x-0.5`}
            >
              <span className="font-jakarta font-semibold text-[13px]">{item.label}</span>
              <span className="font-fira text-[#b6cdd3] group-hover:text-[#e5c158] text-[10px] flex items-center gap-1 transition-colors">
                <span>{item.code}</span>
                <ArrowRight aria-hidden="true" className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => handleSelect('12')}
          className={`${
            currentPage === '12'
              ? 'bg-[#2b6d7c] border-[#e5c158]'
              : 'bg-[#235c69] hover:bg-[#2b6d7c] border-[rgba(229,193,88,0.45)]'
          } border rounded-[8px] w-full px-[13px] py-[10px] mt-0.5 flex items-center justify-between text-[#e5c158] text-left transition-all duration-150 hover:translate-x-0.5`}
        >
          <span className="font-jakarta font-bold text-[13px]">
            Analisis Angket Evaluasi SMOFBAR
          </span>
          <span className="font-fira font-bold text-[10px] flex items-center gap-1">
            <span>12</span>
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('00')}
          className="bg-[#14363f] hover:bg-[#1e4f5b] border border-[#346571] rounded-[8px] w-full px-[13px] py-[9px] flex items-center justify-between text-left transition-all duration-150 hover:translate-x-0.5"
        >
          <span className="font-fira font-semibold text-[#cadce0] text-[11px]">
            Lihat Peta Situs &amp; Alur Presentasi
          </span>
          <span className="font-fira font-bold text-[#e5c158] text-[10px] flex items-center gap-1">
            <span>00</span>
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
        </button>
      </div>
    </div>
  );
}
