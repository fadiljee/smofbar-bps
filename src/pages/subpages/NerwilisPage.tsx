import React from 'react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, PageNavigationProps } from '../../types';

const NERWILIS_FALLBACK_META: Record<string, { kicker: string; title: string }> = {
  kanal_utama: { kicker: 'Fungsi Nerwilis', title: 'Kanal Utama Neraca Wilayah' },
  operasional: { kicker: 'Operasional Nerwilis', title: 'Tautan Operasional Nerwilis' },
};

export function NerwilisPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/nerwilis');
  const cards = resolvePageCards(data, {
    fallbackMeta: Object.fromEntries(
      Object.entries(NERWILIS_FALLBACK_META).map(([k, v]) => [k, { title: v.title }])
    ),
  });

  return (
    <SubpageLayout
      pageId="07"
      badgeText="Nerwilis · Kanal Utama, Operasional & Berita Ekonomi"
      title={data?.page.title || 'Nerwilis (Neraca Wilayah)'}
      subtitle={
        data?.page.subtitle ||
        'Subfungsi Neraca Produksi, Neraca Pengeluaran, Analisis Statistik Lintas Sektor & Berita Daerah.'
      }
      {...props}
    >
      {loading && <CardGridSkeleton count={2} cols={2} pills={3} />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && cards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {cards.map((card) => {
            const isPrimary = card.section === 'kanal_utama';
            const kicker = NERWILIS_FALLBACK_META[card.section]?.kicker ?? card.section.replace(/_/g, ' ');
            const items = card.links;
            return (
              <article
                key={card.section}
                className={`${
                  isPrimary
                    ? 'rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/30'
                    : 'card'
                } flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                  cards.length === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{kicker}</p>
                  <span className="chip tabular-nums">
                    {items.length} {isPrimary ? 'kanal utama' : 'tautan'}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                    {card.title}
                  </h2>
                  {card.description && (
                    <p className="text-[14px] text-[#3D3D3D] leading-relaxed">{card.description}</p>
                  )}
                </div>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.length > 0 ? (
                    items.map((link) => (
                      <ApiLinkButton
                        key={link.id}
                        link={link}
                        variant={isPrimary ? 'primary' : 'sunken'}
                      />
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

      <HarianEkonomiNeracaSection />
    </SubpageLayout>
  );
}
