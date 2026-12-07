import React from 'react';
import {
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
  PauseIcon as Pause,
  PlayIcon as Play,
} from '@heroicons/react/24/outline';
import { LazyRevealSection, PotretSlideVisual } from '../../components';
import { SectionHeading } from '../../components/ui/Eyebrow';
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
      className="bg-white border-t border-[#E4E1DA]"
      skeletonVariant="potret"
      skeletonHeight={600}
      loadDelayMs={320}
    >
      <section
        className="bg-white relative shrink-0 w-full"
        data-node-id="1:159"
        data-name="Section 05 / Potret Statistik Bangka Barat"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="RINGKASAN INDIKATOR MAKRO DAERAH"
              title="Potret Statistik Bangka Barat"
            />
            <p className="font-jakarta text-[14px] text-[#6A6A64] max-w-md leading-relaxed">
              Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan struktur
              lapangan usaha Kabupaten Bangka Barat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {MACRO_INDICATORS.map((item, idx) => (
              <div
                key={item.label}
                className={`rounded-[var(--radius-lg)] p-5 flex flex-col justify-between gap-6 border ${
                  idx === 0
                    ? 'surface-dark bg-[#141414] border-[#141414] text-white'
                    : 'bg-[#F6F3EE] border-[#E4E1DA] text-[#141414]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-fira font-semibold text-[10.5px] px-2.5 py-1 rounded-[var(--radius-pill)] ${
                      idx === 0
                        ? 'bg-[#D4F53C] text-[#141414]'
                        : 'bg-white border border-[#E4E1DA] text-[#141414]'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span
                    className={`font-jakarta text-[11.5px] ${
                      idx === 0 ? 'text-[#B9B7B0]' : 'text-[#6A6A64]'
                    }`}
                  >
                    {item.note}
                  </span>
                </div>
                <div>
                  <p className="font-fira font-semibold text-[30px] leading-none tabular-nums">
                    {item.value}
                  </p>
                  <p
                    className={`font-jakarta text-[13px] mt-2 leading-snug ${
                      idx === 0 ? 'text-[#B9B7B0]' : 'text-[#6A6A64]'
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="bg-[#F6F3EE] border border-[#E4E1DA] flex flex-col gap-4 items-start p-4 sm:p-5 rounded-[var(--radius-lg)] w-full"
            data-node-id="1:1775"
          >
            <div
              className="border border-[#E4E1DA] min-h-[340px] sm:h-[420px] relative rounded-[var(--radius-md)] shrink-0 w-full overflow-hidden bg-white"
              data-node-id="1:1776"
            >
              <PotretSlideVisual slideNumber={potretSlide} />
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 w-full"
              data-node-id="1:1777"
            >
              <p className="font-fira font-semibold text-[#141414] text-[11px] tabular-nums">
                {currentPotret.code}
              </p>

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
                          ? 'bg-[#141414] text-white font-semibold'
                          : 'bg-white hover:bg-[#EBFA9C] text-[#6A6A64] hover:text-[#141414] border border-[#E4E1DA] font-medium'
                      } cursor-pointer rounded-full min-h-[38px] min-w-[38px] px-2 flex items-center justify-center font-fira text-[11px] tabular-nums transition-colors`}
                    >
                      {slideItem.slide}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 items-center" data-node-id="1:1796">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Slide Sebelumnya"
                  className="bg-white hover:border-[#141414] border border-[#E4E1DA] cursor-pointer size-[42px] rounded-full flex items-center justify-center text-[#141414] transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="group bg-[#141414] hover:bg-[#2B2B2B] cursor-pointer min-h-[42px] rounded-[var(--radius-pill)] px-4 py-2 font-jakarta font-medium text-white text-[12.5px] flex items-center gap-1.5 transition-colors"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="size-3.5 text-[#D4F53C]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={
                    paused ? 'Putar rotasi otomatis potret' : 'Jeda rotasi otomatis potret'
                  }
                  className="bg-white hover:border-[#141414] border border-[#E4E1DA] min-h-[42px] rounded-[var(--radius-pill)] px-3.5 py-2 font-fira font-semibold text-[#141414] text-[11px] cursor-pointer flex items-center gap-1.5 transition-colors"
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
