import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

export function NerwilisPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/nerwilis');
  const linksBySection = data?.links ?? {};
  const kanalUtama = linksBySection.kanal_utama ?? [];
  const operasional = linksBySection.operasional ?? [];
  const customSections = Object.entries(linksBySection).filter(
    ([key, items]) => key !== 'kanal_utama' && key !== 'operasional' && items.length > 0
  );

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
      {loading && <ApiLoadingCard label="Memuat tautan Nerwilis..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && (kanalUtama.length > 0 || operasional.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {kanalUtama.length > 0 && (
            <article className="rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/30 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow flex flex-col gap-4 h-full min-w-0">
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">Fungsi Nerwilis</p>
                <span className="chip tabular-nums">{kanalUtama.length} kanal utama</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                Kanal Utama Neraca Wilayah
              </h2>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {kanalUtama.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="primary" />
                ))}
              </div>
            </article>
          )}

          {operasional.length > 0 && (
            <article className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow">
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">Operasional Nerwilis</p>
                <span className="chip tabular-nums">{operasional.length} tautan</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                Tautan Operasional Nerwilis
              </h2>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {operasional.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            </article>
          )}
        </div>
      )}

      {!loading && !error && customSections.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {customSections.map(([sectionKey, items]) => (
            <article
              key={sectionKey}
              className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                customSections.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{sectionKey.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums">{items.length} tautan</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      <HarianEkonomiNeracaSection />
    </SubpageLayout>
  );
}
