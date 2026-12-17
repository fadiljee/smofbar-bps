import React, { useMemo, useState } from 'react';
import { safeHref } from '../../lib/utils';
import {
  ArrowRight,
  Search,
  Users,
} from 'lucide-react';
import { ApiLinkButton, SubpageLayout, TableSkeleton } from '../../components';
import { PaginationBar } from '../../components/ui/pagination';
import { useApiQuery } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, ApiPartner, PageNavigationProps, PaginatedResponse } from '../../types';

export function LapanganMitraPage(props: PageNavigationProps) {
  const [partnerSearch, setPartnerSearch] = useState('');
  const [partnerPage, setPartnerPage] = useState(1);
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/manajemen-lapangan-dan-mitra');
  const partnersRes = useApiQuery<PaginatedResponse<ApiPartner>>(
    `/api/partners?per_page=15&page=${partnerPage}${partnerSearch.trim() ? `&q=${encodeURIComponent(partnerSearch.trim())}` : ''}`
  );

  const pageLoaded = pageRes.data !== null && !pageRes.error;
  const linksBySection = pageRes.data?.links ?? {};
  const mitbarLinks = linksBySection.mitbar ?? [];
  const databaseMitraLinks = linksBySection.database_mitra ?? [];
  const mitbarMeta = getCardMeta(pageRes.data, 'mitbar', 'MITBAR 2026');
  const dbMitraMeta = getCardMeta(pageRes.data, 'database_mitra', 'Tautan Database & Evaluasi Mitra');
  const primaryMitbar = mitbarLinks[0];
  const primaryMitbarUrl =
    primaryMitbar?.url ||
    (pageLoaded
      ? ''
      : 'https://docs.google.com/spreadsheets/d/1AEcHZSUFOOfeG_SlU8hdLgjarFKoYbY0RSDKZWn0D0k/htmlembed?gid=2074527879');
  const extraMitbarLinks = mitbarLinks.slice(1);

  const customCards = useMemo(
    () =>
      resolvePageCards(pageRes.data, {
        excludeSections: ['mitbar', 'database_mitra'],
      }),
    [pageRes.data]
  );

  const partners = useMemo(() => {
    const all = (partnersRes.data?.data ?? []).filter((p) => p.is_active !== false);
    const q = partnerSearch.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sobat_id.toLowerCase().includes(q) ||
        (p.district || '').toLowerCase().includes(q)
    );
  }, [partnersRes.data, partnerSearch]);

  return (
    <SubpageLayout
      pageId="09"
      badgeText="Manajemen Lapangan dan Mitra · MITBAR 2026 & KEPKA Mitra"
      title={pageRes.data?.page.title || 'Manajemen Lapangan dan Mitra'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Monitoring MITBAR 2026, Database Mitra KEPKA 2026, dan Penilaian Kinerja Mitra Statistik Kabupaten Bangka Barat.'
      }
      {...props}
    >
      {/* Single Dark Banner: MITBAR 2026 */}
      <div
        className="rounded-[28px] bg-[#1C1C1C] w-full px-7 py-6 flex flex-col gap-1.5 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.16)]"
        data-node-id="1:1028"
      >
        <p className="text-[12px] font-semibold text-[#86CDB9]">
          Seksi 01 · Portal Monitoring Mitra Bangka Barat
        </p>
        <h2 className="font-display font-bold text-[24px] text-white">{mitbarMeta.title}</h2>
      </div>

      {/* Card: Embed Spreadsheet MITBAR 2026 */}
      <article className="card w-full flex flex-col gap-4" data-node-id="1:1031">
        {primaryMitbarUrl ? (
          <a
            href={safeHref(primaryMitbarUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[20px] bg-[#F5F5F5] hover:bg-[#DDF1EC]/60 ring-1 ring-black/5 min-h-[240px] w-full px-6 py-8 flex flex-col gap-2 items-center justify-center text-center transition-colors"
          >
            <span className="chip mb-1">{primaryMitbar?.badge || 'Spreadsheet Embed'}</span>
            <p className="font-semibold text-[#1C1C1C] text-[17px]">
              {primaryMitbar?.title || 'Rekap & Alokasi Mitra Lapangan MITBAR 2026'}
            </p>
            <p className="text-[12px] text-[#3D3D3D] break-all max-w-xl">
              {primaryMitbar?.description || primaryMitbarUrl.replace(/^https?:\/\//, '')}
            </p>
          </a>
        ) : (
          <p className="text-[14px] text-[#6B6B6B]">Belum ada tautan MITBAR yang aktif.</p>
        )}
        {extraMitbarLinks.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {extraMitbarLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        )}
      </article>

      {/* Card: Database KEPKA 2026 & Penilaian Mitra */}
      <article
        className="rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/30 w-full flex flex-col gap-4"
        data-node-id="1:1035"
      >
        <p className="label-kartu text-[#1C1C1C]">{dbMitraMeta.title}</p>
        {dbMitraMeta.description && (
          <p className="text-[13px] text-[#3D3D3D] -mt-2">{dbMitraMeta.description}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {databaseMitraLinks.length > 0 ? (
            databaseMitraLinks.map((link, idx) => (
              <a
                key={link.id}
                href={safeHref(link.url)}
                target="_blank"
                rel="noopener noreferrer"
                title={link.description || link.title}
                className={`${idx % 2 === 0 ? 'btn-brand' : 'btn-white'} min-h-12 w-full justify-center`}
              >
                <span>{link.title}</span>
                {link.badge && (
                  <span className="text-[11px] font-semibold opacity-80">({link.badge})</span>
                )}
                <ArrowRight
                  className={`size-4 ${idx % 2 === 0 ? '' : 'text-[#0A6E61]'}`}
                  aria-hidden="true"
                />
              </a>
            ))
          ) : pageLoaded ? (
            <p className="text-[13.5px] text-[#3D3D3D]">Belum ada tautan database mitra yang aktif.</p>
          ) : (
            <>
              <a
                href="https://docs.google.com/spreadsheets/d/15t9MCYsaYiFdshz1qSRFgyuGXAGAf93mN3Hoqe5NHoE/edit?gid=0#gid=0"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand min-h-12 w-full justify-center"
              >
                <span>Database Mitra KEPKA 2026</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://docs.google.com/spreadsheets/d/1D72OdyrJknI2kpoC1MMsMoHDHV5LG_prE4Mc3wnAbrM/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white min-h-12 w-full justify-center"
              >
                <span>Penilaian Kinerja Mitra</span>
                <ArrowRight className="size-4 text-[#0A6E61]" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </article>

      {/* Card Kustom Tambahan dari Database (CRUD Ketua Tim Lapangan) */}
      {customCards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {customCards.map((card) => (
            <article
              key={card.section}
              className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                customCards.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{card.section.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums shrink-0">{card.links.length} tautan</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                  {card.title}
                </h2>
                {card.description && (
                  <p className="text-[13px] text-[#6B6B6B]">{card.description}</p>
                )}
              </div>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {card.links.length > 0 ? (
                  card.links.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))
                ) : (
                  <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan pada kartu ini.</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Direktori Mitra Statistik Dinamis dari /api/partners */}
      {partnersRes.loading && !partnersRes.data && (
        <article className="card w-full">
          <TableSkeleton rows={4} cols={4} />
        </article>
      )}
      {((partnersRes.data?.data?.length ?? 0) > 0 || partnerSearch.trim().length > 0) && (
        <article className="card w-full flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#0A6E61]">
                <Users className="size-4" aria-hidden="true" />
                <p className="label-kartu text-[#0A6E61]">Direktori Mitra Statistik Aktif</p>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                Daftar Mitra Lapangan ({partnersRes.data?.meta?.total ?? partnersRes.data?.total ?? partners.length})
              </h2>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                aria-hidden="true"
                className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={partnerSearch}
                onChange={(e) => {
                  setPartnerSearch(e.target.value);
                  setPartnerPage(1);
                }}
                placeholder="Cari nama, ID SOBAT, kecamatan..."
                className="w-full h-10 rounded-xl bg-[#F5F5F5] pl-9 pr-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto min-h-[360px] bg-white rounded-2xl border border-[#E6E6E6]">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F5F5F5] text-[11px] font-semibold text-[#6B6B6B]">
                <tr>
                  <th className="px-4 py-3">ID SOBAT</th>
                  <th className="px-4 py-3">Nama Mitra</th>
                  <th className="px-4 py-3">Kecamatan</th>
                  <th className="px-4 py-3">Kontak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E6E6] bg-white">
                {partners.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F9FAFB]">
                    <td className="px-4 py-2.5 font-mono text-xs text-[#0A6E61] whitespace-nowrap">
                      {p.sobat_id}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-[#1C1C1C]">{p.name}</td>
                    <td className="px-4 py-2.5 text-[#3D3D3D]">{p.district || '-'}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#6B6B6B] whitespace-nowrap">
                      {p.phone || '-'}
                    </td>
                  </tr>
                ))}
                {partners.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-[#6B6B6B]">
                      Tidak ada mitra yang cocok dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <PaginationBar
            currentPage={partnersRes.data?.meta?.current_page ?? partnersRes.data?.current_page ?? partnerPage}
            lastPage={partnersRes.data?.meta?.last_page ?? partnersRes.data?.last_page ?? 1}
            total={partnersRes.data?.meta?.total ?? partnersRes.data?.total}
            onPageChange={setPartnerPage}
          />
        </article>
      )}
    </SubpageLayout>
  );
}
