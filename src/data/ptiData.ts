export interface PtiLinkItem {
  title: string;
  badge: string;
  desc: string;
  href: string;
}

export const PTI_LINKS = {
  databasePerangkatIt: 'https://docs.google.com/spreadsheets/',
  webMania: 'https://mania.bps.go.id/',
  ssoBps: 'https://sso.bps.go.id/',
  vpnBps: 'https://vpn.bps.go.id/',
  kumpulanLinkIt: 'https://drive.google.com/',
  timSisHelpdesk: 'https://docs.google.com/forms/',
};

export const DISEMINASI_UTAMA: PtiLinkItem[] = [
  {
    title: 'All in 1 PST',
    badge: 'LINK SITE',
    desc: 'Portal terpadu layanan Pelayanan Statistik Terpadu (PST) BPS Kab. Bangka Barat.',
    href: 'https://sites.google.com/',
  },
  {
    title: 'Pestara',
    badge: 'LINK WEB',
    desc: 'Akses aplikasi & kanal diseminasi informasi statistik daerah Pestara.',
    href: 'https://bangkabaratkab.bps.go.id/',
  },
  {
    title: 'Jadwal Jaga PST',
    badge: 'SPREADSHEET',
    desc: 'Daftar pembagian jadwal petugas jaga layanan konsultasi PST harian.',
    href: 'https://docs.google.com/spreadsheets/',
  },
  {
    title: 'Jadwal Publikasi',
    badge: 'SPREADSHEET',
    desc: 'Kalender target rilis dan jadwal pemutakhiran publikasi statistik daerah.',
    href: 'https://docs.google.com/spreadsheets/',
  },
];

export const KELOLA_DDA_KCDA: PtiLinkItem[] = [
  {
    title: 'Link Kerja DDA',
    badge: 'LINK',
    desc: 'Ruang kerja penyusunan Daerah Dalam Angka Kabupaten Bangka Barat.',
    href: 'https://drive.google.com/',
  },
  {
    title: 'Link Kerja KCDA',
    badge: 'LINK',
    desc: 'Kompilasi tabel Kecamatan Dalam Angka lintas kecamatan.',
    href: 'https://drive.google.com/',
  },
  {
    title: 'Link SIMDASI',
    badge: 'WEB',
    desc: 'Sistem Informasi Manajemen Data Statistik Terintegrasi BPS.',
    href: 'https://simdasi.bps.go.id/',
  },
];

export const PENGELOLAAN_WEB: PtiLinkItem[] = [
  {
    title: 'Backend Website',
    badge: 'WEB',
    desc: 'Panel admin pengelolaan konten berita, tabel dinamis & infografis web.',
    href: 'https://bangkabaratkab.bps.go.id/',
  },
  {
    title: 'Backend PPID',
    badge: 'WEB',
    desc: 'Manajemen dokumen informasi publik Pejabat Pengelola Informasi & Dokumentasi.',
    href: 'https://ppid.bps.go.id/',
  },
  {
    title: 'Portal Publikasi',
    badge: 'WEB',
    desc: 'Direktori publikasi resmi & katalog buku statistik terbitan BPS.',
    href: 'https://bangkabaratkab.bps.go.id/publication',
  },
];

export const PEKPPP_ITEMS: PtiLinkItem[] = [
  {
    title: 'Link Kerja PEKPPP',
    badge: 'LINK',
    desc: 'Dokumen kerja dan bukti dukung pemantauan serta evaluasi kinerja penyelenggaraan pelayanan publik.',
    href: 'https://drive.google.com/',
  },
  {
    title: 'Spreadsheet Rencana PEKPPP',
    badge: 'SPREADSHEET',
    desc: 'Matriks rencana aksi, pembagian PIC, dan progres pemenuhan seluruh indikator PEKPPP.',
    href: 'https://docs.google.com/spreadsheets/',
  },
];

export const PENGOLAHAN_SURVEI: PtiLinkItem[] = [
  {
    title: 'Monitoring Entri Dokumen',
    badge: 'LINK DRIVE',
    desc: 'Pemantauan progres penerimaan, batching, dan entri dokumen survei/sensus.',
    href: 'https://drive.google.com/',
  },
  {
    title: 'Fasih-SM',
    badge: 'LINK WEB',
    desc: 'Dashboard manajemen pengawasan pendataan lapangan berbasis Fasih.',
    href: 'https://fasih-sm.bps.go.id/',
  },
  {
    title: 'Web Monitoring',
    badge: 'LINK WEB',
    desc: 'Portal pemantauan realisasi target sampel dan progres pengolahan pusat.',
    href: 'https://webmonitoring.bps.go.id/',
  },
  {
    title: 'Web IPD Babel',
    badge: 'LINK WEB',
    desc: 'Portal Indeks Pembangunan Desa & pengolahan wilayah Provinsi Kep. Babel.',
    href: 'https://babel.bps.go.id/',
  },
];

export const PENGOLAHAN_PETA_GRID: PtiLinkItem[] = [
  {
    title: 'Web FRS',
    badge: 'LINK WEB',
    desc: 'Finalisasi & pengelolaan kerangka sampel wilayah kerja statistik (FRS).',
    href: 'https://frs.bps.go.id/',
  },
  {
    title: 'Web GS',
    badge: 'LINK WEB',
    desc: 'Portal geospasial & pemutakhiran muatan peta wilayah kerja statistik.',
    href: 'https://gs.bps.go.id/',
  },
  {
    title: 'Monitoring Pengumpulan Peta',
    badge: 'SPREADSHEET',
    desc: 'Pelacakan kelengkapan pengumpulan sketsa & berkas peta dari lapangan.',
    href: 'https://docs.google.com/spreadsheets/',
  },
  {
    title: 'Cek Lokasi',
    badge: 'LINK WEB',
    desc: 'Verifikasi titik koordinat, batas SLS, dan posisi geospasial lapangan.',
    href: 'https://maps.google.com/',
  },
];
