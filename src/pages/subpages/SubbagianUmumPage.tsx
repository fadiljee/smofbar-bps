import React from 'react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

const SECTION_META: Record<string, { kicker: string; title: string; subtitle?: string }> = {
  persuratan: {
    kicker: 'Seksi 01-03 · Persuratan',
    title: 'Tata Kelola Naskah Dinas (SRIKANDI, SIMORAT)',
  },
  sk_kpa: {
    kicker: 'Surat Keputusan KPA',
    title: 'Administrasi SK KPA',
  },
  ckp: {
    kicker: 'Seksi 04 · Capaian Kinerja Pegawai',
    title: 'Capaian Kinerja Pegawai (CKP)',
  },
  materi_umum: {
    kicker: 'Materi Umum · Administrasi & SPJ',
    title: 'Materi Umum Administrasi',
    subtitle: 'Referensi pedoman administrasi, template kelengkapan SPJ, dan berkas pendukung umum.',
  },
  anggaran_emonev: {
    kicker: 'Seksi 05 · DIPA, POK, Perawas RPD & E-Monev',
    title: 'Anggaran, POK & E-Monev',
  },
  operasional: {
    kicker: 'Seksi 06-07 · ATK, Arsip Sekar, BOS, KIPAPP & Drive Umum',
    title: 'Layanan Operasional & Drive Umum',
  },
  akuntansi: {
    kicker: 'Seksi 08 · Akuntansi & Perbendaharaan',
    title: 'Aplikasi Akuntansi & Perbendaharaan',
  },
  spj: {
    kicker: 'Seksi 09-10 · Kelengkapan SPJ',
    title: 'Rekap Kelengkapan SPJ',
  },
  apel: {
    kicker: 'Seksi 11 · Kelengkapan Apel',
    title: 'Kelengkapan Pelaksanaan Apel BPS Kab. Bangka Barat',
  },
};

export function SubbagianUmumPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/subbagian-umum');

  const linksBySection = data?.links ?? {};
  const sectionKeys = Object.keys(linksBySection).filter((k) => k !== 'home_matriks');
  const totalLinks = sectionKeys.reduce((acc, k) => acc + (linksBySection[k]?.length ?? 0), 0);

  return (
    <SubpageLayout
      pageId="02"
      badgeText={`Subbagian Umum · ${totalLinks} tautan aktif`}
      title={data?.page.title || 'Subbagian Umum'}
      subtitle={data?.page.subtitle || 'Layanan administrasi, persuratan, CKP, anggaran, dan perbendaharaan.'}
      {...props}
    >
      {loading && <CardGridSkeleton count={6} cols={2} pills={3} />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && sectionKeys.length === 0 && (
        <div className="card text-[#3D3D3D] text-[14px]">
          Belum ada tautan aktif untuk Subbagian Umum.
        </div>
      )}

      {!loading && !error && sectionKeys.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {sectionKeys.map((sectionKey) => {
            const meta = SECTION_META[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' '),
              title: formatSectionTitle(sectionKey),
            };
            const items = linksBySection[sectionKey] ?? [];
            const isFullWidth = sectionKey === 'persuratan' || sectionKey === 'anggaran_emonev';
            const isHighlighted = sectionKey === 'apel';

            return (
              <article
                key={sectionKey}
                className={`rounded-[28px] p-6 sm:p-7 flex flex-col gap-4 h-full min-w-0 transition-shadow duration-200 ${
                  isHighlighted
                    ? 'bg-[#DDF1EC]/65 shadow-sm ring-1 ring-[#4DB6AC]/30 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)]'
                    : 'bg-white shadow-sm ring-1 ring-black/5 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)]'
                } ${isFullWidth ? 'lg:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{meta.kicker}</p>
                  <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                    {meta.title}
                  </h2>
                  {meta.subtitle && (
                    <p className="text-[14px] text-[#3D3D3D] leading-relaxed">{meta.subtitle}</p>
                  )}
                </div>

                <div className="mt-auto pt-2 flex flex-wrap gap-2.5 items-start w-full">
                  {items.map((link) => (
                    <ApiLinkButton
                      key={link.id}
                      link={link}
                      variant={link.badge === 'AKTIF' ? 'gold' : 'sunken'}
                    />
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
