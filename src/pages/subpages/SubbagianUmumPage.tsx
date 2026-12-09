import React from 'react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, PageNavigationProps } from '../../types';

const SECTION_META: Record<string, { kicker: string; title: string; subtitle?: string }> = {
  persuratan: {
    kicker: 'SEKSI 01-03 / PERSURATAN',
    title: 'Tata Kelola Naskah Dinas (SRIKANDI, SIMORAT)',
  },
  sk_kpa: {
    kicker: 'SURAT KEPUTUSAN KPA',
    title: 'Administrasi SK KPA',
  },
  ckp: {
    kicker: 'SEKSI 04 / CAPAIAN KINERJA PEGAWAI (CKP)',
    title: 'Capaian Kinerja Pegawai (CKP)',
  },
  materi_umum: {
    kicker: 'MATERI UMUM / ADMINISTRASI & SPJ',
    title: 'Materi Umum Administrasi',
    subtitle: 'Referensi pedoman administrasi, template kelengkapan SPJ, dan berkas pendukung umum.',
  },
  anggaran_emonev: {
    kicker: 'SEKSI 05 / DIPA, POK, PERAWAS RPD & E-MONEV',
    title: 'Anggaran, POK & E-Monev',
  },
  operasional: {
    kicker: 'SEKSI 06-07 / ATK, ARSIP SEKAR, BOS, KIPAPP & DRIVE UMUM',
    title: 'Layanan Operasional & Drive Umum',
  },
  akuntansi: {
    kicker: 'SEKSI 08 / AKUNTANSI & PERBENDAHARAAN',
    title: 'Aplikasi Akuntansi & Perbendaharaan',
  },
  spj: {
    kicker: 'SEKSI 09-10 / KELENGKAPAN SPJ',
    title: 'Rekap Kelengkapan SPJ',
  },
  apel: {
    kicker: 'SEKSI 11 / KELENGKAPAN APEL',
    title: 'Kelengkapan Pelaksanaan Apel BPS Kab. Bangka Barat',
  },
};

export function SubbagianUmumPage(props: PageNavigationProps) {
  const { data, loading, error, refetch } = useApiQuery<ApiPageDetail>('/api/pages/subbagian-umum');

  const linksBySection = data?.links ?? {};
  const sectionKeys = Object.keys(linksBySection);
  const totalLinks = sectionKeys.reduce((acc, k) => acc + (linksBySection[k]?.length ?? 0), 0);

  return (
    <SubpageLayout
      pageId="02"
      badgeText={`BERANDA / SUBBAGIAN UMUM  |  ${totalLinks} TAUTAN AKTIF (REST API)`}
      title={data?.page.title || 'Subbagian Umum'}
      subtitle={data?.page.subtitle || 'Layanan administrasi, persuratan, CKP, anggaran, dan perbendaharaan.'}
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat tautan Subbagian Umum..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && sectionKeys.length === 0 && (
        <div className="bg-white border border-[#E6E6E6] rounded-[14px] p-6 text-[#3D3D3D] font-jakarta text-[14px]">
          Belum ada tautan aktif untuk Subbagian Umum.
        </div>
      )}

      {!loading && !error && sectionKeys.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
          {sectionKeys.map((sectionKey) => {
            const meta = SECTION_META[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' ').toUpperCase(),
              title: formatSectionTitle(sectionKey),
            };
            const items = linksBySection[sectionKey] ?? [];
            const isFullWidth = sectionKey === 'persuratan' || sectionKey === 'anggaran_emonev';

            return (
              <div
                key={sectionKey}
                className={`${
                  sectionKey === 'apel'
                    ? 'bg-[#DDF1EC] border-[#4DB6AC]'
                    : 'bg-white border-[#E6E6E6]'
                } ${isFullWidth ? 'lg:col-span-2' : ''} border rounded-[14px] p-[25px] flex flex-col gap-[14px]`}
              >
                <p className="font-fira font-bold text-[#3D3D3D] text-[11px] uppercase">
                  {meta.kicker} ({items.length})
                </p>
                <h2 className="font-jakarta font-bold text-[#1C1C1C] text-[20px]">{meta.title}</h2>
                {meta.subtitle && (
                  <p className="font-jakarta text-[#3D3D3D] text-[13px]">{meta.subtitle}</p>
                )}
                <div className="flex flex-wrap gap-[10px] items-start w-full">
                  {items.map((link) => (
                    <ApiLinkButton
                      key={link.id}
                      link={link}
                      variant={link.badge === 'AKTIF' ? 'gold' : 'primary'}
                    />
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
