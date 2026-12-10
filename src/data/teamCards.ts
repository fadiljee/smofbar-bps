export interface TeamCardDefinition {
  section: string;
  title: string;
  description: string;
}

export function formatSectionTitle(section: string): string {
  return section.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export const TEAM_CARD_CONFIGS: Record<string, { pageTitle: string; cards: TeamCardDefinition[] }> = {
  umum: {
    pageTitle: 'Subbagian Umum',
    cards: [
      { section: 'persuratan', title: 'Persuratan (SRIKANDI, SIMORAT)', description: 'Tata kelola naskah dinas & template surat.' },
      { section: 'sk_kpa', title: 'Surat Keputusan (SK) KPA', description: 'Format, nomor, dan softfile SK KPA.' },
      { section: 'ckp', title: 'Capaian Kinerja Pegawai (CKP)', description: 'Tautan unggah dan folder drive CKP.' },
      { section: 'materi_umum', title: 'Materi Umum Administrasi', description: 'Pedoman administrasi, template SPJ, dan file lainnya.' },
      { section: 'anggaran_emonev', title: 'DIPA, POK, Perawas RPD & E-Monev', description: 'POK, revisi POK, Perawas RPD, dan portal E-Monev.' },
      { section: 'operasional', title: 'ATK, Arsip SEKAR, BOS, KiPApp & Drive Umum', description: 'Layanan operasional harian Subbagian Umum.' },
      { section: 'akuntansi', title: 'Akuntansi & Perbendaharaan', description: 'E-Calk LK, SAKTI, Gaji Pegawai, dan SIMPONI.' },
      { section: 'spj', title: 'Rekap Kelengkapan SPJ', description: 'Pratinjau dokumen kekurangan kelengkapan SPJ.' },
      { section: 'apel', title: 'Kelengkapan Pelaksanaan Apel', description: 'Softcopy susunan acara dan kelengkapan apel.' },
    ],
  },
  sdm: {
    pageTitle: 'Manajemen SDM',
    cards: [
      { section: 'akses_cepat', title: 'Database Pegawai, Mitra & Evaluasi PPNPN', description: 'Akses cepat direktori pegawai, mitra, dan form PPNPN.' },
      { section: 'tenaga_ahli_daya', title: 'Manajemen Tenaga Ahli Daya', description: 'DB ahli daya, laporan harian, evaluasi kinerja, dan perjanjian kinerja.' },
      { section: 'monitoring', title: 'Struktur Tim, Monitoring Admin & Disiplin KJK', description: 'Embed spreadsheet struktur tim, administrasi SDM, dan KJK.' },
      { section: 'pegawai_teladan', title: 'Pegawai Teladan Triwulanan', description: 'Input penilaian tim penilai & dashboard pegawai terbaik.' },
    ],
  },
  sosial: {
    pageTitle: 'Statistik Sosial',
    cards: [
      { section: 'survei_utama', title: 'Survei Utama (Sakernas, Susenas, Podes)', description: 'Monitoring dan drive dokumentasi survei utama.' },
      { section: 'kinerja_sp2020', title: 'Kinerja, Nomor Surat & SP2020', description: 'Monitoring kinerja sosial, nomor surat, dan dashboard SP2020.' },
    ],
  },
  distribusi: {
    pageTitle: 'Statistik Distribusi',
    cards: [
      { section: 'brs', title: 'Berita Rilis Statistik (BRS)', description: 'Jadwal piket petugas BRS.' },
      { section: 'harga', title: 'Survei Harga (RAX-AL, SHP, SHPed, SHK, SHPB)', description: 'Akses monitoring 4 survei harga dan RAX-AL.' },
      { section: 'pariwisata', title: 'Jasa Akomodasi (VHTS)', description: 'Survei tingkat penghunian kamar hotel.' },
      { section: 'operasional', title: 'Sampel & Anggaran Distribusi', description: 'Alokasi sampel dan anggaran fungsi Distribusi.' },
    ],
  },
  nerwilis: {
    pageTitle: 'Nerwilis (Neraca Wilayah)',
    cards: [
      { section: 'kanal_utama', title: 'Kanal Utama Nerwilis', description: 'Neraca Produksi, Neraca Pengeluaran, dan Analisis Lintas Sektor.' },
      { section: 'operasional', title: 'Tautan Operasional Nerwilis', description: 'Target & realisasi, fenomena PDRB, dokumentasi, dan snapshot.' },
    ],
  },
  pti: {
    pageTitle: 'PTI (Pengolahan & TI)',
    cards: [
      { section: 'layanan_it', title: 'Layanan IT & Jaringan', description: 'Perangkat IT, Mania, SSO, VPN, dan Helpdesk Tim SIS.' },
      { section: 'diseminasi', title: 'Diseminasi & Pelayanan (PST)', description: 'All in 1 PST dan Pestara.' },
      { section: 'dda_kcda', title: 'Kelola DDA, KCDA & SIMDASI', description: 'Ruang kerja DDA, KCDA, dan SIMDASI.' },
      { section: 'pengelolaan_web', title: 'Pengelolaan Website & PPID', description: 'Backend website, PPID, dan portal publikasi.' },
      { section: 'pekppp', title: 'PEKPPP', description: 'Dokumen kerja dan evaluasi pelayanan publik.' },
      { section: 'pengolahan_survei', title: 'Pengolahan Survei', description: 'Monitoring entri, Fasih-SM, Web Monitoring, dan IPD.' },
      { section: 'pengolahan_peta', title: 'Pengolahan Peta (FRS & GS)', description: 'Web FRS, Web GS, dan cek lokasi.' },
    ],
  },
  lapangan: {
    pageTitle: 'Manajemen Lapangan & Mitra',
    cards: [
      { section: 'mitbar', title: 'MITBAR 2026', description: 'Rekap & alokasi mitra lapangan MITBAR 2026.' },
      { section: 'database_mitra', title: 'Database KEPKA & Penilaian Mitra', description: 'Database mitra KEPKA 2026 dan penilaian kinerja.' },
    ],
  },
  pss: {
    pageTitle: 'Pembinaan Statistik Sektoral',
    cards: [
      { section: 'web_pss', title: 'Web PSS', description: 'Tautan utama portal Web Pembinaan Statistik Sektoral.' },
      { section: 'kumpulan_spk', title: 'Kumpulan SPK', description: 'Kumpulan dokumen SPK untuk OPD.' },
      { section: 'kumpulan_link', title: 'Kumpulan Link', description: 'Kumpulan tautan berkas dan pendukung PSS.' },
      { section: 'romantik_metadata_spesial', title: 'Romantik, Metadata & Spesial', description: 'Romantik (Eksternal & Admin), Metadata (Web INDAH), dan Spesial (Web Spesial).' },
      { section: 'kegiatan_pembinaan', title: 'Kegiatan Pembinaan', description: 'Spreadsheet rancangan pembinaan statistik sektoral.' },
      { section: 'aliran_data', title: 'Aliran Data', description: 'Lembar Kerja (LK) aliran data sektoral.' },
      { section: 'epss', title: 'EPSS (Evaluasi Pembinaan Statistik Sektoral)', description: 'Materi, LK Pengerjaan, SIMBATIK, Folder Kerja, dan Web EPSS Eksternal.' },
    ],
  },
  rb: {
    pageTitle: 'Reformasi Birokrasi & Monitoring ZI',
    cards: [
      { section: 'portal', title: 'Portal Monitoring ZI', description: 'Tautan utama portal Monitoring ZI.' },
      { section: 'dokumen_inti', title: 'Dokumen Inti ZI 2027', description: 'LKE 2027, Drive Bukti Dukung, Pedoman ZIAPP, dan Materi Rapat.' },
      { section: 'arsip_2026', title: 'Arsip ZI 2026', description: 'Site Provinsi, Drive Provinsi, dan LKE ZI 2026.' },
      { section: 'presizi', title: 'Sumber PresiZi', description: 'Portal, sosialisasi, dan panduan PresiZi.' },
      { section: 'ziapp', title: 'Sumber ZIAPP', description: 'Portal, panduan, materi launching, rekaman, dan tanya jawab.' },
    ],
  },
  humas: {
    pageTitle: 'Humas',
    cards: [
      { section: 'portal', title: 'Portal Humas (Sipalink)', description: 'Pusat tautan kehumasan BPS Kab. Bangka Barat.' },
      { section: 'sosmed', title: 'Media Sosial Resmi', description: 'Instagram, YouTube, dan Facebook resmi satker.' },
    ],
  },
  evaluasi: {
    pageTitle: 'Analisis Evaluasi SMOFBAR',
    cards: [
      { section: 'skd', title: 'Dashboard SKD', description: 'Tautan dashboard Survei Kebutuhan Data BPS.' },
    ],
  },
};
