import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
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
  const linksBySection = data?.links ?? {};
  const entries = Object.entries(linksBySection);

  return (
    <SubpageLayout
      pageId="04"
      badgeText="Statistik Sosial · Sakernas, Susenas, Podes & SP2020"
      title={data?.page.title || 'Statistik Sosial'}
      subtitle={data?.page.subtitle || 'Monitoring survei, dokumentasi, dan administrasi Statistik Sosial.'}
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat tautan Statistik Sosial..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && entries.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {entries.map(([sectionKey, items]) => {
            const meta = SOSIAL_SECTIONS[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' '),
              title: formatSectionTitle(sectionKey),
            };
            return (
              <article
                key={sectionKey}
                className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{meta.kicker}</p>
                  <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                  {meta.title}
                </h2>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </SubpageLayout>
  );
}
