import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

export function TimHumasPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/humas');
  const linksBySection = data?.links ?? {};

  return (
    <SubpageLayout
      pageId="12"
      badgeText="BERANDA / MORE / HUMAS  |  PORTAL KEHUMASAN & KANAL RESMI (REST API)"
      title={data?.page.title || 'Humas'}
      subtitle={data?.page.subtitle || 'Portal kehumasan & kanal media sosial resmi BPS Kabupaten Bangka Barat.'}
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat kanal Humas..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
            >
              <p className="font-fira font-bold text-[#134f5c] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="flex flex-wrap gap-[10px]">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </SubpageLayout>
  );
}
