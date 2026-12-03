import React from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../data/portalData';
import { PageId } from '../types/smofbar';
import { Navbar } from './Navbar';
import { LazyRevealSection } from './LazyRevealSection';

interface SubpageLayoutProps {
  pageId: PageId;
  badgeText: string;
  title: string;
  subtitle: string;
  headerRight?: React.ReactNode;
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  children: React.ReactNode;
}

export function SubpageLayout({
  pageId,
  badgeText,
  title,
  subtitle,
  headerRight,
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
  children,
}: SubpageLayoutProps) {
  const idx = ORDERED_PAGE_IDS.indexOf(pageId);
  const prevId: PageId = idx > 0 ? ORDERED_PAGE_IDS[idx - 1] : '01';
  const nextId: PageId =
    idx >= 0 && idx < ORDERED_PAGE_IDS.length - 1 ? ORDERED_PAGE_IDS[idx + 1] : '01';

  const currentMeta = PAGES_META[pageId];
  const prevMeta = PAGES_META[prevId];
  const nextMeta = PAGES_META[nextId];

  return (
    <div className="bg-[#f7f9f8] min-h-screen flex flex-col justify-between w-full">
      <div>
        <Navbar
          currentPage={pageId}
          isMoreOpen={isMoreOpen}
          onNavigate={onNavigate}
          onOpenMore={onOpenMore}
          onOpenSearch={onOpenSearch}
          onOpenMobileMenu={onOpenMobileMenu}
        />

        {/* Hero Subpage */}
        <section className="bg-[#0c343d] w-full">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[44px] flex flex-col gap-[12px]">
            <p className="font-fira font-bold text-[#facc15] text-[11px]">{badgeText}</p>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h1 className="font-jakarta font-extrabold text-[32px] sm:text-[40px] text-white leading-tight">
                {title}
              </h1>
              {headerRight && <div className="shrink-0">{headerRight}</div>}
            </div>
            {subtitle && (
              <p className="font-jakarta font-normal text-[#c2d8dc] text-[15px] max-w-5xl">
                {subtitle}
              </p>
            )}
          </div>
        </section>

        {/* Body Content with Per-Section Lazy Loading */}
        <main className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[40px] pb-[56px] flex flex-col gap-[24px]">
          {React.Children.toArray(children).map((child, index) => (
            <LazyRevealSection
              key={`${pageId}-sec-${index}`}
              compact
              skeletonVariant={index % 2 === 1 ? 'cards' : 'inline-card'}
              skeletonHeight={index === 0 ? 160 : 240}
              loadDelayMs={300 + index * 70}
            >
              {child}
            </LazyRevealSection>
          ))}
        </main>
      </div>

      {/* Subpage Footer & Presentation Stepper */}
      <footer className="bg-[#141c1e] w-full mt-auto border-t border-[#233135]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[22px] flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-jakarta font-semibold text-[#c2d8dc] text-[13px] whitespace-nowrap">
              copyright @ BPS Kabupaten Bangka Barat &nbsp;|&nbsp; {currentMeta?.code || pageId} / 12{' '}
              {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11px] font-jakarta text-[#9bb6bc]">
              <button
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#facc15] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Kebijakan Privasi
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('terms')}
                className="hover:text-[#facc15] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Syarat &amp; Ketentuan
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#facc15] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Hapus Data
              </button>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-[8px] shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Kembali ke Atas"
              className="group bg-[#1d2b2f] hover:bg-[#134f5c] border border-[#2f474e] hover:border-[#facc15]/60 rounded-[8px] px-[12px] py-[9px] font-jakarta font-semibold text-[#f8faf9] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all"
            >
              <ArrowUp className="size-3.5 text-[#facc15] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Atas</span>
            </button>
            <button
              onClick={() => onNavigate(prevId)}
              className="group bg-[#1d2b2f] hover:bg-[#27393e] border border-[#2f474e] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-[#f8faf9] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ChevronLeft className="size-3.5 text-[#c2d8dc] transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              onClick={() => onNavigate('00')}
              className="bg-[#1d2b2f] hover:bg-[#27393e] border border-[#2f474e] rounded-[8px] px-[14px] py-[9px] font-fira font-bold text-[#facc15] text-[11px] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              Peta Situs (00)
            </button>
            <button
              onClick={() => onNavigate(nextId)}
              className="group bg-[#134f5c] hover:bg-[#196373] rounded-[8px] px-[14px] py-[9px] font-jakarta font-bold text-white text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>
                {pageId === '12'
                  ? 'Kembali ke 01 Beranda'
                  : `${nextMeta?.code} ${nextMeta?.shortTitle}`}
              </span>
              <ChevronRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
