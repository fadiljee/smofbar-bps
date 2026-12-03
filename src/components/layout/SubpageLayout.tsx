import React from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../../data/portalData';
import { PageId, PageNavigationProps } from '../../types';
import { LazyRevealSection } from '../common/LazyRevealSection';
import { Navbar } from './Navbar';

interface SubpageLayoutProps extends PageNavigationProps {
  pageId: PageId;
  badgeText: string;
  title: string;
  subtitle: string;
  headerRight?: React.ReactNode;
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
    <div className="bg-[#f4f7f6] min-h-screen flex flex-col justify-between w-full">
      <div>
        <Navbar
          currentPage={pageId}
          isMoreOpen={isMoreOpen}
          onNavigate={onNavigate}
          onOpenMore={onOpenMore}
          onOpenSearch={onOpenSearch}
          onOpenMobileMenu={onOpenMobileMenu}
        />

        <section className="bg-[#1a454f] w-full">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[40px] flex flex-col gap-[12px]">
            <p className="font-fira font-bold text-[#e5c158] text-[11px]">{badgeText}</p>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h1 className="font-display font-extrabold text-[length:var(--fs-subpage-hero)] text-[#f3f7f6] leading-[1.15]">
                {title}
              </h1>
              {headerRight && <div className="shrink-0">{headerRight}</div>}
            </div>
            {subtitle && (
              <p className="font-jakarta font-normal text-[#cadce0] text-[15px] max-w-5xl">
                {subtitle}
              </p>
            )}
          </div>
        </section>

        <main
          id="main-content"
          tabIndex={-1}
          className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[36px] pb-[52px] flex flex-col gap-[24px]"
        >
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

      <footer className="bg-[#1d2b30] w-full mt-auto border-t border-[#2d4047]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[22px] flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-jakarta font-semibold text-[#c5d8dc] text-[13px] whitespace-nowrap">
              copyright @ BPS Kabupaten Bangka Barat &nbsp;|&nbsp; {currentMeta?.code || pageId} / 12{' '}
              {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11px] font-jakarta text-[#a6bec3]">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#e5c158] underline-offset-2 hover:underline whitespace-nowrap py-1"
              >
                Kebijakan Privasi
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-[#e5c158] underline-offset-2 hover:underline whitespace-nowrap py-1"
              >
                Syarat &amp; Ketentuan
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#e5c158] underline-offset-2 hover:underline whitespace-nowrap py-1"
              >
                Hapus Data
              </button>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-[8px] shrink-0">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Kembali ke Atas"
              className="group bg-[#25363c] hover:bg-[#235c69] border border-[#3a525a] hover:border-[#e5c158]/60 min-h-[44px] sm:min-h-0 rounded-[8px] px-[12px] py-[9px] font-jakarta font-semibold text-[#f3f7f6] text-[12px] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all"
            >
              <ArrowUp aria-hidden="true" className="size-3.5 text-[#e5c158] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Atas</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="group bg-[#25363c] hover:bg-[#2f454d] border border-[#3a525a] min-h-[44px] sm:min-h-0 rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-[#f3f7f6] text-[12px] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ChevronLeft aria-hidden="true" className="size-3.5 text-[#cadce0] transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('00')}
              className="bg-[#25363c] hover:bg-[#2f454d] border border-[#3a525a] min-h-[44px] sm:min-h-0 rounded-[8px] px-[14px] py-[9px] font-fira font-bold text-[#e5c158] text-[11px] whitespace-nowrap shrink-0 transition-colors"
            >
              Peta Situs (00)
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group bg-[#235c69] hover:bg-[#2b6d7c] min-h-[44px] sm:min-h-0 rounded-[8px] px-[14px] py-[9px] font-jakarta font-bold text-[#f8faf9] text-[12px] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>
                {pageId === '12'
                  ? 'Kembali ke 01 Beranda'
                  : `${nextMeta?.code} ${nextMeta?.shortTitle}`}
              </span>
              <ChevronRight aria-hidden="true" className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
