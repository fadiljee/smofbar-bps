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
  flagshipStyle?: 'dark' | 'mint';
  highlights?: string[];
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
    logoSrc: '/images/inovasi/istimewa.svg',
    iconKey: 'smile',
    isFlagship: true,
    flagshipStyle: 'dark',
    highlights: ['Informasi Statistik', 'Pendampingan Pengguna Data', 'Layanan Terpadu'],
  },
  {
    id: 'sopacak',
    code: '02',
    name: 'SOPACAK',
    category: 'Layanan & Portal',
    description:
      'Portal penyusunan, standarisasi, dan pengelolaan Standar Operasional Prosedur (SOP) kerja di lingkungan BPS Kabupaten Bangka Barat.',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: '/images/inovasi/sopacak.svg',
    iconKey: 'file-text',
    isFlagship: true,
    flagshipStyle: 'mint',
    highlights: ['Penyusunan SOP Kerja', 'Standarisasi Alur Kerja', 'Dokumentasi Prosedur'],
  },
  {
    id: 'all-in-1-pst',
    code: '03',
    name: 'All in 1 PST',
    category: 'Layanan & Portal',
    description:
      'Portal satu pintu Pelayanan Statistik Terpadu (PST) untuk konsultasi, permintaan data, dan rujukan layanan.',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: '/images/inovasi/all-in-1-pst.svg',
    iconKey: 'globe',
  },
  {
    id: 'smofbar',
    code: '04',
    name: 'SMOFBAR',
    category: 'Layanan & Portal',
    description:
      'Smart Office BPS Kabupaten Bangka Barat sebagai pusat navigasi kerja lintas fungsi dan dokumen internal.',
    href: 'https://bangkabaratkab.bps.go.id/',
    internalPageId: '01',
    logoSrc: '/images/inovasi/smofbar.svg',
    iconKey: 'layout',
  },
  {
    id: 'simorat',
    code: '05',
    name: 'SIMORAT',
    category: 'Administrasi & Data',
    description:
      'Sistem monitoring persuratan dan tata kelola administrasi internal Subbagian Umum.',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: '/images/inovasi/simorat.svg',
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
    logoSrc: '/images/inovasi/vhts-early-check.svg',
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
    logoSrc: '/images/inovasi/shpb-online-mobile.svg',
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
    logoSrc: '/images/inovasi/simodda.svg',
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
    logoSrc: '/images/inovasi/sigap-nr.svg',
    iconKey: 'activity',
  },
];
