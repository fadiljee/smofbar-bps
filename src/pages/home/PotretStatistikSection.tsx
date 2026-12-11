import React, { useMemo } from 'react';
import {
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
} from '@heroicons/react/24/outline';
import { PotretSlideVisual } from '../../components';
import { POTRET_SLIDES } from '../../data/portalData';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { ApiSlide } from '../../types';

const MACRO_INDICATORS = [
  { code: 'IPM', value: '69,60', label: 'Indeks Pembangunan Manusia', note: 'Kualitas Hidup', positive: true },
  { code: 'DEM', value: '206.786', label: 'Jumlah Penduduk (Jiwa)', note: 'Demografi Daerah', positive: false },
  { code: 'KEM', value: '2,75%', label: 'Kemiskinan Terendah se-Babel', note: 'Kesejahteraan', positive: true },
  { code: 'TKR', value: '41,59%', label: 'Pekerja Sektor Pertanian', note: 'Lapangan Usaha', positive: false },
];

export function PotretStatistikSection() {
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=potret');
  const apiSlides = useMemo(
    () => (slidesRes.data?.data ?? []).filter((s) => s.is_active !== false),
    [slidesRes.data]
  );

  const slides = useMemo(() => {
    if (apiSlides.length > 0) {
      return apiSlides.map((s, idx) => ({
        slide: idx + 1,
        code: `SLIDE ${String(idx + 1).padStart(2, '0')} / ${String(apiSlides.length).padStart(2, '0')}`,
        title: s.title,
        caption: s.caption ?? '',
        imageUrl: s.image_url,
        fromApi: true,
      }));
    }
    return POTRET_SLIDES.map((s) => ({
      slide: s.slide,
      code: s.code,
      title: s.title,
      caption: '',
      imageUrl: '',
      fromApi: false,
    }));
  }, [apiSlides]);

  const { index, setIndex, next, prev } = useAutoSlide({
    total: slides.length,
    intervalMs: 5500,
  });

  const safeIndex = index < slides.length ? index : 0;
  const potretSlide = safeIndex + 1;
  const currentPotret = slides[safeIndex] || slides[0];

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

        {/* 4 Metric Cards (§6.7) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MACRO_INDICATORS.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-black/5 flex flex-col justify-between h-full"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-medium text-[#6B6B6B]">{item.note}</p>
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
            {currentPotret.fromApi && currentPotret.imageUrl ? (
              <div className="relative w-full h-full min-h-[340px] sm:h-[420px]">
                <img
                  src={currentPotret.imageUrl}
                  alt={currentPotret.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86CDB9]">
                    {currentPotret.code}
                  </p>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold leading-snug">
                    {currentPotret.title}
                  </h3>
                  {currentPotret.caption && (
                    <p className="mt-1 text-xs sm:text-sm text-white/85 line-clamp-2 max-w-2xl">
                      {currentPotret.caption}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <PotretSlideVisual slideNumber={potretSlide} />
            )}
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 w-full"
            data-node-id="1:1777"
          >
            <p className="text-[12px] font-semibold text-[#6B6B6B] tabular-nums">
              {currentPotret.code}
            </p>

            <div
              className="flex flex-wrap gap-1.5 items-center"
              data-node-id="1:1779"
              role="tablist"
              aria-label="Pilih slide potret statistik"
            >
              {slides.map((slideItem, idx) => {
                const active = safeIndex === idx;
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
