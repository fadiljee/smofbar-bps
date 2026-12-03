import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { LazyRevealSection, PotretSlideVisual } from '../../components';
import { POTRET_SLIDES } from '../../data/portalData';
import { useAutoSlide } from '../../hooks';

const MACRO_INDICATORS = [
  { value: '69,60', label: 'Indeks Pembangunan Manusia' },
  { value: '206.786', label: 'Jumlah Penduduk (Jiwa)' },
  { value: '2,75%', label: 'Kemiskinan Terendah se-Babel' },
  { value: '41,59%', label: 'Pekerja Sektor Pertanian' },
];

export function PotretStatistikSection() {
  const { index, setIndex, paused, next, prev, togglePause } = useAutoSlide({
    total: POTRET_SLIDES.length,
    intervalMs: 5500,
  });

  const potretSlide = index + 1;
  const currentPotret = POTRET_SLIDES[index] || POTRET_SLIDES[0];

  return (
    <LazyRevealSection
      id="section-potret"
      className="bg-[#f7f9f8]"
      skeletonVariant="potret"
      skeletonHeight={600}
      loadDelayMs={380}
    >
      <section
        className="bg-[#f7f9f8] relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
          <div
            className="max-w-[1280px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-8"
            data-node-id="1:160"
          >
            {/* Macro Data Rail (Left) */}
            <div
              className="w-full xl:w-[464px] flex flex-col gap-[20px] items-start"
              data-node-id="1:161"
            >
              <div className="space-y-2">
                <p className="font-fira font-medium text-[11.5px] text-[#134f5c] tracking-[1px]">
                  RINGKASAN INDIKATOR MAKRO DAERAH
                </p>
                <h2 className="font-jakarta font-extrabold leading-[38px] text-[30px] sm:text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                  Potret Statistik Bangka Barat
                </h2>
                <p className="font-jakarta font-normal leading-[24px] text-[15px] text-[#3d5258]">
                  Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan
                  struktur lapangan usaha Kabupaten Bangka Barat.
                </p>
              </div>

              {/* Unified 2x2 Hairline-Divided Metric Grid */}
              <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-hidden grid grid-cols-2 divide-x divide-y divide-[#e2eae8] w-full">
                {MACRO_INDICATORS.map((item) => (
                  <div key={item.label} className="p-[20px] flex flex-col gap-[4px]">
                    <span className="font-jakarta font-extrabold text-[26px] sm:text-[28px] text-[#134f5c] tabular-nums">
                      {item.value}
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258] leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* PotretStatistikCarousel (Right) */}
            <div
              className="bg-white border border-[#d6e0de] flex flex-col gap-[14px] min-h-[420px] sm:min-h-[508px] items-start p-3.5 sm:p-[18px] rounded-[14px] w-full xl:w-[778px] shrink-0"
              data-node-id="1:1775"
            >
              <div
                className="border border-[#e2eae8] min-h-[360px] sm:h-[418px] relative rounded-[10px] shrink-0 w-full overflow-hidden"
                data-node-id="1:1776"
              >
                <PotretSlideVisual slideNumber={potretSlide} />
              </div>

              {/* Toolbar */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 w-full"
                data-node-id="1:1777"
              >
                <p className="font-fira font-bold text-[#0e1d21] text-[11px] tabular-nums">
                  {currentPotret.code}
                </p>

                {/* Slide Dots 1..8 */}
                <div
                  className="flex flex-wrap gap-[4px] items-center"
                  data-node-id="1:1779"
                  role="tablist"
                  aria-label="Pilih slide potret statistik"
                >
                  {POTRET_SLIDES.map((slideItem, idx) => {
                    const active = index === idx;
                    return (
                      <button
                        key={slideItem.slide}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Slide ${slideItem.slide}: ${slideItem.title}`}
                        onClick={() => setIndex(idx)}
                        className={`${
                          active
                            ? 'bg-[#0c343d] text-[#facc15] font-bold'
                            : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258] font-medium'
                        } cursor-pointer rounded-[8px] min-h-[36px] min-w-[36px] px-2 flex items-center justify-center font-fira text-[11px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]`}
                      >
                        {slideItem.slide}
                      </button>
                    );
                  })}
                </div>

                {/* Controls */}
                <div className="flex gap-[6px] items-center" data-node-id="1:1796">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Slide Sebelumnya"
                    className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] cursor-pointer min-h-[40px] min-w-[40px] rounded-[8px] flex items-center justify-center text-[#0e1d21] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="group bg-[#134f5c] hover:bg-[#0c343d] cursor-pointer min-h-[40px] rounded-[8px] px-[14px] py-[6px] font-jakarta font-bold text-white text-[12px] flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c]"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={togglePause}
                    aria-label={paused ? 'Putar rotasi otomatis potret' : 'Jeda rotasi otomatis potret'}
                    className="bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[40px] rounded-[8px] px-[12px] py-[6px] font-fira font-bold text-[#134f5c] text-[11px] cursor-pointer flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                  >
                    {paused ? (
                      <>
                        <Play className="size-3 fill-current" aria-hidden="true" />
                        <span>Putar</span>
                      </>
                    ) : (
                      <>
                        <Pause className="size-3 fill-current" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
