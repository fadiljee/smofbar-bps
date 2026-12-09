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
      badgeText="BERANDA / MORE / NERWILIS  |  KANAL UTAMA, OPERASIONAL & BERITA API"
      title={data?.page.title || 'Nerwilis (Neraca Wilayah)'}
      subtitle={
        data?.page.subtitle ||
        'Subfungsi Neraca Produksi, Neraca Pengeluaran, Analisis Statistik Lintas Sektor & Berita Daerah.'
      }
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat tautan Nerwilis..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && kanalUtama.length > 0 && (
        <div className="bg-[#DDF1EC] border border-[#4DB6AC] rounded-[14px] w-full p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#3D3D3D] text-[11px]">
            FUNGSI NERWILIS ({kanalUtama.length} KANAL UTAMA)
          </p>
          <div className="flex flex-wrap gap-[10px]">
            {kanalUtama.map((link) => (
              <ApiLinkButton key={link.id} link={link} />
            ))}
          </div>
        </div>
      )}

      {!loading && !error && operasional.length > 0 && (
        <div className="bg-white border border-[#E6E6E6] rounded-[14px] w-full p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#3D3D3D] text-[11px]">
            TAUTAN OPERASIONAL NERWILIS ({operasional.length} TAUTAN)
          </p>
          <div className="flex flex-wrap gap-[10px]">
            {operasional.map((link) => (
              <ApiLinkButton key={link.id} link={link} />
            ))}
          </div>
        </div>
      )}

      {!loading && !error && customSections.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
          {customSections.map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className={`bg-white border border-[#E6E6E6] rounded-[14px] p-[25px] flex flex-col gap-[14px] ${
                customSections.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <p className="font-fira font-bold text-[#3D3D3D] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#1C1C1C] text-[20px]">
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

      {/* Berita Bangka Barat langsung dari REST API /api/news */}
      <HarianEkonomiNeracaSection />
    </SubpageLayout>
  );
}
