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
      className={`fixed inset-0 z-50 flex items-start justify-end pt-20 pr-4 sm:pr-8 lg:pr-[72px] transition-opacity duration-200 ease-out ${
        animateIn ? 'bg-black/30 opacity-100' : 'bg-black/0 opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu Lainnya"
        className={`bg-white/76 dark:bg-[#141D1B]/92 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/85 dark:ring-white/12 flex flex-col gap-1.5 items-start overflow-clip p-4 relative rounded-[22px] shadow-[0_24px_56px_-12px_rgba(20,20,20,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] w-[350px] max-w-[calc(100vw-2rem)] origin-top-right transition-[transform,opacity] duration-200 ease-out ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
        data-node-id="1:217"
        data-name="Overlay / Menu More"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#DDF1EC] dark:border-white/10 relative shrink-0 w-full pb-[10px] mb-1 px-[4px] flex items-center justify-between">
          <p className="font-fira font-semibold text-[#3D3D3D] text-[10.5px] tracking-wide">
            MENU LAINNYA • {MORE_MENU_ITEMS.length} KANAL
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu lainnya"
            className="bg-[#F5F5F5] hover:bg-[#DDF1EC] border border-[#E6E6E6] cursor-pointer rounded-full px-[10px] py-[4px] flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-semibold text-[#1C1C1C] text-[10px]">ESC</span>
            <X className="size-3 text-[#3D3D3D]" aria-hidden="true" />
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
                  ? 'bg-[#1C1C1C] text-[#DDF1EC] dark:bg-[#0D9488]/28 dark:text-[#5EEAD4] dark:ring-1 dark:ring-[#2DD4BF]/30'
                  : 'bg-white/60 hover:bg-[#DDF1EC]/85 text-[#1C1C1C] dark:bg-[#1A2422]/80 dark:hover:bg-[#133530] dark:text-[#EEF4F2]'
              } group cursor-pointer rounded-[12px] w-full px-[12px] py-[9.5px] flex items-center justify-between text-left transition-colors`}
            >
              <span className="font-jakarta font-medium text-[13px]">{item.label}</span>
              <span
                className={`font-fira text-[10px] flex items-center gap-1.5 ${
                  active ? 'text-[#E6E6E6]' : 'text-[#3D3D3D] group-hover:text-[#1C1C1C]'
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
              ? 'bg-[#1C1C1C] text-[#E6E6E6] dark:bg-[#0D9488]/28 dark:text-[#5EEAD4] dark:ring-1 dark:ring-[#2DD4BF]/30'
              : 'bg-[#E6E6E6] hover:bg-[#4DB6AC] text-[#1C1C1C] hover:text-white dark:bg-[#1A2422]/80 dark:hover:bg-[#133530] dark:text-[#EEF4F2]'
          } cursor-pointer rounded-[12px] w-full px-3 py-2.5 mt-1 flex items-center justify-between text-left transition-colors`}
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
