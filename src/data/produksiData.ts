import { withBasePath } from '../lib/routes';

export type ProduksiCategoryId = 'hayati' | 'mineral' | 'industri';

export interface SurveySubItem {
  id: string;
  code: string;
  title: string;
  subGroup: string;
  period: string;
  href: string;
}

export interface ProduksiPillarPhoto {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

export interface ProduksiCategory {
  id: ProduksiCategoryId;
  number: string;
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  accentBg: string;
  accentText: string;
  photos: ProduksiPillarPhoto[];
  subGroups: string[];
  items: SurveySubItem[];
}

export const PRODUKSI_CATEGORIES: ProduksiCategory[] = [
  {
    id: 'hayati',
    number: '01',
    badge: 'SUBFUNGSI 01 • 20 SURVEI AKTIF',
    title: 'Survei Sumber Daya Hayati',
    shortTitle: 'Sumber Daya Hayati',
    description:
      'Pendataan tanaman pangan (KSA & Ubinan), hortikultura, perkebunan, peternakan, perikanan, kehutanan, dan direktori pertanian.',
    accentBg: 'from-[#0c343d] via-[#134f5c] to-[#1b6574]',
    accentText: '#a3e635',
    photos: [
      {
        src: withBasePath('/images/produksi/pilar-hayati.jpg'),
        alt: 'Dokumentasi sektor pertanian dan sumber daya hayati BPS Kabupaten Bangka Barat',
        title: 'Pengambilan Amatan KSA & Survei Pertanian',
        caption: 'Dokumentasi kegiatan lapangan survei tanaman pangan, perkebunan, dan sumber daya hayati.',
      },
    ],
    subGroups: [
      'Tanaman Pangan & KSA',
      'Perkebunan & Komoditas',
      'Hortikultura',
      'Peternakan, Perikanan & Kehutanan',
      'Konversi & Direktori Pertanian',
    ],
    items: [
      {
        id: 'hayati-1',
        code: 'KSA-PADI',
        title: 'Pengambilan amatan Survei KSA Padi',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Bulanan',
        href: 'https://ksa.bps.go.id',
      },
      {
        id: 'hayati-2',
        code: 'KSA-JAGUNG',
        title: 'Pengambilan amatan Survei KSA Jagung',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Bulanan',
        href: 'https://ksa.bps.go.id',
      },
      {
        id: 'hayati-3',
        code: 'SP-PALAWIJA',
        title: 'SP - Palawija',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-4',
        code: 'SKB-BLN',
        title: 'Survei Perusahaan Perkebunan (SKB) Bulanan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Bulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-5',
        code: 'SKB-THN',
        title: 'Survei Perusahaan Perkebunan (SKB) Tahunan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-6',
        code: 'KOM-STRATEGIS',
        title: 'Survei Komoditas Strategis Triwulanan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-7',
        code: 'UBINAN-PADI',
        title: 'Survei Ubinan Padi',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Subround',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-8',
        code: 'UBINAN-PLW',
        title: 'Survei Ubinan Palawija',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Subround',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-9',
        code: 'VIP-UTP',
        title: 'Survei VIP-Horti UTP',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-10',
        code: 'VIP-UTL',
        title: 'Survei VIP-Horti UTL',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-11',
        code: 'VN-HORTI',
        title: 'Survei VN-Horti',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-12',
        code: 'LPTB',
        title: 'Survei Laporan Pemotongan Ternak Bulanan (LPTB)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Bulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-13',
        code: 'LTB-IKAN',
        title: 'Survei Laporan Perusahaan Budidaya Ikan (LTB)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Triwulanan / Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-14',
        code: 'KEHUTANAN',
        title: 'Survei Perusahaan Kehutanan',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-15',
        code: 'PIT-IKAN',
        title: 'Survei Pendaratan Ikan Tradisional (PIT)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-16',
        code: 'KONV-KERING',
        title: 'Survei Konversi Gabah Kering ke Beras (Kering)',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terjadwal',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-17',
        code: 'KONV-GILING',
        title: 'Survei Konversi Gabah Kering ke Beras (Giling)',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terjadwal',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-18',
        code: 'SKP-PETANI',
        title: 'Survei Kesejahteraan Petani',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-19',
        code: 'DPP-DUTL',
        title: 'Updating DPP DUTL',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-20',
        code: 'SITASI',
        title: 'Survei Pertanian Terintegrasi',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terintegrasi',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
  {
    id: 'mineral',
    number: '02',
    badge: 'SUBFUNGSI 02 • 9 SURVEI AKTIF',
    title: 'Survei Sumber Daya Mineral dan Konstruksi',
    shortTitle: 'Sumber Daya Mineral & Konstruksi',
    description:
      'Pemutakhiran direktori dan pendataan perusahaan pertambangan, energi, kelistrikan, air bersih, konstruksi, serta galian URT.',
    accentBg: 'from-[#0c343d] via-[#154552] to-[#1e5b6a]',
    accentText: '#facc15',
    photos: [
      {
        src: withBasePath('/images/produksi/pilar-mineral-konstruksi.jpg'),
        alt: 'Dokumentasi sektor pertambangan, energi, dan konstruksi BPS Kabupaten Bangka Barat',
        title: 'Pendataan Konstruksi, Energi & Pertambangan',
        caption: 'Dokumentasi pemutakhiran direktori perusahaan konstruksi, pertambangan, dan galian.',
      },
    ],
    subGroups: ['Pertambangan & Energi', 'Konstruksi', 'Air Bersih & Kelistrikan'],
    items: [
      {
        id: 'mineral-1',
        code: 'DIR-PEK',
        title: 'Updating Direktori Perusahaan Pertambangan dan Energi',
        subGroup: 'Pertambangan & Energi',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-2',
        code: 'LISTRIK',
        title: 'Survei Perusahaan Listrik',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-3',
        code: 'CAPTIVE-PWR',
        title: 'Survei Captive Power',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-4',
        code: 'KONSTRUKSI-TW',
        title: 'Survei Perusahaan Konstruksi Triwulanan',
        subGroup: 'Konstruksi',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-5',
        code: 'KONSTRUKSI-TH',
        title: 'Survei Perusahaan Konstruksi Tahunan',
        subGroup: 'Konstruksi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-6',
        code: 'AIR-TW',
        title: 'Survei Perusahaan Air Bersih Triwulanan',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-7',
        code: 'AIR-TH',
        title: 'Survei Perusahaan Air Bersih Tahunan',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-8',
        code: 'TAMBANG-NONMIGAS',
        title: 'Survei Perusahaan Pertambangan Non Migas',
        subGroup: 'Pertambangan & Energi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-9',
        code: 'GALIAN-URT',
        title: 'Survei Bahan Galian Usaha Rumah Tangga (URT)',
        subGroup: 'Pertambangan & Energi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
  {
    id: 'industri',
    number: '03',
    badge: 'SUBFUNGSI 03 • 6 SURVEI AKTIF',
    title: 'Survei Industri',
    shortTitle: 'Industri',
    description:
      'Pendataan kinerja industri manufaktur besar sedang (IBS/STPIM), industri mikro dan kecil (IMK), serta direktori perusahaan awal (DPA).',
    accentBg: 'from-[#09252c] via-[#0c343d] to-[#134f5c]',
    accentText: '#38bdf8',
    photos: [
      {
        src: withBasePath('/images/produksi/pilar-industri.jpg'),
        alt: 'Dokumentasi sektor industri pengolahan dan UMKM BPS Kabupaten Bangka Barat',
        title: 'Pencacahan Industri Manufaktur & UMKM',
        caption: 'Dokumentasi pendataan kinerja industri besar sedang (IBS) serta industri mikro dan kecil (IMK).',
      },
    ],
    subGroups: ['Industri Besar Sedang (IBS & STPIM)', 'Industri Mikro Kecil (IMK)', 'Direktori Industri'],
    items: [
      {
        id: 'industri-1',
        code: 'STPIM',
        title: 'Survei Tahunan Perusahaan Industri Manufaktur (STPIM)',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-2',
        code: 'IBS-TW',
        title: 'Survei Industri Besar Sedang (IBS) Triwulanan',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-3',
        code: 'IBS-TH',
        title: 'Survei Industri Besar Sedang (IBS) Tahunan',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-4',
        code: 'IMK-TW',
        title: 'Survei Industri Mikro Kecil (IMK) Triwulanan',
        subGroup: 'Industri Mikro Kecil (IMK)',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-5',
        code: 'IMK-TH',
        title: 'Survei Industri Mikro Kecil (IMK) Tahunan',
        subGroup: 'Industri Mikro Kecil (IMK)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-6',
        code: 'UPD-DPA',
        title: 'Updating Daftar Perusahaan Awal (DPA)',
        subGroup: 'Direktori Industri',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
];
