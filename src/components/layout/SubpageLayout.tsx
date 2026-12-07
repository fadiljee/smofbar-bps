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
    <div className="bg-[#f6f5f2] min-h-screen flex flex-col justify-between w-full">
      <div>
        <Navbar
          currentPage={pageId}
          isMoreOpen={isMoreOpen}
          onNavigate={onNavigate}
          onOpenMore={onOpenMore}
          onOpenSearch={onOpenSearch}
          onOpenMobileMenu={onOpenMobileMenu}
        />

        {/* Editorial Light Subpage Header (Artify aesthetic) */}
        <section className="bg-[#f6f5f2] border-b border-[#e4e3de] w-full">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[40px] sm:py-[48px] flex flex-col gap-[14px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center bg-[#c8f135] text-[#111210] font-fira font-bold text-[10.5px] px-2.5 py-1 rounded-full">
                {currentMeta?.code || pageId} / {ORDERED_PAGE_IDS.length}
              </span>
              <p className="font-fira font-medium text-[#5a5c55] text-[11px]">{badgeText}</p>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h1 className="font-display font-semibold text-[length:var(--fs-subpage-hero)] text-[#111210] leading-[1.08]">
                {title}
              </h1>
              {headerRight && <div className="shrink-0">{headerRight}</div>}
            </div>
            {subtitle && (
              <p className="font-jakarta font-normal text-[#5a5c55] text-[15px] leading-relaxed max-w-4xl">
                {subtitle}
              </p>
            )}
          </div>
        </section>

        {/* Body Content with Per-Section Lazy Loading */}
        <main
          id="main-content"
          className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] pt-[36px] pb-[60px] flex flex-col gap-[24px]"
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

      {/* Obsidian Subpage Footer & Stepper */}
      <footer className="bg-[#111210] w-full mt-auto border-t border-[#242622]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[24px] flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-jakarta font-medium text-[#e7e6e1] text-[13px] whitespace-nowrap">
              BPS Kabupaten Bangka Barat &nbsp;|&nbsp; {currentMeta?.code || pageId} /{' '}
              {ORDERED_PAGE_IDS.length} {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11.5px] font-jakarta text-[#a8aaa2]">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#c8f135] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Kebijakan Privasi
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-[#c8f135] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Syarat &amp; Ketentuan
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#c8f135] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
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
              className="group bg-[#1c1d1a] hover:bg-[#282a25] border border-[#2f312c] rounded-full px-[14px] h-[40px] font-jakarta font-medium text-[#f6f5f2] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ArrowUp className="size-3.5 text-[#c8f135]" aria-hidden="true" />
              <span>Atas</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="group bg-[#1c1d1a] hover:bg-[#282a25] border border-[#2f312c] rounded-full px-[14px] h-[40px] font-jakarta font-medium text-[#f6f5f2] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ChevronLeft className="size-3.5 text-[#a8aaa2]" aria-hidden="true" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('00')}
              className="bg-[#1c1d1a] hover:bg-[#282a25] border border-[#2f312c] rounded-full px-[14px] h-[40px] font-fira font-semibold text-[#c8f135] text-[11px] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              Peta Situs (00)
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group bg-[#c8f135] hover:bg-[#d4f755] rounded-full px-[16px] h-[40px] font-jakarta font-semibold text-[#111210] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>
                {pageId === ORDERED_PAGE_IDS[ORDERED_PAGE_IDS.length - 1]
                  ? 'Kembali ke 01 Beranda'
                  : `${nextMeta?.code} ${nextMeta?.shortTitle}`}
              </span>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
