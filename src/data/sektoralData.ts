export interface SektoralLinkItem {
  label: string;
  description?: string;
  href: string;
  category?: 'form' | 'drive' | 'pdf' | 'web';
}

export interface SektoralSeriesResource {
  label: string;
  href?: string;
  kind: 'zoom' | 'youtube' | 'vbg' | 'absen' | 'materi' | 'sertifikat';
}

export interface SektoralSeries {
  id: string;
  year: '2026' | '2025';
  code: string;
  date: string;
  title: string;
  resources: SektoralSeriesResource[];
}

export const SEKTORAL_PORTAL_URL = 'https://pssbabar.my.canva.site/';

export const SEKTORAL_OVERVIEW = {
  legalBasis:
    'Undang-Undang Nomor 16 Tahun 1997 tentang Statistik mengamanatkan BPS untuk melakukan pembinaan terhadap penyelenggara kegiatan statistik dan masyarakat agar meningkatkan kontribusi, apresiasi terhadap statistik, mengembangkan Sistem Statistik Nasional, serta mendukung pembangunan nasional.',
  welcomeText:
    'Portal Pembinaan Statistik Sektoral BPS Kabupaten Bangka Barat sebagai media informasi dan dokumentasi ragam kegiatan pembinaan statistik sektoral bagi perangkat daerah, instansi, dan masyarakat.',
};

export const SEKTORAL_FILES_2026: SektoralLinkItem[] = [
  {
    label: 'Biodata Peserta Pembinaan Statistik Sektoral 2026',
    description: 'Formulir pendataan identitas peserta pembinaan statistik sektoral TA 2026.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSdSskmMt2EX0SRxXGFlC-yXwuLKvE3mVS7ZQGKIA4USD_uJng/viewform?usp=dialog',
    category: 'form',
  },
  {
    label: 'Identifikasi Kegiatan Statistik',
    description: 'Formulir inventarisasi dan identifikasi kegiatan statistik sektoral OPD.',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLScPpihz_6q6hqsBkRstCYm3IdLwfYR3mmIzAsZXCdPeewoO0A/viewform?usp=sharing&ouid=112377012859533092308',
    category: 'form',
  },
  {
    label: 'Upload Surat Tugas',
    description: 'Folder unggah surat tugas peserta pembinaan statistik sektoral.',
    href: 'https://drive.google.com/drive/folders/14GQMNt5480qQh3x5o7xcLiuOAyVH7zZx?usp=share_link',
    category: 'drive',
  },
  {
    label: 'Proses Bisnis Statistik',
    description: 'Folder berkas dan referensi tahapan proses bisnis statistik (GSBPM).',
    href: 'https://drive.google.com/drive/folders/1qmFEAkJKfK4FgpjczqPq_Bmx6lmnQ7gu?usp=sharing',
    category: 'drive',
  },
];

export const SEKTORAL_MODULS: { code: string; title: string; href: string }[] = [
  {
    code: 'MODUL 01',
    title: 'Satu Data',
    href: 'https://drive.google.com/file/d/1BHlmbpidbPI1GRpAP34S3ZVe4MFvdw78/view?usp=sharing',
  },
  {
    code: 'MODUL 02',
    title: 'Kualitas Data',
    href: 'https://drive.google.com/file/d/1v1IcLfxloUwB5EuwNfl0HoANEaPWeLz1/view?usp=sharing',
  },
  {
    code: 'MODUL 03',
    title: 'Proses Bisnis Kegiatan',
    href: 'https://drive.google.com/file/d/1PBI1KCliyd_XbLVnElTCeWZ54sDzzuz4/view?usp=drive_link',
  },
  {
    code: 'MODUL 04',
    title: 'Kelembagaan',
    href: 'https://drive.google.com/file/d/1bAfBrxjS1gegazDpduTVfQJBzbs652Pq/view?usp=sharing',
  },
  {
    code: 'MODUL 05',
    title: 'Sistem Statistik Nasional',
    href: 'https://drive.google.com/file/d/140ALvveaj9c1P6aqmgfs0rd01XadWXf_/view?usp=drive_link',
  },
];

export const SEKTORAL_SERIES_2026: SektoralSeries[] = [
  {
    id: '2026-s1',
    year: '2026',
    code: 'SERIES 1',
    date: '31 Maret 2026',
    title: 'Identifikasi & Rekomendasi Kegiatan Statistik',
    resources: [
      {
        label: 'Link Zoom',
        href: 'https://us06web.zoom.us/j/84344215589?pwd=OT1xevtEabLTZvmVkA8QacqwqbYEEN.1',
        kind: 'zoom',
      },
      {
        label: 'Virtual Background',
        href: 'https://drive.google.com/drive/folders/19Nbf2UKvdPCaXDnfjbIVkp7RNTKu4vyf?usp=drive_link',
        kind: 'vbg',
      },
      {
        label: 'Daftar Hadir',
        href: 'https://daftarhadir.web.bps.go.id/#/go/ZB5Ua',
        kind: 'absen',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/u/1/folders/1jS5rEdekidwZB-qsvh9H2CKD49a07t43',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://drive.google.com/drive/folders/1eSYhCSRvGMhVqiwOSTDwrZ_6_PQWYRr6',
        kind: 'sertifikat',
      },
    ],
  },
  {
    id: '2026-s2',
    year: '2026',
    code: 'SERIES 2',
    date: '8 April 2026',
    title: 'Proses Bisnis Statistik dan Sistem Statistik Nasional',
    resources: [
      {
        label: 'Link Zoom',
        href: 'https://us06web.zoom.us/j/88154282328?pwd=0jfW5n6sQ7H0FE8l1hUzjqscQNXP4D.1',
        kind: 'zoom',
      },
      {
        label: 'Virtual Background',
        href: 'https://drive.google.com/drive/folders/1W1hsDAn-JK2xY8pnG___kn3ANPBIoK1d?usp=drive_link',
        kind: 'vbg',
      },
      {
        label: 'Daftar Hadir',
        href: 'https://daftarhadir.web.bps.go.id/#/go/_qbNs',
        kind: 'absen',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1GGMnzA-mSRqcNaqmzw2SQPLLng7kKP65?usp=drive_link',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://drive.google.com/drive/folders/1oFVlqUAU7dAB0UlDoTjv8ryvnGQ-C-ix?usp=drive_link',
        kind: 'sertifikat',
      },
    ],
  },
  {
    id: '2026-s3',
    year: '2026',
    code: 'SERIES 3',
    date: '15 April 2026',
    title: 'Kualitas Data dan Kelembagaan',
    resources: [
      {
        label: 'Link YouTube',
        href: 'http://s.bps.go.id/1903_youtubesektoral26',
        kind: 'youtube',
      },
      {
        label: 'Link Zoom',
        href: 'https://us06web.zoom.us/j/86718982576?pwd=gCtRgEcusb1gaqTVZonl6YmQSdyirZ.1',
        kind: 'zoom',
      },
      {
        label: 'Virtual Background',
        href: 'https://drive.google.com/drive/folders/1sBFb6aja0_cs4CPEOlSHuIZcsvpBIo-U?usp=drive_link',
        kind: 'vbg',
      },
      {
        label: 'Daftar Hadir',
        href: 'http://s.bps.go.id/1903_daftarhadirsektoral26',
        kind: 'absen',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1zMQxKdAH-PltUZsFpU-8Zt_4qIEOOXEj?usp=drive_link',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://docs.google.com/spreadsheets/d/1tFREHfwmqLmEwyG7ADha1t9X2uxMDHJBIjawzsxKi5g/edit?usp=sharing',
        kind: 'sertifikat',
      },
    ],
  },
  {
    id: '2026-s4',
    year: '2026',
    code: 'SERIES 4',
    date: '22 April 2026',
    title: 'Standar Data dan Metadata',
    resources: [
      {
        label: 'Link Zoom',
        href: 'http://s.bps.go.id/1903_zoomsektoral26',
        kind: 'zoom',
      },
      {
        label: 'Virtual Background',
        href: 'https://drive.google.com/drive/folders/1Dp64SiuXkgcfTjZz6ywQS753vxBYMeIX?usp=drive_link',
        kind: 'vbg',
      },
      {
        label: 'Daftar Hadir',
        href: 'http://s.bps.go.id/1903_daftarhadirsektoral26',
        kind: 'absen',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1aREuba_QA68rCZRo42SYk_VltujQTboc?usp=drive_link',
        kind: 'materi',
      },
    ],
  },
];

export const SEKTORAL_SERIES_2025: SektoralSeries[] = [
  {
    id: '2025-s1',
    year: '2025',
    code: 'BIMTEK SERIES 1',
    date: '21 Mei 2025',
    title: 'Optimalisasi Proses Bisnis Statistik Menuju Satu Data Indonesia',
    resources: [
      {
        label: 'Link YouTube',
        href: 'https://www.youtube.com/live/eg_JMzCjtbk?si=3RbZ-LlKIEqed8cr',
        kind: 'youtube',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1as9ETnoFggYQ_-9WsUE0HvAjVDrzjA7s?usp=sharing',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://drive.google.com/drive/folders/1arcw_wUv6o-XY86-6-AzWKyLQOr3RBSl?usp=sharing',
        kind: 'sertifikat',
      },
    ],
  },
  {
    id: '2025-s2',
    year: '2025',
    code: 'BIMTEK SERIES 2',
    date: '27 Mei 2025',
    title: 'Penguatan Kelembagaan untuk Menghasilkan Statistik yang Berkualitas',
    resources: [
      {
        label: 'Link YouTube',
        href: 'https://youtube.com/live/miShv_EdJZc?feature=share',
        kind: 'youtube',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1xdQwoWrgesWmCaijmC7hUem3OxMOx1wx?usp=sharing',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://drive.google.com/drive/folders/1y_BE5anoJanwRpJG9JgEA2QOxaqpP6vc?usp=sharing',
        kind: 'sertifikat',
      },
    ],
  },
  {
    id: '2025-s3',
    year: '2025',
    code: 'BIMTEK SERIES 3',
    date: '11 Juni 2025',
    title: 'Penyusunan Metadata Statistik untuk Mendukung Sistem Statistik Nasional',
    resources: [
      {
        label: 'Link YouTube',
        href: 'https://youtube.com/live/OGphlp5Az9k?feature=share',
        kind: 'youtube',
      },
      {
        label: 'Materi',
        href: 'https://drive.google.com/drive/folders/1zXUhow1ba7dm4e-oQW8943Jjv9cJIXqk?usp=drive_link',
        kind: 'materi',
      },
      {
        label: 'Sertifikat',
        href: 'https://drive.google.com/drive/folders/1zSTdMtZFW3rekslEJpAWrjluypXoNjZs?usp=drive_link',
        kind: 'sertifikat',
      },
    ],
  },
];

export const ROMANTIK_LINKS = {
  portalUrl: 'https://romantik.web.bps.go.id',
  materiUrl: 'https://drive.google.com/file/d/1xlPEip-ID3TqK6T1hQHCq8mYse7YDU9L/view?usp=sharing',
};
