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
      skeletonHeight={620}
      loadDelayMs={380}
    >
      <section
        className="bg-[#f7f9f8] relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[80px]">
          <div
            className="max-w-[1280px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-8"
            data-node-id="1:160"
          >
            {/* Macro Data Rail (Left) */}
            <div
              className="w-full xl:w-[464px] flex flex-col gap-[22px] items-start"
              data-node-id="1:161"
            >
              <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                RINGKASAN INDIKATOR MAKRO DAERAH
              </p>
              <h2 className="font-display font-extrabold leading-[1.15] text-[length:var(--fs-section)] text-[#1e2f34]">
                Potret Statistik Bangka Barat
              </h2>
              <p className="font-jakarta font-normal leading-[24px] text-[15px] text-[#3d5258]">
                Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan
                struktur lapangan usaha Kabupaten Bangka Barat.
              </p>

              <div className="grid grid-cols-2 gap-[14px] w-full">
                {MACRO_INDICATORS.map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-[#d6e0de] rounded-[12px] p-[19px] flex flex-col gap-[4px]"
                  >
                    <span className="font-jakarta font-extrabold text-[28px] text-[#134f5c] tabular-nums">
                      {item.value}
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* PotretStatistikCarousel (Right) */}
            <div
              className="bg-white border border-[#d6e0de] flex flex-col gap-[12px] min-h-[420px] sm:min-h-[508px] items-start p-3.5 sm:p-[19px] rounded-[16px] w-full xl:w-[778px] shrink-0"
              data-node-id="1:1775"
            >
              <div
                className="border border-[#e2eae8] min-h-[360px] sm:h-[418px] relative rounded-[12px] shrink-0 w-full overflow-hidden"
                data-node-id="1:1776"
              >
                <PotretSlideVisual slideNumber={potretSlide} />
              </div>

              {/* Toolbar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 w-full"
                data-node-id="1:1777"
              >
                <p className="font-fira font-bold text-[#0e1d21] text-[11px]">
                  {currentPotret.code}
                </p>

                {/* Slide Dots 1..8 */}
                <div className="flex gap-[4px] items-center" data-node-id="1:1779">
                  {POTRET_SLIDES.map((slideItem, idx) => {
                    const active = index === idx;
                    return (
                      <button
                        key={slideItem.slide}
                        onClick={() => setIndex(idx)}
                        className={`${
                          active
                            ? 'bg-[#0c343d] text-[#facc15] font-bold'
                            : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258] font-medium'
                        } cursor-pointer rounded-[6px] size-[28px] flex items-center justify-center font-fira text-[11px] transition-colors`}
                      >
                        {slideItem.slide}
                      </button>
                    );
                  })}
                </div>

                {/* Controls */}
                <div className="flex gap-[6px] items-center" data-node-id="1:1796">
                  <button
                    onClick={prev}
                    aria-label="Slide Sebelumnya"
                    className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] cursor-pointer h-[32px] w-[32px] rounded-[8px] flex items-center justify-center text-[#0e1d21] transition-colors"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    onClick={next}
                    className="group bg-[#134f5c] hover:bg-[#196373] cursor-pointer h-[32px] rounded-[8px] px-[12px] py-[6px] font-jakarta font-bold text-white text-[12px] flex items-center gap-1 transition-colors"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                  <button
                    onClick={togglePause}
                    className="bg-white hover:bg-[#eef3f1] border border-[rgba(19,79,92,0.35)] h-[32px] rounded-[999px] px-[11px] py-[7px] font-fira font-bold text-[#134f5c] text-[10px] cursor-pointer flex items-center gap-1 transition-colors"
                  >
                    {paused ? (
                      <>
                        <Play className="size-2.5 fill-current" />
                        <span>Putar</span>
                      </>
                    ) : (
                      <>
                        <Pause className="size-2.5 fill-current" />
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
