import React from 'react';
import { ApiErrorCard, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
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

  const cards = resolvePageCards(data, {
    excludeSections: ['home_matriks'],
    fallbackMeta: Object.fromEntries(
      Object.entries(SECTION_META).map(([k, v]) => [
        k,
        {
          kicker: v.kicker,
          title: v.title,
          description: v.subtitle ?? null,
          displayConfig:
            k === 'persuratan' || k === 'anggaran_emonev'
              ? { span: 'full' }
              : k === 'apel'
                ? { variant: 'mint' }
                : undefined,
        },
      ])
    ),
  });
  const totalLinks = cards.reduce((acc, c) => acc + c.links.length, 0);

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

      {!loading && !error && cards.length === 0 && (
        <div className="card text-[#3D3D3D] text-[14px]">
          Belum ada kartu atau tautan aktif untuk Subbagian Umum.
        </div>
      )}

      {!loading && !error && cards.length > 0 && (
        <DynamicTeamCardGrid
          cards={cards}
          getLinkVariant={(link) => (link.badge === 'AKTIF' ? 'gold' : 'sunken')}
        />
      )}
    </SubpageLayout>
  );
}
