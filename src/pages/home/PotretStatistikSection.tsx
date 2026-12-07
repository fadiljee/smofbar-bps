import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { LazyRevealSection, PotretSlideVisual } from '../../components';
import { POTRET_SLIDES } from '../../data/portalData';
import { useAutoSlide } from '../../hooks';

const MACRO_INDICATORS = [
  { code: 'IPM', value: '69,60', label: 'Indeks Pembangunan Manusia', note: 'Kualitas Hidup' },
  { code: 'DEM', value: '206.786', label: 'Jumlah Penduduk (Jiwa)', note: 'Demografi Daerah' },
  { code: 'KEM', value: '2,75%', label: 'Kemiskinan Terendah se-Babel', note: 'Kesejahteraan' },
  { code: 'TKR', value: '41,59%', label: 'Pekerja Sektor Pertanian', note: 'Lapangan Usaha' },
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
      className="bg-[#f6f5f2]"
      skeletonVariant="potret"
      skeletonHeight={600}
      loadDelayMs={320}
    >
      <section
        className="bg-[#f6f5f2] relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[64px] sm:py-[80px] flex flex-col gap-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-fira font-medium text-[11px] text-[#5a5c55] tracking-[0.08em]">
                RINGKASAN INDIKATOR MAKRO DAERAH
              </p>
              <h2 className="font-display font-medium text-[length:var(--fs-section)] text-[#111210] leading-[1.1]">
                Potret Statistik Bangka Barat
              </h2>
            </div>
            <p className="font-jakarta text-[14px] text-[#5a5c55] max-w-md">
              Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan struktur
              lapangan usaha Kabupaten Bangka Barat.
            </p>
          </div>

          {/* Artify "Hot right now" 4-Card Macro Gallery Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MACRO_INDICATORS.map((item, idx) => (
              <div
                key={item.label}
                className={`rounded-[22px] p-5 flex flex-col justify-between gap-6 border ${
                  idx === 0
                    ? 'bg-[#111210] border-[#111210] text-white'
                    : 'bg-white border-[#e4e3de] text-[#111210]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-fira font-bold text-[10.5px] px-2.5 py-1 rounded-full ${
                      idx === 0
                        ? 'bg-[#c8f135] text-[#111210]'
                        : 'bg-[#f6f5f2] text-[#5a5c55]'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span
                    className={`font-jakarta text-[11.5px] ${
                      idx === 0 ? 'text-[#a8aaa2]' : 'text-[#5a5c55]'
                    }`}
                  >
                    {item.note}
                  </span>
                </div>
                <div>
                  <p className="font-display font-semibold text-[32px] leading-none tabular-nums">
                    {item.value}
                  </p>
                  <p
                    className={`font-jakarta text-[13px] mt-2 leading-snug ${
                      idx === 0 ? 'text-[#d8d9d4]' : 'text-[#5a5c55]'
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Showcase */}
          <div
            className="bg-white border border-[#e4e3de] flex flex-col gap-4 items-start p-4 sm:p-5 rounded-[24px] w-full"
            data-node-id="1:1775"
          >
            <div
              className="border border-[#e4e3de] min-h-[340px] sm:h-[420px] relative rounded-[18px] shrink-0 w-full overflow-hidden"
              data-node-id="1:1776"
            >
              <PotretSlideVisual slideNumber={potretSlide} />
            </div>

            {/* Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 w-full"
              data-node-id="1:1777"
            >
              <p className="font-fira font-semibold text-[#111210] text-[11px] tabular-nums">
                {currentPotret.code}
              </p>

              {/* Slide Dots 1..8 */}
              <div
                className="flex flex-wrap gap-1.5 items-center"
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
                          ? 'bg-[#111210] text-[#c8f135] font-bold'
                          : 'bg-[#f6f5f2] hover:bg-[#efeee9] text-[#5a5c55] font-medium'
                      } cursor-pointer rounded-full min-h-[38px] min-w-[38px] px-2 flex items-center justify-center font-fira text-[11px] tabular-nums transition-colors`}
                    >
                      {slideItem.slide}
                    </button>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex gap-2 items-center" data-node-id="1:1796">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Slide Sebelumnya"
                  className="bg-[#f6f5f2] hover:bg-[#efeee9] border border-[#e4e3de] cursor-pointer size-[42px] rounded-full flex items-center justify-center text-[#111210] transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="group bg-[#111210] hover:bg-[#262823] cursor-pointer min-h-[42px] rounded-full px-4 py-2 font-jakarta font-medium text-white text-[12.5px] flex items-center gap-1.5 transition-colors"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="size-3.5 text-[#c8f135]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={
                    paused ? 'Putar rotasi otomatis potret' : 'Jeda rotasi otomatis potret'
                  }
                  className="bg-white hover:bg-[#f6f5f2] border border-[#d8d6cf] min-h-[42px] rounded-full px-3.5 py-2 font-fira font-semibold text-[#111210] text-[11px] cursor-pointer flex items-center gap-1.5 transition-colors"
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
      </section>
    </LazyRevealSection>
  );
}
