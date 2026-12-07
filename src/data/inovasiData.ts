import { PageId } from '../types';

export type InovasiCategory = 'Layanan & Portal' | 'Monitoring & Survei' | 'Administrasi & Data';

export type InovasiIconKey =
  | 'smile'
  | 'globe'
  | 'layout'
  | 'compass'
  | 'file-text'
  | 'building'
  | 'smartphone'
  | 'book-open'
  | 'activity';

export interface InovasiItem {
  id: string;
  code: string;
  name: string;
  category: InovasiCategory;
  description: string;
  href: string;
  internalPageId?: PageId;
  logoSrc?: string;
  iconKey: InovasiIconKey;
  isFlagship?: boolean;
}

export const INOVASI_CATEGORIES: ('Semua' | InovasiCategory)[] = [
  'Semua',
  'Layanan & Portal',
  'Monitoring & Survei',
  'Administrasi & Data',
];

export const INOVASI_ITEMS: InovasiItem[] = [
  {
    id: 'istimewa',
    code: '01',
    name: 'ISTIMEWA',
    category: 'Layanan & Portal',
    description:
      'Inovasi layanan informasi dan pendampingan statistik terpadu bagi pengguna data di Kabupaten Bangka Barat.',
    href: 'https://bangkabaratkab.bps.go.id/',
    iconKey: 'smile',
    isFlagship: true,
  },
  {
    id: 'all-in-1-pst',
    code: '02',
    name: 'All in 1 PST',
    category: 'Layanan & Portal',
    description:
      'Portal satu pintu Pelayanan Statistik Terpadu (PST) untuk konsultasi, permintaan data, dan rujukan layanan.',
    href: 'https://sites.google.com/',
    iconKey: 'globe',
  },
  {
    id: 'smofbar',
    code: '03',
    name: 'SMOFBAR',
    category: 'Layanan & Portal',
    description:
      'Smart Office BPS Kabupaten Bangka Barat sebagai pusat navigasi kerja lintas fungsi dan dokumen internal.',
    href: 'https://bangkabaratkab.bps.go.id/',
    internalPageId: '01',
    iconKey: 'layout',
  },
  {
    id: 'sopacak',
    code: '04',
    name: 'SOPACAK',
    category: 'Layanan & Portal',
    description:
      'Kanal inovasi pelayanan dan akses cepat informasi statistik resmi daerah BPS Kabupaten Bangka Barat.',
    href: 'https://bangkabaratkab.bps.go.id/',
    iconKey: 'compass',
  },
  {
    id: 'simorat',
    code: '05',
    name: 'SIMORAT',
    category: 'Administrasi & Data',
    description:
      'Sistem monitoring persuratan dan tata kelola administrasi internal Subbagian Umum.',
    href: 'https://sites.google.com/',
    iconKey: 'file-text',
  },
  {
    id: 'vhts-early-check',
    code: '06',
    name: 'VHTS Early Check',
    category: 'Monitoring & Survei',
    description:
      'Alat bantu pemeriksaan awal kewajaran isian dan ketepatan waktu pelaporan Survei Jasa Akomodasi (VHTS).',
    href: 'https://bangkabaratkab.bps.go.id/',
    iconKey: 'building',
  },
  {
    id: 'shpb-online-mobile',
    code: '07',
    name: 'SHPB Online Mobile',
    category: 'Monitoring & Survei',
    description:
      'Akses pencatatan dan pemantauan Survei Harga Perdagangan Besar (SHPB) berbasis perangkat mobile.',
    href: 'https://bangkabaratkab.bps.go.id/',
    iconKey: 'smartphone',
  },
  {
    id: 'simodda',
    code: '08',
    name: 'SIMODDA',
    category: 'Administrasi & Data',
    description:
      'Sistem pendukung penyusunan, kompilasi, dan pemutakhiran data Daerah Dalam Angka (DDA).',
    href: 'https://bangkabaratkab.bps.go.id/publication',
    iconKey: 'book-open',
  },
  {
    id: 'sigap-nr',
    code: '09',
    name: 'SIGAP-NR',
    category: 'Monitoring & Survei',
    description:
      'Inovasi pengawasan, pengendalian lapangan, dan percepatan tindak lanjut indikator Neraca Wilayah.',
    href: 'https://bangkabaratkab.bps.go.id/',
    iconKey: 'activity',
  },
];
