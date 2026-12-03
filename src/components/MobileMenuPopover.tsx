import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../data/portalData';
import { PageId } from '../types/smofbar';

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
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimateIn(true));
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setAnimateIn(false);
      const timer = setTimeout(() => setShouldRender(false), 240);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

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
        className={`bg-[#0c343d] border border-[#2b6b79] rounded-[14px] p-4 w-[320px] max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col gap-1.5 origin-top-right transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:307"
        data-name="Overlay / Mobile Menu Popover (320px)"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#245866] pb-2.5 mb-1">
          <span className="font-fira font-bold text-[10.5px] text-[#facc15]">
            MENU MOBILE SMOFBAR (12 KANAL)
          </span>
          <button
            onClick={onClose}
            className="bg-[#134f5c] hover:bg-[#195f6f] text-white font-fira font-bold text-[10px] px-2.5 py-1 rounded-[6px] cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>TUTUP</span>
            <X className="size-3" />
          </button>
        </div>

        {ORDERED_PAGE_IDS.map((id) => {
          const meta = PAGES_META[id];
          const active = currentPage === id;
          return (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className={`${
                active
                  ? 'bg-[#134f5c] border border-[#facc15]/50 text-[#facc15]'
                  : 'bg-[#103e4a] hover:bg-[#134f5c] text-[#f8faf9]'
              } group rounded-[8px] px-3 py-2 flex items-center justify-between text-left cursor-pointer transition-all duration-150`}
            >
              <span className="font-jakarta font-semibold text-[12.5px]">{meta.title}</span>
              <span className="font-fira text-[10px] text-[#9bb6bc] group-hover:text-[#facc15] flex items-center gap-1">
                <span>{meta.code}</span>
                <ArrowRight className="size-3" />
              </span>
            </button>
          );
        })}

        <div className="border-t border-[#245866] pt-2 mt-1 flex flex-col gap-1.5">
          <button
            onClick={() => handleSelect('M1')}
            className="bg-[#092830] hover:bg-[#103e4a] border border-[#245866] rounded-[8px] px-3 py-2 flex items-center justify-between text-left cursor-pointer transition-colors"
          >
            <span className="font-fira font-semibold text-[11px] text-[#c2d8dc]">
              Simulasi Mobile 390px (M1 &amp; M2)
            </span>
            <span className="font-fira font-bold text-[10px] text-[#facc15] flex items-center gap-1">
              <span>M1</span>
              <ArrowRight className="size-3" />
            </span>
          </button>
          <button
            onClick={() => handleSelect('00')}
            className="bg-[#09252c] hover:bg-[#103e4a] border border-[#245866] rounded-[8px] px-3 py-2 flex items-center justify-between text-left cursor-pointer transition-colors"
          >
            <span className="font-fira font-semibold text-[11px] text-[#c2d8dc]">
              Peta Situs &amp; Alur Presentasi
            </span>
            <span className="font-fira font-bold text-[10px] text-[#facc15] flex items-center gap-1">
              <span>00</span>
              <ArrowRight className="size-3" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
