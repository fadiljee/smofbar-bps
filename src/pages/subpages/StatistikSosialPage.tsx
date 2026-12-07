import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

const SOSIAL_SECTIONS: Record<string, { kicker: string; title: string }> = {
  survei_utama: {
    kicker: 'SEKSI 01 / SURVEI UTAMA STATISTIK SOSIAL',
    title: 'Sakernas, Susenas & Potensi Desa (Podes)',
  },
  kinerja_sp2020: {
    kicker: 'SEKSI 02 / KINERJA, PERSURATAN & SENSUS PENDUDUK 2020',
    title: 'Monitoring Kinerja, Nomor Surat & SP2020',
  },
};

export function StatistikSosialPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/statistik-sosial');
  const linksBySection = data?.links ?? {};

  return (
    <SubpageLayout
      pageId="04"
      badgeText="BERANDA / STATISTIK SOSIAL  |  SAKERNAS, SUSENAS, PODES & SP2020"
      title={data?.page.title || 'Statistik Sosial'}
      subtitle={data?.page.subtitle || 'Monitoring survei, dokumentasi, dan administrasi Statistik Sosial.'}
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat tautan Statistik Sosial..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading &&
        !error &&
        Object.entries(linksBySection).map(([sectionKey, items]) => {
          const meta = SOSIAL_SECTIONS[sectionKey] ?? {
            kicker: sectionKey.replace(/_/g, ' ').toUpperCase(),
            title: formatSectionTitle(sectionKey),
          };
          return (
            <div
              key={sectionKey}
              className="bg-white border border-[#aecdcb] rounded-[14px] p-[25px] flex flex-col gap-[14px]"
            >
              <p className="font-fira font-bold text-[#4b6b75] text-[11px]">{meta.kicker}</p>
              <h2 className="font-jakarta font-bold text-[#2f4550] text-[20px]">{meta.title}</h2>
              <div className="flex flex-wrap gap-[10px]">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} />
                ))}
              </div>
            </div>
          );
        })}
    </SubpageLayout>
  );
}
