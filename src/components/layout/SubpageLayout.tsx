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
    <div className="bg-[#F6F3EE] min-h-[calc(100vh-68px)] flex flex-col justify-between w-full">
      <div>
        <section className="bg-[#F6F3EE] border-b border-[#E4E1DA] w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex flex-col gap-3.5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-jakarta text-[#6A6A64]">
              <button
                type="button"
                onClick={() => onNavigate('01')}
                className="hover:text-[#141414] transition-colors"
              >
                Beranda
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#141414] font-medium">{currentMeta?.shortTitle || title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5 mt-1">
              <span className="inline-flex items-center bg-[#EBFA9C] text-[#141414] font-fira font-semibold text-[11px] px-3 py-1 rounded-[var(--radius-pill)]">
                UNIT {currentMeta?.code || pageId}
              </span>
              <p className="eyebrow">{badgeText}</p>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h1
                className="font-display font-medium text-[#141414]"
                style={{ fontSize: 'var(--fs-subpage-hero)' }}
              >
                {title}
              </h1>
              {headerRight && <div className="shrink-0">{headerRight}</div>}
            </div>

            {subtitle && (
              <p
                className="font-jakarta font-normal text-[#6A6A64] leading-relaxed max-w-3xl"
                style={{ fontSize: 'var(--fs-lead)' }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </section>

        <main
          id="main-content"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 flex flex-col gap-6"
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

      <footer className="surface-dark bg-[#141414] w-full mt-auto border-t border-[#232323]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-jakarta font-medium text-white text-[13px] whitespace-nowrap">
              BPS Kabupaten Bangka Barat &nbsp;|&nbsp;{' '}
              <span className="font-fira text-[#D4F53C]">
                {currentMeta?.code || pageId}/{ORDERED_PAGE_IDS.length}
              </span>{' '}
              {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11.5px] font-jakarta text-[#B9B7B0]">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-white cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Kebijakan Privasi
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-white cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Syarat &amp; Ketentuan
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-white cursor-pointer underline-offset-2 hover:underline whitespace-nowrap"
              >
                Hapus Data
              </button>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Kembali ke Atas"
              className="group bg-[#232323] hover:bg-[#2B2B2B] border border-white/10 rounded-[var(--radius-pill)] px-3.5 h-[40px] font-jakarta font-medium text-white text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ArrowUp className="size-3.5 text-[#D4F53C]" aria-hidden="true" />
              <span>Atas</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="group bg-[#232323] hover:bg-[#2B2B2B] border border-white/10 rounded-[var(--radius-pill)] px-3.5 h-[40px] font-jakarta font-medium text-white text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ChevronLeft className="size-3.5 text-[#B9B7B0]" aria-hidden="true" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group bg-[#D4F53C] hover:bg-[#EBFA9C] rounded-[var(--radius-pill)] px-4 h-[40px] font-jakarta font-semibold text-[#141414] text-[12px] cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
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
