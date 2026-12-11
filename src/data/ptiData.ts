export type PtiSpreadsheetId =
  | 'perangkat-it'
  | 'jadwal-pst'
  | 'jadwal-publikasi'
  | 'rencana-pekppp'
  | 'monitoring-peta';

export interface PtiLinkItem {
  title: string;
  badge: string;
  desc: string;
  href: string;
  spreadsheetId?: PtiSpreadsheetId;
}

export interface PtiSpreadsheetSheet {
  id: PtiSpreadsheetId;
  tabLabel: string;
  title: string;
  pilar: string;
  description: string;
  embedUrl?: string; // Isi dengan URL Google Sheets .../htmlembed atau .../pubhtml untuk live iframe
  columns: string[];
  rows: string[][];
  lastUpdated: string;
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
    href: 'https://bangkabaratkab.bps.go.id/',
  },
  {
    title: 'Pestara',
    badge: 'LINK WEB',
    desc: 'Akses aplikasi & kanal diseminasi informasi statistik daerah Pestara.',
    href: 'https://bangkabaratkab.bps.go.id/',
  },
  {
    title: 'Jadwal Jaga PST',
    badge: 'TAMPIL LANGSUNG',
    desc: 'Daftar pembagian jadwal petugas jaga layanan konsultasi PST harian.',
    href: '#spreadsheet-jadwal-pst',
    spreadsheetId: 'jadwal-pst',
  },
  {
    title: 'Jadwal Publikasi',
    badge: 'TAMPIL LANGSUNG',
    desc: 'Kalender target rilis dan jadwal pemutakhiran publikasi statistik daerah.',
    href: '#spreadsheet-jadwal-publikasi',
    spreadsheetId: 'jadwal-publikasi',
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
    badge: 'TAMPIL LANGSUNG',
    desc: 'Matriks rencana aksi, pembagian PIC, dan progres pemenuhan seluruh indikator PEKPPP.',
    href: '#spreadsheet-rencana-pekppp',
    spreadsheetId: 'rencana-pekppp',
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
    badge: 'TAMPIL LANGSUNG',
    desc: 'Pelacakan kelengkapan pengumpulan sketsa & berkas peta dari lapangan.',
    href: '#spreadsheet-monitoring-peta',
    spreadsheetId: 'monitoring-peta',
  },
  {
    title: 'Cek Lokasi',
    badge: 'LINK WEB',
    desc: 'Verifikasi titik koordinat, batas SLS, dan posisi geospasial lapangan.',
    href: 'https://maps.google.com/',
  },
];

export const PTI_SPREADSHEETS: PtiSpreadsheetSheet[] = [
  {
    id: 'perangkat-it',
    tabLabel: 'Database Perangkat IT',
    title: 'Database Perangkat IT & Inventaris Jaringan',
    pilar: 'PILAR 01 • LAYANAN IT',
    description:
      'Rekapitulasi perangkat kerja, PC/laptop, server, dan peralatan jaringan operasional BPS Kabupaten Bangka Barat.',
    embedUrl: '',
    columns: ['Kode Aset', 'Nama Perangkat', 'Ruangan / Unit', 'Penanggung Jawab', 'Kondisi', 'Status'],
    rows: [
      ['IT-1903-01', 'Server Pengolahan & NAS Lokal', 'Ruang Server PTI', 'Ridho Juniar, S.ST', 'Baik', 'Aktif'],
      ['IT-1903-02', 'PC Workstation Entri 01–04', 'Ruang Pengolahan', 'Muhammad Raqi Tama, S.Tr.Stat', 'Baik', 'Aktif'],
      ['IT-1903-03', 'Router & Switch Core Kantor', 'Rak Jaringan Lt. 1', 'Tim SIS / IPDS', 'Baik', 'Aktif'],
      ['IT-1903-04', 'Perangkat Kiosk Layanan PST', 'Ruang PST', 'Petugas Jaga PST', 'Baik', 'Siap'],
      ['IT-1903-05', 'Laptop Pengawasan Lapangan', 'Inventaris PTI', 'Tim Teknis Lapangan', 'Perawatan', 'Pemeliharaan'],
    ],
    lastUpdated: 'Pemutakhiran Terakhir • Tim PTI 1903',
  },
  {
    id: 'jadwal-pst',
    tabLabel: 'Jadwal Jaga PST',
    title: 'Jadwal Petugas Jaga Pelayanan Statistik Terpadu (PST)',
    pilar: 'PILAR 02 • DISEMINASI',
    description:
      'Pembagian piket petugas layanan konsultasi data, permintaan tabel dinamis, dan perpustakaan BPS Kab. Bangka Barat.',
    embedUrl: '',
    columns: ['Hari', 'Sesi Pagi (08.00–12.00)', 'Sesi Siang (13.00–16.00)', 'Pendamping Teknis', 'Status'],
    rows: [
      ['Senin', 'Petugas PST Shift A', 'Petugas PST Shift B', 'Tim PTI / IPDS', 'Aktif'],
      ['Selasa', 'Petugas PST Shift C', 'Petugas PST Shift A', 'Tim Nerwilis', 'Aktif'],
      ['Rabu', 'Petugas PST Shift B', 'Petugas PST Shift D', 'Tim Statistik Sosial', 'Aktif'],
      ['Kamis', 'Petugas PST Shift D', 'Petugas PST Shift C', 'Tim Statistik Produksi', 'Aktif'],
      ['Jumat', 'Petugas PST Shift A', 'Petugas PST Shift B', 'Tim Statistik Distribusi', 'Aktif'],
    ],
    lastUpdated: 'Jadwal Mingguan • Ruang PST 1903',
  },
  {
    id: 'jadwal-publikasi',
    tabLabel: 'Jadwal Publikasi',
    title: 'Kalender & Jadwal Rilis Publikasi Statistik Daerah',
    pilar: 'PILAR 02 • DISEMINASI',
    description:
      'Target penyelesaian naskah, layouting, approval, dan tanggal rilis resmi publikasi di Website BPS Kab. Bangka Barat.',
    embedUrl: '',
    columns: ['Judul Publikasi', 'Fungsi Pengampu', 'Target Rilis', 'Penanggung Jawab', 'Status'],
    rows: [
      ['Kabupaten Bangka Barat Dalam Angka (DDA)', 'PTI / Lintas Fungsi', 'Februari 2025', 'Tim DDA 1903', 'Terbit'],
      ['Kecamatan Dalam Angka (6 Kecamatan)', 'PTI / Lintas Fungsi', 'September 2025', 'Tim KCDA 1903', 'Proses'],
      ['Statistik Kesejahteraan Rakyat Babar', 'Statistik Sosial', 'Triwulan IV', 'Tim Sosial 1903', 'Terjadwal'],
      ['Produk Domestik Regional Bruto (PDRB)', 'Nerwilis', 'April 2025', 'Tim Nerwilis 1903', 'Terbit'],
      ['Indikator Kesejahteraan Petani & Harga', 'Produksi & Distribusi', 'Triwulan III', 'Tim Teknis 1903', 'Terjadwal'],
    ],
    lastUpdated: 'Kalender Publikasi • TA 2025',
  },
  {
    id: 'rencana-pekppp',
    tabLabel: 'Rencana PEKPPP',
    title: 'Spreadsheet Rencana Aksi & Bukti Dukung PEKPPP',
    pilar: 'PILAR 02 • PEKPPP',
    description:
      'Pemantauan pemenuhan 6 aspek evaluasi pelayanan publik (Kebijakan Pelayanan, SDM, Sarpras, SIPP, Konsultasi, Inovasi).',
    embedUrl: '',
    columns: ['Aspek PEKPPP', 'Indikator Utama', 'PIC', 'Kelengkapan Bukti', 'Status'],
    rows: [
      ['01. Kebijakan Pelayanan', 'Standar Pelayanan & Maklumat PST', 'Tim Diseminasi', 'Dokumen SK & Foto', 'Selesai'],
      ['02. Profesionalisme SDM', 'Kompetensi & Jadwal Petugas PST', 'Tim Umum & PTI', 'Sertifikat & Jadwal', 'Selesai'],
      ['03. Sarana & Prasarana', 'Ruang Laktasi, Disabilitas & Parkir', 'Subbagian Umum', 'Dokumentasi Sarpras', 'Siap'],
      ['04. Sistem Informasi (SIPP)', 'Portal All in 1 PST & Website', 'Tim PTI / IPDS', 'Tautan & Log Layanan', 'Aktif'],
      ['05. Konsultasi & Pengaduan', 'Kanal Pengaduan & Tindak Lanjut', 'Tim PST & Humas', 'Rekap Pengaduan', 'Proses'],
    ],
    lastUpdated: 'Matriks Rencana Kerja • PEKPPP 1903',
  },
  {
    id: 'monitoring-peta',
    tabLabel: 'Monitoring Peta',
    title: 'Monitoring Pengumpulan Peta & Wilayah Kerja Statistik',
    pilar: 'PILAR 04 • PENGOLAHAN PETA',
    description:
      'Pelacakan progres pengumpulan peta sketsa SLS, validasi batas wilayah, dan sinkronisasi muatan FRS/GS per kecamatan.',
    embedUrl: '',
    columns: ['Kecamatan', 'Total Desa/Kel', 'Peta Terkumpul', 'Validasi FRS / GS', 'Status'],
    rows: [
      ['Mentok', '7 Desa/Kel', '100%', 'Sinkron', 'Selesai'],
      ['Simpang Teritip', '13 Desa', '100%', 'Sinkron', 'Selesai'],
      ['Jebus', '11 Desa', '91%', 'Verifikasi Batas', 'Proses'],
      ['Kelapa', '14 Desa', '100%', 'Sinkron', 'Selesai'],
      ['Tempilang', '9 Desa', '89%', 'Verifikasi Batas', 'Proses'],
      ['Parittiga', '10 Desa', '100%', 'Sinkron', 'Selesai'],
    ],
    lastUpdated: 'Rekap Wilkerstat • 6 Kecamatan',
  },
];
