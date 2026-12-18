import { withBasePath } from '../lib/routes';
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
  purpose: string;
  functions: string[];
  audience: string;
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
    purpose:
      'Mempermudah masyarakat, instansi daerah, dan akademisi mendapatkan informasi serta pendampingan konsultasi data statistik secara terpadu.',
    functions: [
      'Menyediakan kanal layanan informasi statistik resmi daerah secara cepat.',
      'Mendampingi pengguna data dalam memahami konsep, definisi, dan metadata indikator.',
      'Menghubungkan permintaan data dan konsultasi statistik ke petugas layanan terkait.',
    ],
    audience: 'Masyarakat umum, perangkat daerah, peneliti, dan mahasiswa pengguna data',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/istimewa.svg'),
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
    purpose:
      'Menyatukan dokumen dan alur penyusunan SOP kerja antar-tim agar prosedur operasional terdokumentasi rapi, seragam, dan mudah ditelusuri.',
    functions: [
      'Menyediakan template dan panduan penyusunan Standar Operasional Prosedur (SOP) kerja.',
      'Menstandarkan alur kerja lintas subbagian dan tim teknis di lingkungan kantor.',
      'Menyimpan arsip dokumen SOP aktif sebagai rujukan pelaksanaan tugas pegawai.',
    ],
    audience: 'Seluruh pegawai, ketua tim kerja, dan tim reformasi birokrasi internal',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/sopacak.svg'),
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
    purpose:
      'Menggabungkan seluruh pintu masuk layanan PST BPS ke dalam satu portal ringkas agar pengguna tidak perlu berpindah-pindah tautan.',
    functions: [
      'Menghimpun akses permintaan data mikro, tabel statistik, dan konsultasi online.',
      'Mengarahkan pengguna ke katalog publikasi dan layanan rekomendasi kegiatan statistik.',
      'Menjadi gerbang rujukan terpadu bagi petugas PST saat melayani pengguna data.',
    ],
    audience: 'Pengguna data eksternal dan petugas Pelayanan Statistik Terpadu (PST)',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/all-in-1-pst.svg'),
    iconKey: 'globe',
  },
  {
    id: 'smofbar',
    code: '04',
    name: 'SMOFBAR',
    category: 'Layanan & Portal',
    description:
      'Smart Office BPS Kabupaten Bangka Barat sebagai pusat navigasi kerja lintas fungsi dan dokumen internal.',
    purpose:
      'Menjadi ruang kerja digital utama yang menyatukan tautan aplikasi, dokumen operasional, direktori pegawai, dan evaluasi kinerja tim.',
    functions: [
      'Mengorganisasi tautan kerja dan arsip dokumen untuk 13 unit/tim kerja BPS Bangka Barat.',
      'Menyediakan direktori pegawai, mitra lapangan, dan berita statistik terkurasi.',
      'Memfasilitasi pengelolaan konten per tim serta survei evaluasi layanan internal.',
    ],
    audience: 'Seluruh pegawai, ketua tim, dan admin sistem BPS Kabupaten Bangka Barat',
    href: 'https://bangkabaratkab.bps.go.id/',
    internalPageId: '01',
    logoSrc: withBasePath('/images/inovasi/smofbar.svg'),
    iconKey: 'layout',
  },
  {
    id: 'simorat',
    code: '05',
    name: 'SIMORAT',
    category: 'Administrasi & Data',
    description:
      'Sistem monitoring persuratan dan tata kelola administrasi internal Subbagian Umum.',
    purpose:
      'Membantu pemantauan alur surat masuk, surat keluar, dan kelengkapan administrasi umum agar lebih tertib dan terlacak.',
    functions: [
      'Mencatat dan memantau status disposisi serta tindak lanjut persuratan dinas.',
      'Mendukung penomoran dan pengarsipan dokumen administrasi Subbagian Umum.',
      'Mempercepat penelusuran riwayat surat dan berkas administrasi internal.',
    ],
    audience: 'Subbagian Umum, pimpinan, dan penanggung jawab administrasi tim',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/simorat.svg'),
    iconKey: 'file-text',
  },
  {
    id: 'vhts-early-check',
    code: '06',
    name: 'VHTS Early Check',
    category: 'Monitoring & Survei',
    description:
      'Alat bantu pemeriksaan awal kewajaran isian dan ketepatan waktu pelaporan Survei Jasa Akomodasi (VHTS).',
    purpose:
      'Mendeteksi anomali atau kekeliruan isian tingkat penghunian kamar hotel sejak dini sebelum data masuk ke tahap pengolahan pusat.',
    functions: [
      'Melakukan validasi awal kewajaran jumlah tamu, malam kamar, dan tingkat hunian (TPK).',
      'Memantau ketepatan waktu pelaporan responden usaha akomodasi setiap bulan.',
      'Mengurangi kesalahan input dan mempercepat proses verifikasi pengawas survei.',
    ],
    audience: 'Tim Statistik Distribusi, pengawas, dan petugas pencacah VHTS',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/vhts-early-check.svg'),
    iconKey: 'building',
  },
  {
    id: 'shpb-online-mobile',
    code: '07',
    name: 'SHPB Online Mobile',
    category: 'Monitoring & Survei',
    description:
      'Akses pencatatan dan pemantauan Survei Harga Perdagangan Besar (SHPB) berbasis perangkat mobile.',
    purpose:
      'Memudahkan petugas lapangan mencatat hasil pemantauan harga perdagangan besar langsung dari lokasi responden menggunakan ponsel.',
    functions: [
      'Menyediakan formulir pencatatan harga komoditas perdagangan besar ramah seluler.',
      'Memantau progres keterisian responden SHPB secara berkala dan real-time.',
      'Mempercepat pengiriman data harga lapangan ke tim pengolah statistik harga.',
    ],
    audience: 'Petugas pencacah lapangan dan pengawas Survei Harga Perdagangan Besar',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/shpb-online-mobile.svg'),
    iconKey: 'smartphone',
  },
  {
    id: 'simodda',
    code: '08',
    name: 'SIMODDA',
    category: 'Administrasi & Data',
    description:
      'Sistem pendukung penyusunan, kompilasi, dan pemutakhiran data Daerah Dalam Angka (DDA).',
    purpose:
      'Menyederhanakan pengumpulan tabel sektoral dari instansi daerah agar penyusunan publikasi Daerah Dalam Angka lebih akurat dan tepat waktu.',
    functions: [
      'Mengompilasi data statistik sektoral dari berbagai organisasi perangkat daerah (OPD).',
      'Memantau kelengkapan serta pemutakhiran tabel untuk publikasi Kabupaten/Kecamatan Dalam Angka.',
      'Menjaga konsistensi format dan riwayat pembaruan data lintas tahun.',
    ],
    audience: 'Tim diseminasi publikasi DDA/KCDA dan koordinator data sektoral',
    href: 'https://bangkabaratkab.bps.go.id/publication',
    logoSrc: withBasePath('/images/inovasi/simodda.svg'),
    iconKey: 'book-open',
  },
  {
    id: 'sigap-nr',
    code: '09',
    name: 'SIGAP-NR',
    category: 'Monitoring & Survei',
    description:
      'Inovasi pengawasan, pengendalian lapangan, dan percepatan tindak lanjut indikator Neraca Wilayah.',
    purpose:
      'Memastikan pendataan dan verifikasi fenomena ekonomi penyusun Neraca Wilayah (PDRB) berjalan terkendali dan cepat ditindaklanjuti.',
    functions: [
      'Memantau progres pengumpulan data pendukung penghitungan PDRB dan Neraca Wilayah.',
      'Mendokumentasikan kendala lapangan beserta tindak lanjut verifikasi antar-sektor.',
      'Mendukung evaluasi konsistensi dan keterbandingan indikator ekonomi daerah.',
    ],
    audience: 'Tim Nerwilis (Neraca Wilayah dan Analisis Statistik) & pengawas lapangan',
    href: 'https://bangkabaratkab.bps.go.id/',
    logoSrc: withBasePath('/images/inovasi/sigap-nr.svg'),
    iconKey: 'activity',
  },
];
