import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Search,
  Users,
} from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, DynamicTeamCardGrid, SubpageLayout, TableSkeleton } from '../../components';
import { PaginationBar } from '../../components/ui/pagination';
import { useApiQuery } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { safeHref } from '../../lib/utils';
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
      <div className="rounded-[28px] bg-[#0F1E36] w-full px-7 py-6 flex flex-col gap-1.5 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)]">
        <p className="text-[12px] font-semibold text-[#7DD3FC]">
          Seksi 01 · Portal Monitoring Mitra Bangka Barat
        </p>
        <h2 className="font-display font-bold text-[24px] text-white">{mitbarMeta.title}</h2>
      </div>

      <article className="card w-full flex flex-col gap-4">
        {primaryMitbarUrl ? (
          <a
            href={safeHref(primaryMitbarUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[20px] bg-[#F4F7FB] hover:bg-[#E8F3FF] ring-1 ring-black/6 min-h-[200px] w-full px-6 py-8 flex flex-col gap-2 items-center justify-center text-center transition-colors"
          >
            <span className="chip mb-1">{primaryMitbar?.badge || 'Spreadsheet Embed'}</span>
            <p className="font-semibold text-[#0F172A] text-[17px]">
              {primaryMitbar?.title || 'Rekap & Alokasi Mitra Lapangan MITBAR 2026'}
            </p>
            <p className="text-[12.5px] text-[#334155] break-all max-w-xl">
              {primaryMitbar?.description || primaryMitbarUrl.replace(/^https?:\/\//, '')}
            </p>
          </a>
        ) : (
          <p className="text-[14px] text-[#526075]">Belum ada tautan MITBAR yang aktif.</p>
        )}
        {extraMitbarLinks.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {extraMitbarLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        )}
      </article>

      <article className="rounded-[28px] bg-[#E8F3FF]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#2294F2]/30 w-full flex flex-col gap-4">
        <p className="label-kartu text-[#0F172A]">{dbMitraMeta.title}</p>
        {dbMitraMeta.description && (
          <p className="text-[13px] text-[#334155] -mt-2">{dbMitraMeta.description}</p>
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
                  <span className="text-[12px] font-semibold opacity-85">({link.badge})</span>
                )}
                <ArrowRight
                  className={`size-4 ${idx % 2 === 0 ? '' : 'text-[#0A58CA]'}`}
                  aria-hidden="true"
                />
              </a>
            ))
          ) : pageLoaded ? (
            <p className="text-[13.5px] text-[#334155]">Belum ada tautan database mitra yang aktif.</p>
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
                <ArrowRight className="size-4 text-[#0A58CA]" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </article>

      {customCards.length > 0 && <DynamicTeamCardGrid cards={customCards} />}

      {partnersRes.loading && !partnersRes.data && (
        <article className="card w-full">
          <TableSkeleton rows={4} cols={4} />
        </article>
      )}
      {partnersRes.error && (
        <ApiErrorCard message={partnersRes.error} onRetry={partnersRes.refetch} />
      )}
      {!partnersRes.error &&
        ((partnersRes.data?.data?.length ?? 0) > 0 || partnerSearch.trim().length > 0) && (
          <article className="card w-full flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#0A58CA]">
                  <Users className="size-4" aria-hidden="true" />
                  <p className="label-kartu text-[#0A58CA]">Direktori Mitra Statistik Aktif</p>
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight text-[#0F172A]">
                  Daftar Mitra Lapangan ({partnersRes.data?.meta?.total ?? partnersRes.data?.total ?? partners.length})
                </h2>
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  aria-hidden="true"
                  className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  aria-label="Cari mitra lapangan berdasarkan nama, ID SOBAT, atau kecamatan"
                  value={partnerSearch}
                  onChange={(e) => {
                    setPartnerSearch(e.target.value);
                    setPartnerPage(1);
                  }}
                  placeholder="Cari nama, ID SOBAT, kecamatan..."
                  className="w-full h-11 sm:h-10 rounded-xl bg-[#F4F7FB] pl-9 pr-3 text-[16px] sm:text-[13px] text-[#0F172A] placeholder:text-[#526075] ring-1 ring-[#7A8CA3]/60 focus:ring-2 focus:ring-[#0B63CE] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="md:hidden space-y-2.5">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#F4F7FB] p-4 ring-1 ring-black/5 space-y-1.5"
                >
                  <p className="font-semibold text-[14px] text-[#0F172A]">{p.name}</p>
                  <p className="font-mono text-[12px] text-[#0A58CA] tabular-nums">{p.sobat_id}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#334155]">
                    <span>{p.district || '-'}</span>
                    <span className="font-mono tabular-nums">{p.phone || '-'}</span>
                  </div>
                </div>
              ))}
              {partners.length === 0 && (
                <p className="py-6 text-center text-[13.5px] text-[#526075]">
                  Tidak ada mitra yang cocok dengan pencarian.
                </p>
              )}
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Tabel daftar mitra lapangan"
              className="hidden md:block overflow-x-auto min-h-[360px] bg-white rounded-2xl border border-[#DCE5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
            >
              <table className="w-full text-left text-[13px]">
                <thead className="bg-[#F4F7FB] text-[12px] font-semibold text-[#334155]">
                  <tr>
                    <th scope="col" className="px-4 py-3">ID SOBAT</th>
                    <th scope="col" className="px-4 py-3">Nama Mitra</th>
                    <th scope="col" className="px-4 py-3">Kecamatan</th>
                    <th scope="col" className="px-4 py-3">Kontak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {partners.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F4F7FB]">
                      <td className="px-4 py-2.5 font-mono text-[12px] text-[#0A58CA] whitespace-nowrap tabular-nums">
                        {p.sobat_id}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-[#0F172A]">{p.name}</td>
                      <td className="px-4 py-2.5 text-[#334155]">{p.district || '-'}</td>
                      <td className="px-4 py-2.5 font-mono text-[12px] text-[#526075] whitespace-nowrap tabular-nums">
                        {p.phone || '-'}
                      </td>
                    </tr>
                  ))}
                  {partners.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-[#526075]">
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
