import React from 'react';
import {
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
  MapPinIcon,
  PauseIcon as Pause,
  PlayIcon as Play,
} from '@heroicons/react/24/outline';
import { PotretSlideVisual } from '../../components';
import { POTRET_SLIDES } from '../../data/portalData';
import { useAutoSlide } from '../../hooks';

const MACRO_INDICATORS = [
  { code: 'IPM', value: '69,60', label: 'Indeks Pembangunan Manusia', note: 'Kualitas Hidup', positive: true },
  { code: 'DEM', value: '206.786', label: 'Jumlah Penduduk (Jiwa)', note: 'Demografi Daerah', positive: false },
  { code: 'KEM', value: '2,75%', label: 'Kemiskinan Terendah se-Babel', note: 'Kesejahteraan', positive: true },
  { code: 'TKR', value: '41,59%', label: 'Pekerja Sektor Pertanian', note: 'Lapangan Usaha', positive: false },
];

export function PotretStatistikSection() {
  const { index, setIndex, paused, next, prev, togglePause } = useAutoSlide({
    total: POTRET_SLIDES.length,
    intervalMs: 5500,
  });

  const potretSlide = index + 1;
  const currentPotret = POTRET_SLIDES[index] || POTRET_SLIDES[0];

  return (
    <section
      id="section-potret"
      className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full"
      data-node-id="1:159"
      data-name="Section 05 / Potret Statistik Bangka Barat"
    >
      <div className="container-smofbar flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="label-kartu">Ringkasan indikator makro daerah</p>
            <h2
              className="font-display font-bold text-[#1C1C1C] leading-[1.15]"
              style={{ fontSize: 'var(--fs-section)' }}
            >
              Potret Statistik Bangka Barat
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#3D3D3D] max-w-md leading-relaxed">
            Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan struktur
            lapangan usaha Kabupaten Bangka Barat.
          </p>
        </div>

        {/* Full-Width BPS Office Photo Banner */}
        <div className="relative w-full h-[240px] sm:h-[340px] lg:h-[420px] rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#1C1C1C] ring-4 ring-white shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)]">
          <img
            src="/images/kantor-bps.jpg"
            alt="Gedung Kantor Badan Pusat Statistik Kabupaten Bangka Barat di Mentok"
            loading="lazy"
            className="size-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1C1C1C]/75 via-[#1C1C1C]/20 to-transparent"
          />
          <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-semibold text-[#1C1C1C] shadow-sm ring-1 ring-black/5">
            <MapPinIcon aria-hidden="true" className="size-3.5 text-[#0F9D8A]" />
            <span>Mentok · BPS 1903</span>
          </div>
          <div className="absolute inset-x-5 sm:inset-x-7 bottom-4 sm:bottom-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left">
            <div>
              <p className="font-display font-bold text-white text-[18px] sm:text-[22px] leading-snug">
                Gedung Kantor BPS Kabupaten Bangka Barat
              </p>
              <p className="text-[12.5px] sm:text-[13px] text-white/85">
                Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Belo Laut, Mentok
              </p>
            </div>
            <span className="self-start sm:self-auto rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11.5px] font-semibold text-[#0F9D8A] tabular-nums shrink-0">
              TA 2024/2025
            </span>
          </div>
        </div>

        {/* 4 Metric Cards (§6.7) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MACRO_INDICATORS.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-black/5 flex flex-col justify-between h-full"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-medium text-[#9B9B9B]">{item.note}</p>
                <span className="rounded-full bg-[#F0F0F0] px-2 py-0.5 text-[11px] font-semibold text-[#3D3D3D] tabular-nums">
                  {item.code}
                </span>
              </div>
              <p className="mt-3 text-[32px] font-bold leading-none tracking-tight text-[#1C1C1C] tabular-nums">
                {item.value}
              </p>
              <span
                className={`mt-4 inline-flex self-start rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
                  item.positive
                    ? 'bg-[#D6F5DC] text-[#2E9E4F]'
                    : 'bg-[#DDF1EC] text-[#0F9D8A]'
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Slider Card (§7: rounded-[28px] with white ring + soft shadow) */}
        <div
          className="rounded-[28px] bg-white p-4 sm:p-5 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] ring-4 ring-white flex flex-col gap-4 w-full"
          data-node-id="1:1775"
        >
          <div
            className="border border-[#E6E6E6] min-h-[340px] sm:h-[420px] relative rounded-[20px] shrink-0 w-full overflow-hidden bg-[#F5F5F5]"
            data-node-id="1:1776"
          >
            <PotretSlideVisual slideNumber={potretSlide} />
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 w-full"
            data-node-id="1:1777"
          >
            <p className="text-[12px] font-semibold text-[#9B9B9B] tabular-nums">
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
                        ? 'bg-[#1C1C1C] text-white font-semibold'
                        : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0F9D8A] font-medium'
                    } cursor-pointer rounded-full min-h-9 min-w-9 px-2 flex items-center justify-center text-[12px] tabular-nums transition-colors`}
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
                className="btn-white size-10 px-0 rounded-full"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                className="btn-brand px-4"
              >
                <span>Berikutnya</span>
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={togglePause}
                aria-label={
                  paused ? 'Putar rotasi otomatis potret' : 'Jeda rotasi otomatis potret'
                }
                className="btn-white px-3.5"
              >
                {paused ? (
                  <>
                    <Play className="size-3.5 fill-current" aria-hidden="true" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3.5 fill-current" aria-hidden="true" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
