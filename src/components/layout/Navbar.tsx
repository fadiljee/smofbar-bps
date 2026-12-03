import React from 'react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import { MORE_PAGE_IDS, PAGES_META, PRIMARY_NAV_ITEMS } from '../../data/portalData';
import { PageId } from '../../types';
import { BpsLogoBadge } from '../common/VisualAssets';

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
  const isMorePage = MORE_PAGE_IDS.includes(currentPage);
  const moreLabelText =
    isMorePage && currentMeta?.moreLabel ? currentMeta.moreLabel : 'Menu Lainnya';

  return (
    <header
      className="bg-[#1a454f] border-b border-[#2b5b67] sticky top-0 z-40 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#e5c158] text-[#1a454f] font-jakarta font-bold text-[13px] px-4 py-2.5 rounded-[8px] shadow-md"
      >
        Lewati ke konten utama
      </a>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[12px]">
        <div className="flex items-center justify-between gap-2 w-full">
          <button
            type="button"
            onClick={() => onNavigate('01')}
            className="flex items-center gap-[10px] sm:gap-[14px] text-left group shrink-0 min-h-[44px]"
            data-node-id="1:5"
          >
            <BpsLogoBadge className="h-[34px] w-[68px] sm:h-[38px] sm:w-[76px] group-hover:border-[#e5c158] transition-colors shrink-0" />
            {isHome ? (
              <>
                <div className="bg-[#346571] h-[28px] w-px hidden sm:block" aria-hidden="true" />
                <div className="flex flex-col gap-[1px] items-start leading-tight">
                  <span className="font-jakarta font-bold text-[#f3f7f6] text-[12px] sm:text-[13px] whitespace-nowrap">
                    SMOFBAR
                  </span>
                  <span className="font-jakarta font-medium text-[#bed4d9] text-[10px] sm:text-[11px] whitespace-nowrap">
                    BPS Kab. Bangka Barat
                  </span>
                </div>
              </>
            ) : (
              <span className="font-fira font-medium text-[#cadce0] text-[10px] sm:text-[11px] whitespace-nowrap">
                BPS Kab. Bangka Barat
              </span>
            )}
          </button>

          <nav aria-label="Utama" className="hidden lg:flex items-center gap-[6px]" data-node-id="1:11">
            {PRIMARY_NAV_ITEMS.map((nav) => {
              const active = currentPage === nav.id;
              return (
                <button
                  type="button"
                  key={nav.id}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate(nav.id)}
                  className={
                    active
                      ? 'bg-[#235c69] border border-[#3d7684] min-h-[40px] rounded-[8px] px-[15px] py-[9px] font-jakarta font-bold text-[#e5c158] text-[13px] transition-all duration-200'
                      : 'hover:bg-[#1e4f5b] min-h-[40px] rounded-[8px] px-[14px] py-[8px] font-jakarta font-semibold text-[#e6f0f2] text-[13px] transition-all duration-200'
                  }
                >
                  {nav.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenMore}
              aria-expanded={isMoreOpen}
              className={`${
                isMorePage || isMoreOpen
                  ? 'bg-[#235c69] border border-[rgba(229,193,88,0.5)] text-[#e5c158] font-bold shadow-sm'
                  : 'bg-[#1e4f5b] hover:bg-[#235c69] border border-[#346571] text-[#f3f7f6] font-semibold'
              } min-h-[40px] rounded-[8px] px-[14px] py-[8px] font-jakarta text-[13px] transition-all duration-200 flex items-center gap-2`}
              data-node-id="1:22"
            >
              <span>{moreLabelText}</span>
              <span
                className={`${
                  isMorePage || isMoreOpen
                    ? 'bg-[#14363f] text-[#e5c158] border-[#e5c158]/40'
                    : 'bg-[#14363f] text-[#cadce0] border-[#346571]'
                } border font-fira text-[10px] font-bold px-1.5 py-0.5 rounded-[5px] leading-none`}
              >
                7
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform duration-300 ease-out ${
                  isMoreOpen ? 'rotate-180 text-[#e5c158]' : 'rotate-0 opacity-85'
                }`}
              />
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
            <button
              type="button"
              onClick={onOpenSearch}
              className="bg-[#14363f] hover:bg-[#1e4f5b] border border-[#356976] min-h-[44px] sm:min-h-[40px] rounded-[8px] px-3 sm:px-[14px] py-2 sm:py-[8px] flex items-center gap-2 sm:gap-[10px] transition-all duration-200 whitespace-nowrap"
              data-node-id="1:25"
            >
              <Search aria-hidden="true" className="size-3.5 text-[#cadce0] shrink-0" />
              <span className="font-jakarta font-medium text-[#cadce0] text-[12px] sm:text-[13px]">
                <span className="sm:hidden">Cari</span>
                <span className="hidden sm:inline">
                  {isHome ? 'Cari layanan...' : 'Cari di SMOFBAR...'}
                </span>
              </span>
              <span className="hidden sm:inline font-fira font-bold text-[#e5c158] bg-[#1e4f5b] border border-[#346571] px-1.5 py-0.5 rounded text-[10px]">
                CTRL+K
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="lg:hidden bg-[#235c69] hover:bg-[#2b6d7c] border border-[#3d7684] text-[#e5c158] font-jakarta font-bold text-[12px] px-3.5 min-h-[44px] rounded-[8px] whitespace-nowrap flex items-center gap-1.5 transition-all duration-200"
            >
              <Menu aria-hidden="true" className="size-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
