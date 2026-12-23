import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight as ArrowUpRightIcon,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { ApiErrorCard, PotretSlideVisual } from '../../components';
import { Skeleton } from '../../components/ui/skeleton';
import { POTRET_SLIDES } from '../../data/portalData';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { isValidActionHref, safeHref } from '../../lib/utils';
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

export function PotretStatistikSection() {
  const indicatorsRes = useApiQuery<{ data: ApiMacroIndicator[] }>('/api/macro-indicators');
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=potret');

  const indicators = useMemo<MacroIndicatorView[]>(() => {
    const rows = indicatorsRes.data?.data;
    if (!Array.isArray(rows)) return [];
    return rows
      .filter((item) => item.is_active !== false)
      .map((item) => ({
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
        code: `Slide ${String(idx + 1).padStart(2, '0')} / ${String(apiSlides.length).padStart(2, '0')}`,
        title: s.title,
        caption: s.caption ?? '',
        imageUrl: s.image_url,
        fromApi: true,
      }));
    }
    if (slidesRes.data !== null || slidesRes.error) {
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
      className="py-12 sm:py-16 border-b border-[#DCE5F0] w-full"
    >
      <div className="container-smofbar flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="label-kartu">Ringkasan indikator makro daerah</p>
            <h2
              className="font-display font-semibold text-[#0F172A] leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem, 1.8vw + 0.85rem, 2rem)' }}
            >
              Potret Statistik Bangka Barat
            </h2>
          </div>
          <p className="text-[14px] text-[#526075] max-w-md leading-relaxed">
            Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan lapangan usaha
          </p>
        </div>

        {indicatorsRes.error ? (
          <ApiErrorCard
            message="Gagal memuat indikator makro daerah dari server."
            onRetry={indicatorsRes.refetch}
          />
        ) : indicatorsRes.loading && !indicatorsRes.data ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" role="status" aria-label="Memuat indikator makro">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="rounded-[16px] bg-white p-5 border border-[#DCE5F0] space-y-3">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-8 w-28" />
                <Skeleton className="h-5 w-36 rounded-full" />
              </div>
            ))}
          </div>
        ) : indicators.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[#C5D1E0] bg-white p-6 text-center">
            <p className="text-[14px] font-semibold text-[#0F172A]">
              Indikator makro belum tersedia
            </p>
            <p className="text-[13px] text-[#526075] mt-1">
              Tambahkan indikator bersumber resmi BPS melalui panel Admin bagian Potret Statistik.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {indicators.map((item) => {
              const hasLink = isValidActionHref(item.sourceUrl);
              const safeUrl = safeHref(item.sourceUrl);
              const cardBody = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] font-medium text-[#526075] truncate">
                      {item.note}
                      {item.period ? ` · ${item.period}` : ''}
                    </p>
                    <span className="rounded-full bg-[#EDF3FA] px-2 py-0.5 text-[12px] font-semibold text-[#334155] tabular-nums shrink-0">
                      {item.code}
                    </span>
                  </div>
                  <p className="mt-3 text-[28px] sm:text-[30px] font-semibold leading-none tracking-tight text-[#0F172A] tabular-nums">
                    {item.value}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
                        item.tone === 'success'
                          ? 'bg-[#D6F5DC] text-[#166534]'
                          : 'bg-[#E8F3FF] text-[#0A58CA]'
                      }`}
                    >
                      {item.label}
                    </span>
                    {hasLink && (
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="size-4 text-[#0A58CA] shrink-0"
                      />
                    )}
                  </div>
                </>
              );

              return hasLink ? (
                <a
                  key={item.id}
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[16px] bg-white p-5 border border-[#DCE5F0] hover:border-[#0B63CE] transition-colors flex flex-col justify-between h-full"
                >
                  {cardBody}
                </a>
              ) : (
                <div
                  key={item.id}
                  className="rounded-[16px] bg-white p-5 border border-[#DCE5F0] flex flex-col justify-between h-full"
                >
                  {cardBody}
                </div>
              );
            })}
          </div>
        )}

        {slidesRes.error ? (
          <ApiErrorCard
            message="Gagal memuat galeri slide potret statistik dari server."
            onRetry={slidesRes.refetch}
          />
        ) : slidesRes.loading && !slidesRes.data ? (
          <div className="rounded-[20px] bg-white p-4 border border-[#DCE5F0]">
            <Skeleton className="w-full h-[320px] sm:h-[400px] rounded-[12px]" />
          </div>
        ) : currentPotret ? (
          <div className="rounded-[20px] bg-white p-3 sm:p-4 border border-[#DCE5F0] shadow-xs flex flex-col gap-3 w-full">
            <div className="border border-[#DCE5F0] min-h-[320px] sm:h-[420px] relative rounded-[12px] shrink-0 w-full overflow-hidden bg-[#F4F7FB]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`potret-slide-${potretSlide}-${currentPotret.imageUrl || 'visual'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="w-full h-full min-h-[320px]"
                >
                  {currentPotret.fromApi && currentPotret.imageUrl ? (
                    <div className="relative w-full h-full min-h-[320px]">
                      <img
                        src={currentPotret.imageUrl}
                        alt={currentPotret.title}
                        width={960}
                        height={540}
                        loading="lazy"
                        className="w-full h-full min-h-[320px] object-cover"
                      />
                      <div className="absolute inset-x-3 bottom-3 sm:left-4 sm:right-auto sm:bottom-4 sm:max-w-2xl rounded-[12px] bg-[#0F172A]/88 px-4 py-3 text-white">
                        <h3 className="text-white text-base sm:text-lg font-semibold leading-snug">
                          {currentPotret.title}
                        </h3>
                        {currentPotret.caption && (
                          <p className="mt-1 text-[13px] text-white/90 line-clamp-2 leading-relaxed">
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

            <div className="flex flex-wrap items-center justify-between gap-3 w-full px-1">
              <p className="text-[12px] font-semibold text-[#334155] tabular-nums">
                {currentPotret.code}
              </p>

              <div
                className="flex flex-wrap gap-1.5 items-center"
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
                      } rounded-lg min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 px-2 flex items-center justify-center text-[12px] tabular-nums transition-colors`}
                    >
                      {slideItem.slide}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 items-center">
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={togglePause}
                    aria-pressed={paused}
                    aria-label={paused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                    className="btn-white size-11 sm:size-9 px-0 rounded-xl"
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
                  aria-label="Slide sebelumnya"
                  className="btn-white size-11 sm:size-9 px-0 rounded-xl"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="btn-brand min-h-11 sm:min-h-9 px-4 rounded-xl"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
