import React from 'react';
import {
  ArrowUpIcon as ArrowUp,
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
} from '@heroicons/react/24/outline';
import { ORDERED_PAGE_IDS, PAGES_META } from '../../data/portalData';
import { PageId, PageNavigationProps } from '../../types';
import { LazyRevealSection } from '../common/LazyRevealSection';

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
  onNavigate,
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
    <div className="bg-[#f5f8f1] min-h-[calc(100vh-72px)] flex flex-col justify-between w-full">
      <div>
        {/* Editorial Light Subpage Header (Forest-Sage Palette) */}
        <section className="bg-[#e3eed4]/75 border-b border-[#aec3b0] w-full">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[40px] sm:py-[48px] flex flex-col gap-[14px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center bg-[#aec3b0] text-[#0f2a1d] font-fira font-bold text-[10.5px] px-2.5 py-1 rounded-full">
                {currentMeta?.code || pageId} / {ORDERED_PAGE_IDS.length}
              </span>
              <p className="font-fira font-medium text-[#375534] text-[11px]">{badgeText}</p>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h1 className="font-display font-semibold text-[length:var(--fs-subpage-hero)] text-[#0f2a1d] leading-[1.08]">
                {title}
              </h1>
              {headerRight && <div className="shrink-0">{headerRight}</div>}
            </div>
            {subtitle && (
              <p className="font-jakarta font-normal text-[#375534] text-[15px] leading-relaxed max-w-4xl">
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

      {/* Deep Pine Subpage Footer & Stepper */}
      <footer className="bg-[#0f2a1d] w-full mt-auto border-t border-[#1d3c2b]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[24px] flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-jakarta font-medium text-[#e3eed4] text-[13px] whitespace-nowrap">
              BPS Kabupaten Bangka Barat &nbsp;|&nbsp; {currentMeta?.code || pageId} /{' '}
              {ORDERED_PAGE_IDS.length} {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11.5px] font-jakarta text-[#aec3b0]">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#e3eed4] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Kebijakan Privasi
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-[#e3eed4] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Syarat &amp; Ketentuan
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#e3eed4] cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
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
              className="group bg-[#1d3c2b] hover:bg-[#375534] border border-[#375534] rounded-full px-[14px] h-[40px] font-jakarta font-medium text-[#e3eed4] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ArrowUp className="size-3.5 text-[#aec3b0]" aria-hidden="true" />
              <span>Atas</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="group bg-[#1d3c2b] hover:bg-[#375534] border border-[#375534] rounded-full px-[14px] h-[40px] font-jakarta font-medium text-[#e3eed4] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ChevronLeft className="size-3.5 text-[#aec3b0]" aria-hidden="true" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group bg-[#aec3b0] hover:bg-[#e3eed4] rounded-full px-[16px] h-[40px] font-jakarta font-semibold text-[#0f2a1d] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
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
