import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

const PTI_SECTION_META: Record<string, { kicker: string; title: string }> = {
  layanan_it: { kicker: 'PILAR 01 / LAYANAN IT & JARINGAN', title: 'Layanan IT, SSO, VPN & Helpdesk SIS' },
  diseminasi: { kicker: 'PILAR 02 / DISEMINASI & PELAYANAN', title: 'Pelayanan Statistik Terpadu (PST) & Pestara' },
  dda_kcda: { kicker: 'PUBLIKASI DAERAH', title: 'Kelola DDA, KCDA & SIMDASI' },
  pengelolaan_web: { kicker: 'WEBSITE & PPID', title: 'Pengelolaan Website, PPID & Publikasi' },
  pekppp: { kicker: 'EVALUASI PELAYANAN PUBLIK', title: 'PEKPPP' },
  pengolahan_survei: { kicker: 'PILAR 03 / PENGOLAHAN SURVEI', title: 'Pengolahan Survei & Web Monitoring' },
  pengolahan_peta: { kicker: 'PILAR 04 / GEOSPASIAL & PETA', title: 'Pengolahan Peta, FRS & GS' },
};

export function PtiPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/pti');
  const linksBySection = data?.links ?? {};

  return (
    <SubpageLayout
      pageId="08"
      badgeText="BERANDA / MORE / PTI (PENGOLAHAN & TI)  |  LAYANAN IT, DISEMINASI & PETA (REST API)"
      title={data?.page.title || 'PTI (Pengolahan & TI)'}
      subtitle={data?.page.subtitle || 'Layanan IT, Diseminasi & Pelayanan, Pengolahan Survei & Peta, Tim SIS.'}
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat layanan PTI dari API..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {Object.entries(linksBySection).map(([sectionKey, items]) => {
            const meta = PTI_SECTION_META[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' ').toUpperCase(),
              title: formatSectionTitle(sectionKey),
            };
            return (
              <div
                key={sectionKey}
                className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
              >
                <p className="font-fira font-bold text-[#134f5c] text-[11px]">{meta.kicker}</p>
                <h2 className="font-jakarta font-bold text-[#0e1d21] text-[19px]">{meta.title}</h2>
                <div className="flex flex-wrap gap-[10px]">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </SubpageLayout>
  );
}
