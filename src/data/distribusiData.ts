export interface DocSlide {
  id: number;
  tag: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  theme: 'market' | 'hotel' | 'rural' | 'tpid';
}

export interface InflasiSlide {
  id: number;
  tag: string;
  title: string;
  period: string;
  headlineValue: string;
  headlineLabel: string;
  commodities: { name: string; change: string; trend: 'up' | 'down' }[];
  summary: string;
}

export const DOKUMENTASI_SLIDES: DocSlide[] = [
  {
    id: 1,
    tag: '01 / 04 • SURVEI HARGA KONSUMEN (SHK)',
    title: 'Pencacahan Harga Komoditas Pangan di Pasar Tradisional Mentok',
    date: 'Senin, 17 Februari 2025',
    location: 'Pasar Mentok, Kab. Bangka Barat',
    caption:
      'Petugas Fungsi Statistik Distribusi melakukan pemantauan langsung harga beras, cabai merah, bawang merah, dan ikan segar mingguan.',
    theme: 'market',
  },
  {
    id: 2,
    tag: '02 / 04 • SURVEI JASA AKOMODASI (VHTS)',
    title: 'Kunjungan & Supervisi Tingkat Penghunian Kamar Hotel (VHTS)',
    date: 'Rabu, 19 Februari 2025',
    location: 'Kecamatan Mentok & Kelapa',
    caption:
      'Verifikasi data tingkat hunian kamar dan rata-rata lama menginap tamu domestik maupun mancanegara bersama pengelola akomodasi.',
    theme: 'hotel',
  },
  {
    id: 3,
    tag: '03 / 04 • SURVEI HARGA PEDESAAN (SHPed)',
    title: 'Pengawasan Lapangan Harga Produsen Pertanian & Perdesaan',
    date: 'Rabu, 12 Maret 2025',
    location: 'Kecamatan Simpang Teritip & Parittiga',
    caption:
      'Pendataan harga jual hasil panen lada, kelapa sawit, dan hortikultura di tingkat petani untuk penghitungan Nilai Tukar Petani (NTP).',
    theme: 'rural',
  },
  {
    id: 4,
    tag: '04 / 04 • KOORDINASI PENGENDALIAN INFLASI',
    title: 'Rapat Koordinasi Mingguan Tim Pengendalian Inflasi Daerah (TPID)',
    date: 'Senin, 24 Februari 2025',
    location: 'Ruang Rapat & PST BPS Kab. Bangka Barat',
    caption:
      'Paparan perkembangan Indeks Perkembangan Harga (IPH) dan evaluasi pasokan bahan pokok strategis bersama Pemkab Bangka Barat.',
    theme: 'tpid',
  },
];

export const INFLASI_SLIDES: InflasiSlide[] = [
  {
    id: 1,
    tag: '01 / 04 • INFLASI TAHUNAN (Y-ON-Y)',
    title: 'Perkembangan Indeks Harga Konsumen (IHK) & Inflasi Tahunan',
    period: 'Triwulan I — TA 2025',
    headlineValue: '2,14%',
    headlineLabel: 'Inflasi Year-on-Year (y-on-y) Terkendali di Bawah Sasaran Nasional',
    commodities: [
      { name: 'Beras & Pangan Pokok', change: '+0,18%', trend: 'up' },
      { name: 'Ikan Segar Hasil Tangkap', change: '-0,09%', trend: 'down' },
      { name: 'Perawatan Pribadi & Emas', change: '+0,24%', trend: 'up' },
    ],
    summary:
      'Stabilitas harga di Kabupaten Bangka Barat terjaga berkat kelancaran distribusi pasokan pangan antar-kecamatan.',
  },
  {
    id: 2,
    tag: '02 / 04 • INFLASI BULANAN (M-TO-M)',
    title: 'Dinamika Harga Bulanan & Andil Kelompok Pengeluaran',
    period: 'Laporan Bulanan BRS Distribusi',
    headlineValue: '0,18%',
    headlineLabel: 'Inflasi Month-to-Month (m-to-m) Kelompok Makanan, Minuman & Tembakau',
    commodities: [
      { name: 'Cabai Merah & Rawit', change: '-0,12%', trend: 'down' },
      { name: 'Telur Ayam Ras', change: '+0,06%', trend: 'up' },
      { name: 'Tarif Angkutan Laut/Darat', change: '+0,04%', trend: 'up' },
    ],
    summary:
      'Penurunan harga komoditas hortikultura menahan laju inflasi bulanan pasca puncak permintaan musiman.',
  },
  {
    id: 3,
    tag: '03 / 04 • INDEKS PERKEMBANGAN HARGA (IPH)',
    title: 'Pemantauan Mingguan IPH & Komoditas Pangan Strategis TPID',
    period: 'Monitoring Mingguan Pasar Mentok',
    headlineValue: '-0,42%',
    headlineLabel: 'Perubahan IPH Mingguan — Tren Harga Pangan Pokok Melandai',
    commodities: [
      { name: 'Bawang Merah', change: '-0,19%', trend: 'down' },
      { name: 'Daging Ayam Ras', change: '-0,15%', trend: 'down' },
      { name: 'Minyak Goreng', change: '+0,03%', trend: 'up' },
    ],
    summary:
      'Data IPH disajikan setiap pekan oleh Fungsi Statistik Distribusi sebagai rujukan intervensi pasar Pemda.',
  },
  {
    id: 4,
    tag: '04 / 04 • HARGA PERDESAAN & PRODUSEN',
    title: 'Indeks Harga yang Diterima & Dibayar Petani (SHPed)',
    period: 'Potret Harga Perdesaan Bangka Barat',
    headlineValue: '112,45',
    headlineLabel: 'Indeks Harga Produsen Komoditas Perkebunan (Lada & Sawit)',
    commodities: [
      { name: 'Lada Putih Muntok', change: '+1,85%', trend: 'up' },
      { name: 'TBS Kelapa Sawit', change: '+1,12%', trend: 'up' },
      { name: 'Pupuk & Sarana Produksi', change: '+0,20%', trend: 'up' },
    ],
    summary:
      'Kenaikan harga komoditas unggulan lada putih dan kelapa sawit mendorong daya beli masyarakat perdesaan.',
  },
];
