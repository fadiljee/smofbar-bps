import React from 'react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import { PAGES_META } from '../data/portalData';
import { PageId } from '../types/smofbar';
import { BpsLogoBadge } from './VisualAssets';

interface NavbarProps {
  currentPage: PageId;
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Navbar({
  currentPage,
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
}: NavbarProps) {
  const isHome = currentPage === '01';
  const currentMeta = PAGES_META[currentPage];
  const isMorePage = ['06', '07', '08', '09', '10', '11', '12'].includes(currentPage);
  const moreLabelText =
    isMorePage && currentMeta?.moreLabel ? currentMeta.moreLabel : 'Menu Lainnya';

  return (
    <header
      className="bg-[#0c343d] border-b border-[#1b4d59] sticky top-0 z-40 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[14px]">
        <div className="flex items-center justify-between gap-2 w-full">
          {/* Brand Identity */}
          <button
            onClick={() => onNavigate('01')}
            className="flex items-center gap-[10px] sm:gap-[14px] cursor-pointer text-left group shrink-0"
            data-node-id="1:5"
          >
            <BpsLogoBadge className="h-[34px] w-[68px] sm:h-[38px] sm:w-[76px] group-hover:border-[#facc15] transition-colors shrink-0" />
            {isHome ? (
              <>
                <div className="bg-[#245866] h-[28px] w-px hidden sm:block" />
                <div className="flex flex-col gap-[1px] items-start leading-tight">
                  <span className="font-jakarta font-bold text-[#f8faf9] text-[12px] sm:text-[13px] whitespace-nowrap">
                    SMOFBAR
                  </span>
                  <span className="font-jakarta font-medium text-[#a8c5cb] text-[10px] sm:text-[11px] whitespace-nowrap">
                    BPS Kab. Bangka Barat
                  </span>
                </div>
              </>
            ) : (
              <span className="font-fira font-medium text-[#c2d8dc] text-[10px] sm:text-[11px] whitespace-nowrap">
                BPS Kab. Bangka Barat
              </span>
            )}
          </button>

          {/* Desktop Nav Menu */}
          <nav className="hidden lg:flex items-center gap-[6px]" data-node-id="1:11">
            {[
              { id: '01' as PageId, label: 'Beranda' },
              { id: '02' as PageId, label: 'Subbagian Umum' },
              { id: '03' as PageId, label: 'Manajemen SDM' },
              { id: '04' as PageId, label: 'Statistik Sosial' },
              { id: '05' as PageId, label: 'Statistik Produksi' },
            ].map((nav) => {
              const active = currentPage === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => onNavigate(nav.id)}
                  className={
                    active
                      ? 'bg-[#134f5c] border border-[#2b6b79] min-h-[40px] rounded-[8px] px-[15px] py-[9px] font-jakarta font-bold text-[#facc15] text-[13px] cursor-pointer transition-all duration-200'
                      : 'hover:bg-[#103e4a] min-h-[40px] rounded-[8px] px-[14px] py-[8px] font-jakarta font-semibold text-[#e2eff2] text-[13px] cursor-pointer transition-all duration-200'
                  }
                >
                  {nav.label}
                </button>
              );
            })}

            <button
              onClick={onOpenMore}
              aria-expanded={isMoreOpen}
              className={`${
                isMorePage || isMoreOpen
                  ? 'bg-[#134f5c] border border-[rgba(250,204,21,0.5)] text-[#facc15] font-bold shadow-sm'
                  : 'bg-[#103e4a] hover:bg-[#134f5c] border border-[#245866] text-[#f8faf9] font-semibold'
              } min-h-[40px] rounded-[8px] px-[14px] py-[8px] font-jakarta text-[13px] cursor-pointer transition-all duration-200 flex items-center gap-2`}
              data-node-id="1:22"
            >
              <span>{moreLabelText}</span>
              <span
                className={`${
                  isMorePage || isMoreOpen
                    ? 'bg-[#0c343d] text-[#facc15] border-[#facc15]/40'
                    : 'bg-[#092830] text-[#c2d8dc] border-[#245866]'
                } border font-fira text-[10px] font-bold px-1.5 py-0.5 rounded-[5px] leading-none`}
              >
                7
              </span>
              <ChevronDown
                className={`size-4 transition-transform duration-300 ease-out ${
                  isMoreOpen ? 'rotate-180 text-[#facc15]' : 'rotate-0 opacity-85'
                }`}
              />
            </button>
          </nav>

          {/* Actions: Search & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
            <button
              onClick={onOpenSearch}
              className="bg-[#09252c] hover:bg-[#0e353f] border border-[#2b6372] cursor-pointer min-h-[36px] sm:min-h-[40px] rounded-[8px] px-2.5 sm:px-[14px] py-1.5 sm:py-[8px] flex items-center gap-2 sm:gap-[10px] transition-all duration-200 whitespace-nowrap"
              data-node-id="1:25"
            >
              <Search className="size-3.5 text-[#c2d8dc] shrink-0" />
              <span className="font-jakarta font-medium text-[#c2d8dc] text-[11px] sm:text-[13px]">
                <span className="sm:hidden">Cari</span>
                <span className="hidden sm:inline">
                  {isHome ? 'Cari layanan...' : 'Cari di SMOFBAR...'}
                </span>
              </span>
              <span className="hidden sm:inline font-fira font-bold text-[#facc15] bg-[#103e4a] border border-[#245866] px-1.5 py-0.5 rounded text-[10px]">
                CTRL+K
              </span>
            </button>

            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6b79] text-[#facc15] font-jakarta font-bold text-[11px] sm:text-[12px] px-3 min-h-[36px] sm:min-h-[40px] rounded-[8px] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-all duration-200"
            >
              <Menu className="size-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
