import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ApiLoadingCard, LazyRevealSection } from '../../components';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { ApiSlide } from '../../types';

export function PotretStatistikSection() {
  const { data, loading } = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=potret');
  const slides = data?.data ?? [];

  const { index, setIndex, next, prev } = useAutoSlide({
    total: Math.max(1, slides.length),
    intervalMs: 5500,
  });

  const current = slides[index] || slides[0];

  return (
    <LazyRevealSection
      id="section-potret"
      className="bg-[#f7f9f8]"
      skeletonVariant="potret"
      skeletonHeight={460}
      loadDelayMs={380}
    >
      <section
        className="bg-[#f7f9f8] relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
            <div className="space-y-2">
              <p className="font-fira font-medium text-[11.5px] text-[#134f5c] tracking-[1px]">
                RINGKASAN INDIKATOR MAKRO DAERAH ({slides.length} SLIDE • REST API)
              </p>
              <h2 className="font-display font-extrabold text-[length:var(--fs-section)] text-[#0e1d21] leading-tight">
                Potret Statistik Bangka Barat
              </h2>
            </div>

            {loading ? (
              <ApiLoadingCard label="Memuat slide Potret Statistik..." />
            ) : !current ? (
              <p className="font-jakarta text-[13.5px] text-[#546a70]">
                Belum ada slide Potret Statistik aktif.
              </p>
            ) : (
              <div className="bg-white border border-[#d6e0de] rounded-[14px] p-6 flex flex-col gap-5">
                <div className="bg-[#0c343d] text-white rounded-[12px] p-6 sm:p-8 flex flex-col gap-3 min-h-[220px] justify-center">
                  <span className="font-fira font-bold text-[#facc15] text-[11px]">
                    SLIDE {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                  <h3 className="font-display font-extrabold text-[24px] sm:text-[30px] leading-tight">
                    {current.title}
                  </h3>
                  {current.caption && (
                    <p className="font-jakarta text-[14.5px] text-[#c2d8dc] leading-relaxed max-w-3xl">
                      {current.caption}
                    </p>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setIndex(idx)}
                          className={`min-h-[36px] min-w-[36px] rounded-[8px] font-fira text-[11px] font-bold ${
                            index === idx
                              ? 'bg-[#0c343d] text-[#facc15]'
                              : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258]'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Slide Sebelumnya"
                        className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] min-h-[40px] min-w-[40px] rounded-[8px] flex items-center justify-center"
                      >
                        <ChevronLeft aria-hidden="true" className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        className="bg-[#134f5c] hover:bg-[#0c343d] text-white min-h-[40px] px-4 rounded-[8px] font-jakarta font-bold text-[12px] flex items-center gap-1"
                      >
                        <span>Berikutnya</span>
                        <ChevronRight aria-hidden="true" className="size-3.5 text-[#facc15]" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
