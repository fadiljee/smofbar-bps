import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ApiErrorCard, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { SocialSurveyMonitoringSection } from '../../components/sosial/SocialSurveyMonitoringSection';
import { Skeleton } from '../../components/ui/skeleton';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, ApiSlide, PageNavigationProps } from '../../types';

const SOSIAL_SECTIONS: Record<string, { kicker: string; title: string }> = {
  survei_utama: {
    kicker: 'Seksi 01 · Survei Utama Statistik Sosial',
    title: 'Sakernas, Susenas & Potensi Desa (Podes)',
  },
  kinerja_sp2020: {
    kicker: 'Seksi 02 · Kinerja, Persuratan & Sensus Penduduk 2020',
    title: 'Monitoring Kinerja, Nomor Surat & SP2020',
  },
};

export function StatistikSosialPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/statistik-sosial');
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=sosial_dokumentasi');
  const cards = resolvePageCards(data, {
    fallbackMeta: Object.fromEntries(
      Object.entries(SOSIAL_SECTIONS).map(([k, v]) => [k, { kicker: v.kicker, title: v.title }])
    ),
  });

  const slides = useMemo(
    () => (slidesRes.data?.data ?? []).filter((s) => s.is_active !== false),
    [slidesRes.data]
  );

  const { index, setIndex, paused, togglePause, next, prev } = useAutoSlide({
    total: slides.length,
    intervalMs: 5500,
  });

  const safeIndex = index < slides.length ? index : 0;
  const currentSlide = slides[safeIndex] ?? slides[0];
  const slideCode = `Slide ${String(safeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <SubpageLayout
      pageId="04"
      badgeText="Statistik Sosial"
      title={data?.page.title || 'Statistik Sosial'}
      subtitle={data?.page.subtitle || 'Monitoring survei, dokumentasi, dan administrasi Statistik Sosial'}
      {...props}
    >
      {loading && <CardGridSkeleton count={2} cols={2} pills={4} />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && cards.length === 0 && (
        <div className="card text-[#526075] text-[14px]">
          Belum ada kartu atau tautan aktif untuk Statistik Sosial.
        </div>
      )}

      {!loading && !error && cards.length > 0 && <DynamicTeamCardGrid cards={cards} />}

      <SocialSurveyMonitoringSection />

      {slidesRes.error && (
        <ApiErrorCard
          message="Gagal memuat galeri dokumentasi Statistik Sosial."
          onRetry={slidesRes.refetch}
        />
      )}

      {slidesRes.loading && !slidesRes.data && (
        <div className="rounded-[20px] bg-white p-4 border border-[#DCE5F0]" role="status" aria-label="Memuat galeri dokumentasi">
          <Skeleton className="w-full h-[300px] sm:h-[360px] rounded-[12px]" />
        </div>
      )}

      {!slidesRes.loading && !slidesRes.error && slides.length > 0 && currentSlide && (
        <section
          aria-label="Dokumentasi Kegiatan Statistik Sosial"
          className="rounded-[20px] bg-white p-4 sm:p-5 border border-[#DCE5F0] shadow-xs flex flex-col gap-4 w-full"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <p className="label-kartu">Galeri kegiatan lapangan</p>
              <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#0F172A]">
                Dokumentasi Kegiatan Statistik Sosial
              </h2>
            </div>
            <p className="text-[13px] text-[#526075]">
              Sakernas, Susenas, Potensi Desa (Podes), dan Sensus Penduduk
            </p>
          </div>

          <div className="border border-[#DCE5F0] min-h-[280px] sm:h-[380px] relative rounded-[12px] shrink-0 w-full overflow-hidden bg-[#F4F7FB]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`sosial-slide-${currentSlide.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="relative w-full h-full min-h-[280px]"
              >
                <img
                  src={currentSlide.image_url}
                  alt={currentSlide.title}
                  width={900}
                  height={500}
                  loading="lazy"
                  className="w-full h-full min-h-[280px] object-cover"
                />
                <div className="absolute inset-x-3 bottom-3 sm:left-4 sm:right-auto sm:bottom-4 sm:max-w-2xl rounded-[12px] bg-[#0F172A]/88 px-4 py-3 text-white">
                  <h3 className="text-white text-base sm:text-lg font-semibold leading-snug">
                    {currentSlide.title}
                  </h3>
                  {currentSlide.caption && (
                    <p className="mt-1 text-[13px] text-white/90 line-clamp-2 leading-relaxed">
                      {currentSlide.caption}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 w-full">
            <p className="text-[12px] font-semibold text-[#334155] tabular-nums">
              {slideCode}
            </p>

            {slides.length > 1 && (
              <div
                className="flex flex-wrap gap-1.5 items-center"
                role="tablist"
                aria-label="Pilih slide dokumentasi statistik sosial"
              >
                {slides.map((slideItem, idx) => {
                  const active = safeIndex === idx;
                  return (
                    <button
                      key={slideItem.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Slide ${idx + 1}: ${slideItem.title}`}
                      onClick={() => setIndex(idx)}
                      className={`min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 rounded-lg text-[12px] font-semibold tabular-nums transition-colors ${
                        active
                          ? 'bg-[#0B63CE] text-white'
                          : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            {slides.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePause}
                  aria-pressed={paused}
                  aria-label={paused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                  className="btn-white size-11 sm:size-9 p-0 rounded-xl"
                >
                  {paused ? (
                    <Play aria-hidden="true" className="size-4" />
                  ) : (
                    <Pause aria-hidden="true" className="size-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Slide sebelumnya"
                  className="btn-white size-11 sm:size-9 p-0 rounded-xl"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="btn-brand min-h-11 sm:min-h-9 px-4 rounded-xl gap-1.5"
                >
                  <span>Berikutnya</span>
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <HarianEkonomiNeracaSection variant="sosial" />
    </SubpageLayout>
  );
}
