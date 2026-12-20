import React from 'react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, PageNavigationProps } from '../../types';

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
  const cards = resolvePageCards(data, {
    fallbackMeta: Object.fromEntries(
      Object.entries(SOSIAL_SECTIONS).map(([k, v]) => [k, { title: v.title }])
    ),
  });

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

      <HarianEkonomiNeracaSection variant="sosial" />
    </SubpageLayout>
  );
}
