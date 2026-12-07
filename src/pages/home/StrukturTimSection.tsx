import React, { useEffect, useState } from 'react';
import { ImageIcon, X, ZoomIn } from 'lucide-react';
import { LazyRevealSection } from '../../components';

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
      className="bg-[#e7f5dc]"
      skeletonVariant="sage"
      skeletonHeight={540}
      loadDelayMs={320}
    >
      <section
        className="bg-[#e7f5dc] relative shrink-0 w-full"
        data-node-id="1:152"
        data-name="Section 04 / Struktur Tim Kerja"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[64px] sm:py-[80px]">
          <div className="flex flex-col gap-6" data-node-id="1:153">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-fira font-medium text-[#475239] text-[11px] tracking-[0.08em]">
                  TATA KELOLA ORGANISASI • BERAKHLAK
                </p>
                <h2 className="font-display font-medium text-[#1f2618] text-[length:var(--fs-section)] leading-[1.1]">
                  Struktur Tim Kerja BPS Kabupaten Bangka Barat
                </h2>
              </div>

              {!imageError && (
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="bg-[#262e1e] hover:bg-[#5a6743] min-h-[44px] rounded-full px-5 py-2 font-jakarta font-medium text-[13px] text-[#e7f5dc] inline-flex items-center gap-2 cursor-pointer transition-colors self-start sm:self-auto"
                >
                  <ZoomIn className="size-4 text-[#cfe1b9]" aria-hidden="true" />
                  <span>Perbesar Bagan</span>
                </button>
              )}
            </div>

            <div
              className="bg-white border border-[#cfe1b9] rounded-[24px] overflow-hidden w-full p-4 sm:p-6"
              data-node-id="1:1722"
            >
              {!imageError ? (
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Perbesar Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                  className="w-full flex items-center justify-center cursor-zoom-in rounded-[16px] overflow-hidden"
                >
                  <img
                    src={STRUKTUR_IMAGE_SRC}
                    alt="Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                    onError={() => setImageError(true)}
                    className="w-full max-h-[680px] object-contain"
                  />
                </button>
              ) : (
                <div className="w-full min-h-[280px] rounded-[16px] border border-dashed border-[#b6c99b] bg-[#f4f9ef] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
                  <div className="size-12 rounded-full bg-[#cfe1b9] flex items-center justify-center text-[#1f2618]">
                    <ImageIcon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 max-w-[460px]">
                    <h3 className="font-display font-semibold text-[18px] text-[#1f2618]">
                      Bagan Struktur Tim Kerja Sedang Disiapkan
                    </h3>
                    <p className="font-jakarta text-[13.5px] text-[#475239] leading-relaxed">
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

      {/* Lightbox Modal */}
      {isZoomOpen && !imageError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Penuh Struktur Tim Kerja"
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#1f2618]/85 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[1280px] w-full max-h-[90vh] bg-white border border-[#cfe1b9] rounded-[22px] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-[#cfe1b9] flex items-center justify-between bg-[#f4f9ef]">
              <p className="font-fira font-semibold text-[11.5px] text-[#1f2618]">
                STRUKTUR TIM KERJA BPS KABUPATEN BANGKA BARAT
              </p>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Tutup pratinjau struktur"
                className="bg-white hover:bg-[#e7f5dc] border border-[#b6c99b] size-[40px] rounded-full flex items-center justify-center text-[#1f2618] cursor-pointer transition-colors"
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
