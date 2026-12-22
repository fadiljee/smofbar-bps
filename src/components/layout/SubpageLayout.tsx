import React from 'react';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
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
    <div className="min-h-[calc(100vh-112px)] flex flex-col justify-between w-full">
      <div>
        <section className="relative overflow-hidden border-b border-[#DCE5F0] bg-gradient-to-br from-[#E5F1FF]/85 via-[#F4F9FF] to-[#EEF4FC] dark:from-[#0E1E3B] dark:via-[#0D172B] dark:to-[#0B1220] w-full">
          <div className="container-smofbar py-6 sm:py-8">
            <div className="rounded-[26px] bg-white/68 dark:bg-[#111B2E]/84 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/85 dark:ring-white/12 shadow-[0_12px_32px_-12px_rgba(11,99,206,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] px-5 py-6 sm:px-8 sm:py-7 flex flex-col gap-3">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-medium text-[#595959]">
                <button
                  type="button"
                  onClick={() => onNavigate('01')}
                  className="hover:text-[#1C1C1C] transition-colors cursor-pointer"
                >
                  Beranda
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-[#1C1C1C] font-semibold">{currentMeta?.shortTitle || title}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
                <span className="chip tabular-nums">
                  Tim {currentMeta?.code || pageId}
                </span>
                <p className="label-kartu">{badgeText}</p>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <h1
                  className="font-display font-bold text-[#1C1C1C] leading-[1.1]"
                  style={{ fontSize: 'var(--fs-subpage-hero)' }}
                >
                  {title}
                </h1>
                {headerRight && <div className="shrink-0">{headerRight}</div>}
              </div>

              {subtitle && (
                <p className="text-[15px] sm:text-[16px] text-[#3D3D3D] leading-[1.6] max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </section>

        <main
          id="main-content"
          className="container-smofbar min-h-[60vh] pt-8 pb-16 flex flex-col gap-6"
        >
          {React.Children.toArray(children).map((child, index) => (
            <LazyRevealSection
              key={`${pageId}-sec-${index}`}
              compact
              skeletonVariant={index % 2 === 1 ? 'cards' : 'inline-card'}
              skeletonHeight={index === 0 ? 160 : 240}
              loadDelayMs={200}
            >
              {child}
            </LazyRevealSection>
          ))}
        </main>
      </div>

      <footer className="border-t border-[#E6E6E6] bg-[#F5F5F5] w-full mt-auto">
        <div className="container-smofbar py-7 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 items-center lg:items-start text-center lg:text-left min-w-0">
            <p className="font-semibold text-[#1C1C1C] text-[13px] whitespace-nowrap">
              BPS Kabupaten Bangka Barat ·{' '}
              <span className="text-[#0A58CA] dark:text-[#7DD3FC] tabular-nums">
                {currentMeta?.code || pageId}/{ORDERED_PAGE_IDS.length}
              </span>{' '}
              {currentMeta?.shortTitle || title}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[12px] font-medium text-[#6B6B6B]">
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#1C1C1C] cursor-pointer whitespace-nowrap"
              >
                Kebijakan Privasi
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-[#1C1C1C] cursor-pointer whitespace-nowrap"
              >
                Syarat &amp; Ketentuan
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#1C1C1C] cursor-pointer whitespace-nowrap"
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
              className="btn-white px-3.5"
            >
              <ArrowUp className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" aria-hidden="true" />
              <span>Atas</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="btn-white px-3.5"
            >
              <ChevronLeft className="size-4 text-[#6B6B6B]" aria-hidden="true" />
              <span>
                {prevMeta?.code} {prevMeta?.shortTitle}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="btn-brand px-4"
            >
              <span>
                {pageId === ORDERED_PAGE_IDS[ORDERED_PAGE_IDS.length - 1]
                  ? 'Kembali ke 01 Beranda'
                  : `${nextMeta?.code} ${nextMeta?.shortTitle}`}
              </span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
