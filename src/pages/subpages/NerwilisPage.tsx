import React from 'react';
import { ApiErrorCard, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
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
      Object.entries(NERWILIS_FALLBACK_META).map(([k, v]) => [
        k,
        {
          kicker: v.kicker,
          title: v.title,
          countLabel: k === 'kanal_utama' ? 'kanal utama' : undefined,
          displayConfig: k === 'kanal_utama' ? { variant: 'mint' } : undefined,
        },
      ])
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
        <DynamicTeamCardGrid
          cards={cards}
          getLinkVariant={(_, card) => (card.section === 'kanal_utama' ? 'primary' : 'sunken')}
        />
      )}

      <HarianEkonomiNeracaSection />
    </SubpageLayout>
  );
}
