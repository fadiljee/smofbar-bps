import React from 'react';
import {
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
  PauseIcon as Pause,
  PlayIcon as Play,
} from '@heroicons/react/24/outline';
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
      className="bg-[#f5f8f1]"
      skeletonVariant="potret"
      skeletonHeight={600}
      loadDelayMs={320}
    >
      <section
        className="bg-[#f5f8f1] relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[64px] sm:py-[80px] flex flex-col gap-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-fira font-medium text-[11px] text-[#375534] tracking-[0.08em]">
                RINGKASAN INDIKATOR MAKRO DAERAH
              </p>
              <h2 className="font-display font-medium text-[length:var(--fs-section)] text-[#0f2a1d] leading-[1.1]">
                Potret Statistik Bangka Barat
              </h2>
            </div>
            <p className="font-jakarta text-[14px] text-[#375534] max-w-md">
              Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan struktur
              lapangan usaha Kabupaten Bangka Barat.
            </p>
          </div>

          {/* 4-Card Macro Gallery Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MACRO_INDICATORS.map((item, idx) => (
              <div
                key={item.label}
                className={`rounded-[22px] p-5 flex flex-col justify-between gap-6 border ${
                  idx === 0
                    ? 'bg-[#0f2a1d] border-[#0f2a1d] text-[#e3eed4]'
                    : 'bg-white border-[#aec3b0] text-[#0f2a1d]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-fira font-bold text-[10.5px] px-2.5 py-1 rounded-full ${
                      idx === 0
                        ? 'bg-[#aec3b0] text-[#0f2a1d]'
                        : 'bg-[#e3eed4] text-[#375534]'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span
                    className={`font-jakarta text-[11.5px] ${
                      idx === 0 ? 'text-[#aec3b0]' : 'text-[#375534]'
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
                      idx === 0 ? 'text-[#aec3b0]' : 'text-[#375534]'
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
            className="bg-white border border-[#aec3b0] flex flex-col gap-4 items-start p-4 sm:p-5 rounded-[24px] w-full"
            data-node-id="1:1775"
          >
            <div
              className="border border-[#aec3b0] min-h-[340px] sm:h-[420px] relative rounded-[18px] shrink-0 w-full overflow-hidden"
              data-node-id="1:1776"
            >
              <PotretSlideVisual slideNumber={potretSlide} />
            </div>

            {/* Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 w-full"
              data-node-id="1:1777"
            >
              <p className="font-fira font-semibold text-[#0f2a1d] text-[11px] tabular-nums">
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
                          ? 'bg-[#0f2a1d] text-[#e3eed4] font-bold'
                          : 'bg-[#e3eed4] hover:bg-[#aec3b0] text-[#375534] font-medium'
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
                  className="bg-[#f5f8f1] hover:bg-[#e3eed4] border border-[#aec3b0] cursor-pointer size-[42px] rounded-full flex items-center justify-center text-[#0f2a1d] transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="group bg-[#0f2a1d] hover:bg-[#375534] cursor-pointer min-h-[42px] rounded-full px-4 py-2 font-jakarta font-medium text-[#e3eed4] text-[12.5px] flex items-center gap-1.5 transition-colors"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="size-3.5 text-[#aec3b0]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={
                    paused ? 'Putar rotasi otomatis potret' : 'Jeda rotasi otomatis potret'
                  }
                  className="bg-white hover:bg-[#e3eed4] border border-[#aec3b0] min-h-[42px] rounded-full px-3.5 py-2 font-fira font-semibold text-[#0f2a1d] text-[11px] cursor-pointer flex items-center gap-1.5 transition-colors"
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
