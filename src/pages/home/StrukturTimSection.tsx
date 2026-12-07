import React, { useEffect, useState } from 'react';
import {
  MagnifyingGlassPlusIcon as ZoomIn,
  PhotoIcon as ImageIcon,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { LazyRevealSection } from '../../components';
import { SectionHeading } from '../../components/ui/Eyebrow';

const STRUKTUR_IMAGE_SRC = '/images/struktur-tim-kerja.png';

export function StrukturTimSection() {
  const [imageError, setImageError] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    if (!isZoomOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsZoomOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomOpen]);

  return (
    <LazyRevealSection
      id="section-struktur"
      className="bg-[#F6F3EE]"
      skeletonVariant="sage"
      skeletonHeight={540}
      loadDelayMs={320}
    >
      <section
        className="bg-[#F6F3EE] relative shrink-0 w-full"
        data-node-id="1:152"
        data-name="Section 04 / Struktur Tim Kerja"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col gap-6" data-node-id="1:153">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <SectionHeading
                eyebrow="TATA KELOLA ORGANISASI · BERAKHLAK"
                title="Struktur Tim Kerja BPS Kabupaten Bangka Barat"
              />

              {!imageError && (
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="bg-[#141414] hover:bg-[#2B2B2B] min-h-[44px] rounded-[var(--radius-pill)] px-5 py-2 font-jakarta font-medium text-[13px] text-white inline-flex items-center gap-2 cursor-pointer transition-colors self-start sm:self-auto"
                >
                  <ZoomIn className="size-4 text-[#D4F53C]" aria-hidden="true" />
                  <span>Perbesar Bagan</span>
                </button>
              )}
            </div>

            <div
              className="bg-white border border-[#E4E1DA] rounded-[var(--radius-lg)] overflow-hidden w-full p-4 sm:p-6"
              data-node-id="1:1722"
            >
              {!imageError ? (
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Perbesar Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                  className="w-full flex items-center justify-center cursor-zoom-in rounded-[var(--radius-md)] overflow-hidden"
                >
                  <img
                    src={STRUKTUR_IMAGE_SRC}
                    alt="Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="w-full max-h-[680px] object-contain"
                  />
                </button>
              ) : (
                <div className="w-full min-h-[280px] rounded-[var(--radius-md)] border border-dashed border-[#CFCBC2] bg-[#F6F3EE] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
                  <div className="size-12 rounded-full bg-[#EBFA9C] flex items-center justify-center text-[#141414]">
                    <ImageIcon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 max-w-[460px]">
                    <h3 className="font-display font-medium text-[18px] text-[#141414]">
                      Bagan Struktur Tim Kerja Sedang Disiapkan
                    </h3>
                    <p className="font-jakarta text-[13.5px] text-[#6A6A64] leading-relaxed">
                      Bagan struktur tim kerja BPS Kabupaten Bangka Barat akan ditampilkan di area
                      ini.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {isZoomOpen && !imageError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Penuh Struktur Tim Kerja"
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#141414]/85 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[1280px] w-full max-h-[90vh] bg-white border border-[#E4E1DA] rounded-[var(--radius-lg)] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-[#E4E1DA] flex items-center justify-between bg-[#F6F3EE]">
              <p className="font-fira font-semibold text-[11.5px] text-[#141414]">
                STRUKTUR TIM KERJA BPS KABUPATEN BANGKA BARAT
              </p>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Tutup pratinjau struktur"
                className="bg-white hover:bg-[#E4E1DA] border border-[#E4E1DA] size-[40px] rounded-full flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 overflow-auto flex items-center justify-center bg-white">
              <img
                src={STRUKTUR_IMAGE_SRC}
                alt="Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                className="max-w-full max-h-[78vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </LazyRevealSection>
  );
}
