import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PageId } from '../types/smofbar';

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

  const mainItems = [
    { id: '06' as PageId, label: 'Statistik Distribusi', code: '06' },
    { id: '07' as PageId, label: 'Nerwilis (Neraca Wilayah)', code: '07' },
    { id: '08' as PageId, label: 'PTI (Pengolahan & TI)', code: '08' },
    { id: '09' as PageId, label: 'Manajemen Lapangan dan Mitra', code: '09' },
    { id: '10' as PageId, label: 'Pembinaan Sektoral & EPSS', code: '10' },
    { id: '11' as PageId, label: 'Reformasi Birokrasi (ZI)', code: '11' },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-end pt-[72px] pr-4 sm:pr-8 lg:pr-[80px] transition-all duration-200 ease-out ${
        animateIn ? 'bg-black/30 backdrop-blur-[2px] opacity-100' : 'bg-black/0 backdrop-blur-none opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-[#0c343d] border border-[#2b6b79] flex flex-col gap-[6px] items-start overflow-clip p-[17px] relative rounded-[14px] shadow-[0px_20px_44px_0px_rgba(0,0,0,0.38)] w-[350px] origin-top-right transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animateIn
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
        }`}
        data-node-id="1:217"
        data-name="Overlay / Menu More (10 Halaman)"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[#245866] relative shrink-0 w-full pb-[10px] mb-1 px-[4px] flex items-center justify-between">
          <p className="font-fira font-bold text-[#facc15] text-[10.5px] tracking-wide">
            MENU LAINNYA • 6 SUBPAGE + EVALUASI
          </p>
          <button
            onClick={onClose}
            className="bg-[#134f5c] hover:bg-[#1a6676] cursor-pointer rounded-[6px] px-[8px] py-[4px] flex items-center gap-1 transition-colors"
          >
            <span className="font-fira font-bold text-[#f8faf9] text-[10px]">ESC</span>
            <X className="size-3 text-[#c2d8dc]" />
          </button>
        </div>

        {/* Main 6 Items with smooth staggered appearance */}
        {mainItems.map((item, idx) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              style={{ transitionDelay: animateIn ? `${idx * 18}ms` : '0ms' }}
              className={`${
                active
                  ? 'bg-[#134f5c] border border-[#facc15]/60 text-[#facc15]'
                  : 'bg-[#103e4a] hover:bg-[#154d5c] border border-transparent text-[#f8faf9]'
              } group cursor-pointer rounded-[8px] w-full px-[12px] py-[8.5px] flex items-center justify-between text-left transition-all duration-150 hover:translate-x-0.5`}
            >
              <span className="font-jakarta font-semibold text-[13px]">{item.label}</span>
              <span className="font-fira text-[#9bb6bc] group-hover:text-[#facc15] text-[10px] flex items-center gap-1 transition-colors">
                <span>{item.code}</span>
                <ArrowRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </button>
          );
        })}

        {/* Evaluasi Highlight Item */}
        <button
          onClick={() => handleSelect('12')}
          className={`${
            currentPage === '12'
              ? 'bg-[#195e6d] border-[#facc15]'
              : 'bg-[#134f5c] hover:bg-[#195e6d] border-[rgba(250,204,21,0.45)]'
          } border cursor-pointer rounded-[8px] w-full px-[13px] py-[10px] mt-0.5 flex items-center justify-between text-[#facc15] text-left transition-all duration-150 hover:translate-x-0.5`}
        >
          <span className="font-jakarta font-bold text-[13px]">
            Analisis Angket Evaluasi SMOFBAR
          </span>
          <span className="font-fira font-bold text-[10px] flex items-center gap-1">
            <span>12</span>
            <ArrowRight className="size-3" />
          </span>
        </button>

        {/* Peta Situs Item */}
        <button
          onClick={() => handleSelect('00')}
          className="bg-[#09252c] hover:bg-[#103e4a] border border-[#245866] cursor-pointer rounded-[8px] w-full px-[13px] py-[9px] flex items-center justify-between text-left transition-all duration-150 hover:translate-x-0.5"
        >
          <span className="font-fira font-semibold text-[#c2d8dc] text-[11px]">
            Lihat Peta Situs &amp; Alur Presentasi
          </span>
          <span className="font-fira font-bold text-[#facc15] text-[10px] flex items-center gap-1">
            <span>00</span>
            <ArrowRight className="size-3" />
          </span>
        </button>
      </div>
    </div>
  );
}
