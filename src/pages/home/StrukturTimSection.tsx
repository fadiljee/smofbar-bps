import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, X, ZoomIn } from 'lucide-react';
import { LazyRevealSection } from '../../components';

const DEFAULT_STRUKTUR_IMAGE = '/images/struktur-tim-kerja.png';

export function StrukturTimSection() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeImageSrc = previewUrl || DEFAULT_STRUKTUR_IMAGE;

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return nextUrl;
    });
    setImageError(false);
  };

  return (
    <LazyRevealSection
      id="section-struktur"
      className="bg-[#e7f0e4]"
      skeletonVariant="sage"
      skeletonHeight={540}
      loadDelayMs={380}
    >
      <section
        className="bg-[#e7f0e4] relative shrink-0 w-full"
        data-node-id="1:152"
        data-name="Section 04 / Struktur Tim Kerja (Sage)"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[24px]" data-node-id="1:153">
            <div className="flex flex-col gap-[6px]">
              <p className="font-fira font-medium text-[#0c343d] text-[11.5px] tracking-[1px]">
                TATA KELOLA ORGANISASI / BERAKHLAK
              </p>
              <h2 className="font-jakarta font-extrabold text-[#0c343d] text-[28px] sm:text-[34px] tracking-[-0.8px]">
                Struktur Tim Kerja BPS Kabupaten Bangka Barat
              </h2>
            </div>

            {/* Single Photo-Based Org Chart Frame */}
            <div
              className="bg-white border border-[#c4d5c0] rounded-[14px] overflow-hidden w-full"
              data-node-id="1:1722"
            >
              <div className="border-b border-[#e2eae8] px-[18px] sm:px-[22px] py-[12px] flex flex-wrap items-center justify-between gap-3 bg-[#f7f9f8]">
                <p className="font-fira font-bold text-[#0c343d] text-[11px] tracking-[0.6px]">
                  BAGAN STRUKTUR TIM KERJA BPS KABUPATEN BANGKA BARAT
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    id="struktur-photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="struktur-photo-input"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className="bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[44px] rounded-[8px] px-[14px] py-[8px] font-jakarta font-bold text-[12.5px] text-[#134f5c] inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c343d]"
                  >
                    <ImagePlus className="size-4" aria-hidden="true" />
                    <span>Pilih Foto</span>
                  </label>

                  {!imageError && (
                    <button
                      type="button"
                      onClick={() => setIsZoomOpen(true)}
                      className="bg-[#0c343d] hover:bg-[#134f5c] min-h-[44px] rounded-[8px] px-[14px] py-[8px] font-jakarta font-bold text-[12.5px] text-[#f8faf9] inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0c343d]"
                    >
                      <ZoomIn className="size-4 text-[#facc15]" aria-hidden="true" />
                      <span>Perbesar</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="p-[16px] sm:p-[24px] flex items-center justify-center bg-white">
                {!imageError ? (
                  <img
                    src={activeImageSrc}
                    alt="Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
                    onError={() => setImageError(true)}
                    onClick={() => setIsZoomOpen(true)}
                    className="w-full max-h-[680px] object-contain rounded-[8px] cursor-zoom-in"
                  />
                ) : (
                  <div className="w-full min-h-[340px] rounded-[10px] border border-dashed border-[#b6c9b2] bg-[#f7f9f8] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-4">
                    <div className="size-12 rounded-[10px] bg-[#e7f0e4] border border-[#c4d5c0] flex items-center justify-center text-[#0c343d]">
                      <ImagePlus className="size-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 max-w-[540px]">
                      <h3 className="font-jakarta font-bold text-[17px] text-[#0e1d21]">
                        Foto Bagan Struktur Tim Kerja Belum Terpasang
                      </h3>
                      <p className="font-jakarta text-[13.5px] text-[#3d5258] leading-relaxed">
                        Simpan gambar bagan struktur ke{' '}
                        <code className="font-fira text-[12px] bg-white border border-[#d6e0de] px-1.5 py-0.5 rounded-[4px] text-[#0c343d]">
                          public/images/struktur-tim-kerja.png
                        </code>{' '}
                        atau klik tombol di bawah untuk pratinjau langsung dari perangkat Anda.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-[#134f5c] hover:bg-[#0c343d] min-h-[44px] rounded-[8px] px-[18px] py-[10px] font-jakarta font-bold text-[13px] text-[#f8faf9] inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c]"
                    >
                      <ImagePlus className="size-4 text-[#facc15]" aria-hidden="true" />
                      <span>Pilih Foto Struktur</span>
                    </button>
                  </div>
                )}
              </div>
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
          className="fixed inset-0 z-50 bg-[#0e1d21]/85 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[1280px] w-full max-h-[90vh] bg-white border border-[#d6e0de] rounded-[14px] overflow-hidden flex flex-col"
          >
            <div className="px-4 py-3 border-b border-[#e2eae8] flex items-center justify-between bg-[#f7f9f8]">
              <p className="font-fira font-bold text-[11.5px] text-[#0c343d]">
                STRUKTUR TIM KERJA BPS KABUPATEN BANGKA BARAT
              </p>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Tutup pratinjau struktur"
                className="bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[44px] min-w-[44px] rounded-[8px] flex items-center justify-center text-[#0e1d21] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c343d]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 overflow-auto flex items-center justify-center bg-white">
              <img
                src={activeImageSrc}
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
