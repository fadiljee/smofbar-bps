import React, { useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight as ArrowUpRightIcon,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { PotretSlideVisual } from '../../components';
import { sanitizeHref } from '../../components/common/ApiStateFeedback';
import { POTRET_SLIDES } from '../../data/portalData';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { ApiMacroIndicator, ApiSlide } from '../../types';

export interface MacroIndicatorView {
  id: string | number;
  code: string;
  value: string;
  label: string;
  note: string;
  period: string | null;
  sourceUrl: string | null;
  tone: 'success' | 'brand';
}

export const DEFAULT_MACRO_INDICATORS: MacroIndicatorView[] = [
  { id: 'def-1', code: 'IPM', value: '69,60', label: 'Indeks Pembangunan Manusia', note: 'Kualitas Hidup', period: null, sourceUrl: null, tone: 'success' },
  { id: 'def-2', code: 'DEM', value: '206.786', label: 'Jumlah Penduduk (Jiwa)', note: 'Demografi Daerah', period: null, sourceUrl: null, tone: 'brand' },
  { id: 'def-3', code: 'KEM', value: '2,75%', label: 'Kemiskinan Terendah se-Babel', note: 'Kesejahteraan', period: null, sourceUrl: null, tone: 'success' },
  { id: 'def-4', code: 'TKR', value: '41,59%', label: 'Pekerja Sektor Pertanian', note: 'Lapangan Usaha', period: null, sourceUrl: null, tone: 'brand' },
];

export function PotretStatistikSection() {
  const prefersReduced = useReducedMotion();
  const indicatorsRes = useApiQuery<{ data: ApiMacroIndicator[] }>('/api/macro-indicators');
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=potret');

  const indicators = useMemo<MacroIndicatorView[]>(() => {
    const rows = indicatorsRes.data?.data;
    if (!Array.isArray(rows)) return DEFAULT_MACRO_INDICATORS;
    const active = rows.filter((item) => item.is_active !== false);
    return active.map((item) => ({
      id: item.id,
      code: item.code,
      value: item.value,
      label: item.label,
      note: item.note,
      period: item.period,
      sourceUrl: item.source_url,
      tone: item.tone === 'success' ? 'success' : 'brand',
    }));
  }, [indicatorsRes.data]);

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
    if (slidesRes.data !== null && !slidesRes.error) {
      return [];
    }
    return POTRET_SLIDES.map((s) => ({
      slide: s.slide,
      code: s.code,
      title: s.title,
      caption: '',
      imageUrl: '',
      fromApi: false,
    }));
  }, [apiSlides, slidesRes.data, slidesRes.error]);

  const { index, setIndex, paused, togglePause, next, prev } = useAutoSlide({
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
        {indicators.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {indicators.map((item, idx) => {
            const safeUrl = item.sourceUrl ? sanitizeHref(item.sourceUrl) : null;
            const hasLink = Boolean(safeUrl && safeUrl !== '#');
            const cardBody = (
              <>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-medium text-[#6B6B6B] truncate">
                    {item.note}
                    {item.period ? ` · ${item.period}` : ''}
                  </p>
                  <span className="rounded-full bg-[#F0F0F0] px-2 py-0.5 text-[11px] font-semibold text-[#3D3D3D] tabular-nums shrink-0">
                    {item.code}
                  </span>
                </div>
                <p className="mt-3 text-[32px] font-bold leading-none tracking-tight text-[#1C1C1C] tabular-nums">
                  {item.value}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
                      item.tone === 'success'
                        ? 'bg-[#D6F5DC] text-[#2E9E4F]'
                        : 'bg-[#E8F3FF] text-[#0A58CA]'
                    }`}
                  >
                    {item.label}
                  </span>
                  {hasLink && (
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-4 text-[#0A58CA] opacity-65 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[background-color,border-color,color,box-shadow,transform,opacity] shrink-0"
                    />
                  )}
                </div>
                <motion.div
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : idx * 0.06 + 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mt-4 h-[2.5px] w-full rounded-full origin-left ${
                    item.tone === 'success'
                      ? 'bg-[#2E9E4F]/70 dark:bg-[#34D399]/70'
                      : 'bg-[#0B63CE]/75 dark:bg-[#60A5FA]/75'
                  }`}
                />
              </>
            );

            return (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.3,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                {hasLink && safeUrl ? (
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Lihat sumber data ${item.label}`}
                    className="group rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-black/5 hover:ring-[#60A5FA] hover:shadow-card transition-[background-color,border-color,color,box-shadow,transform,opacity] flex flex-col justify-between h-full"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <div className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-black/5 flex flex-col justify-between h-full">
                    {cardBody}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
        )}

        {/* Slider Card (§7: rounded-[28px] with white ring + soft shadow) */}
        {currentPotret && (
        <div
          className="rounded-[28px] bg-white p-4 sm:p-5 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] ring-4 ring-white flex flex-col gap-4 w-full"
          data-node-id="1:1775"
        >
          <div
            className="border border-[#E6E6E6] h-[340px] sm:h-[420px] relative rounded-[20px] shrink-0 w-full overflow-hidden bg-[#F5F5F5]"
            data-node-id="1:1776"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`potret-slide-${potretSlide}-${currentPotret.imageUrl || 'visual'}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                {currentPotret.fromApi && currentPotret.imageUrl ? (
                  <div className="relative w-full h-full">
                    <img
                      src={currentPotret.imageUrl}
                      alt={currentPotret.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 sm:left-5 sm:right-auto sm:bottom-5 sm:max-w-2xl rounded-[18px] bg-[#141414]/65 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/25 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] px-4 py-3.5 sm:px-5 sm:py-4 text-white">
                      <h3 className="text-white text-base sm:text-xl font-bold leading-snug tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                        {currentPotret.title}
                      </h3>
                      {currentPotret.caption && (
                        <p className="mt-1 text-xs sm:text-sm text-white/90 line-clamp-2 leading-relaxed">
                          {currentPotret.caption}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <PotretSlideVisual slideNumber={potretSlide} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 w-full"
            data-node-id="1:1777"
          >
            <p className="text-[12px] font-semibold text-[#1C1C1C] tabular-nums">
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
                        ? 'bg-[#0B63CE] text-white font-semibold'
                        : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] font-medium'
                    } cursor-pointer rounded-full min-h-9 min-w-9 px-2 flex items-center justify-center text-[12px] tabular-nums transition-colors`}
                  >
                    {slideItem.slide}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 items-center" data-node-id="1:1796">
              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={paused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                  className="btn-white size-10 px-0 rounded-full"
                >
                  {paused ? (
                    <Play className="size-4" aria-hidden="true" />
                  ) : (
                    <Pause className="size-4" aria-hidden="true" />
                  )}
                </button>
              )}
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
        )}
      </div>
    </section>
  );
}
