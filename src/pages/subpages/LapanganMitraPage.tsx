import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, ApiPartner, PageNavigationProps, PaginatedResponse } from '../../types';

export function LapanganMitraPage(props: PageNavigationProps) {
  const [query, setQuery] = useState('');

  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/manajemen-lapangan-dan-mitra');
  const partnersRes = useApiQuery<PaginatedResponse<ApiPartner>>(
    `/api/partners?per_page=100${query.trim() ? `&q=${encodeURIComponent(query.trim())}` : ''}`
  );

  const linksBySection = pageRes.data?.links ?? {};
  const partners = partnersRes.data?.data ?? [];

  return (
    <SubpageLayout
      pageId="09"
      badgeText="BERANDA / MORE / MANAJEMEN LAPANGAN & MITRA  |  MITBAR 2026 & DIREKTORI MITRA API"
      title={pageRes.data?.page.title || 'Manajemen Lapangan & Mitra'}
      subtitle={pageRes.data?.page.subtitle || 'Monitoring MITBAR 2026, KEPKA 2026 & Penilaian Mitra.'}
      {...props}
    >
      {pageRes.loading && <ApiLoadingCard label="Memuat tautan Manajemen Lapangan & Mitra..." />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && (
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

      {/* Direktori Mitra dari /api/partners */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              DIREKTORI MITRA STATISTIK ({partners.length})
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
              Daftar Mitra Lapangan
            </h2>
          </div>
          <div className="relative w-full sm:w-[260px]">
            <Search
              aria-hidden="true"
              className="size-4 text-[#546a70] absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau SOBAT ID..."
              className="w-full min-h-[42px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] pl-9 pr-3 text-[13px] font-jakarta text-[#0e1d21]"
            />
          </div>
        </div>

        {partnersRes.loading ? (
          <ApiLoadingCard label="Memuat data mitra..." />
        ) : partners.length === 0 ? (
          <p className="font-jakarta text-[13px] text-[#546a70]">
            Belum ada data mitra di database. Admin Tim Lapangan dapat menambahkan lewat menu Admin.
          </p>
        ) : (
          <div className="overflow-x-auto border border-[#d6e0de] rounded-[10px]">
            <table className="w-full text-left border-collapse text-[13px] font-jakarta">
              <thead className="bg-[#eef3f1] text-[#0e1d21] font-bold text-[12px]">
                <tr>
                  <th className="px-4 py-3">SOBAT ID</th>
                  <th className="px-4 py-3">Nama Mitra</th>
                  <th className="px-4 py-3">Kecamatan</th>
                  <th className="px-4 py-3">Telepon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eae8]">
                {partners.map((p) => (
                  <tr key={p.id} className="hover:bg-[#f7f9f8]">
                    <td className="px-4 py-2.5 font-fira text-[12px]">{p.sobat_id}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#0e1d21]">{p.name}</td>
                    <td className="px-4 py-2.5 text-[#3d5258]">{p.district || '-'}</td>
                    <td className="px-4 py-2.5 font-fira text-[12px]">{p.phone || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SubpageLayout>
  );
}
