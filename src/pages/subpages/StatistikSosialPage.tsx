import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { SocialSurveyMonitoringSection } from '../../components/sosial/SocialSurveyMonitoringSection';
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
      Object.entries(SOSIAL_SECTIONS).map(([k, v]) => [k, { title: v.title }])
    ),
  });

  const slides = useMemo(
    () => (slidesRes.data?.data ?? []).filter((s) => s.is_active !== false),
    [slidesRes.data]
  );

  const { index, setIndex, next, prev } = useAutoSlide({
    total: slides.length,
    intervalMs: 5500,
  });

  const safeIndex = index < slides.length ? index : 0;
  const currentSlide = slides[safeIndex] ?? slides[0];
  const slideCode = `SLIDE ${String(safeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <SubpageLayout
      pageId="04"
      badgeText="Statistik Sosial · Sakernas, Susenas, Podes, SP2020 & Berita Sosial"
      title={data?.page.title || 'Statistik Sosial'}
      subtitle={data?.page.subtitle || 'Monitoring survei, dokumentasi, dan administrasi Statistik Sosial.'}
      {...props}
    >
      {loading && <CardGridSkeleton count={2} cols={2} pills={4} />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && cards.length === 0 && (
        <div className="card text-[#3D3D3D] text-[14px]">
          Belum ada kartu atau tautan aktif untuk Statistik Sosial.
        </div>
      )}

      {!loading && !error && cards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {cards.map((card) => {
            const kicker = SOSIAL_SECTIONS[card.section]?.kicker ?? card.section.replace(/_/g, ' ');
            const items = card.links;
            return (
              <article
                key={card.section}
                className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{kicker}</p>
                  <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                    {card.title}
                  </h2>
                  {card.description && (
                    <p className="text-[14px] text-[#3D3D3D] leading-relaxed">{card.description}</p>
                  )}
                </div>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.length > 0 ? (
                    items.map((link) => (
                      <ApiLinkButton key={link.id} link={link} variant="sunken" />
                    ))
                  ) : (
                    <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan pada kartu ini.</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <SocialSurveyMonitoringSection />

      {slides.length > 0 && currentSlide && (
        <section
          aria-label="Dokumentasi Kegiatan Statistik Sosial"
          className="rounded-[28px] bg-white p-4 sm:p-5 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] ring-4 ring-white flex flex-col gap-4 w-full"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <p className="label-kartu">Galeri kegiatan lapangan</p>
              <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
                Dokumentasi Kegiatan Statistik Sosial
              </h2>
            </div>
            <p className="text-[12.5px] text-[#6B6B6B]">
              Sakernas, Susenas, Potensi Desa (Podes), dan Sensus Penduduk.
            </p>
          </div>

          <div className="border border-[#E6E6E6] h-[300px] sm:h-[380px] relative rounded-[20px] shrink-0 w-full overflow-hidden bg-[#F5F5F5]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`sosial-slide-${currentSlide.id}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
              >
                <img
                  src={currentSlide.image_url}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 sm:left-5 sm:right-auto sm:bottom-5 sm:max-w-2xl rounded-[18px] bg-[#141414]/65 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/25 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] px-4 py-3.5 sm:px-5 sm:py-4 text-white">
                  <h3 className="text-white text-base sm:text-xl font-bold leading-snug tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                    {currentSlide.title}
                  </h3>
                  {currentSlide.caption && (
                    <p className="mt-1 text-xs sm:text-sm text-white/90 line-clamp-2 leading-relaxed">
                      {currentSlide.caption}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 w-full">
            <p className="text-[12px] font-semibold text-[#1C1C1C] tabular-nums">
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
                      className={`size-9 rounded-full text-[12px] font-semibold tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1C1C1C] text-white shadow-xs'
                          : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61]'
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
                  onClick={prev}
                  aria-label="Slide sebelumnya"
                  className="btn-white size-10 min-h-10 p-0 rounded-full cursor-pointer"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="btn-brand h-10 min-h-10 px-4 rounded-full cursor-pointer gap-1.5"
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
