export interface ZiDocumentLink {
  code: string;
  title: string;
  description: string;
  href: string;
  highlight?: boolean;
}

export interface ZiPilarItem {
  number: number;
  code: string;
  title: string;
  pemenuhanUrl: string;
  reformUrl: string;
}

export interface ZiPlatformResource {
  label: string;
  href: string;
  primary?: boolean;
  type: 'portal' | 'doc' | 'slides' | 'folder' | 'video' | 'sheet';
}

export const ZI_MONITORING_PORTAL_URL = 'https://pssbabar.my.canva.site/monitoringzi';
export const ZI_MONITORING_PERIODE = '17 Nov – 17 Des 2026';

export const ZI_CORE_DOCUMENTS: ZiDocumentLink[] = [
  {
    code: 'LKE 2027',
    title: 'LKE 2027 - Bangka Barat',
    description: 'Lembar Kerja Evaluasi & monitoring internal pelaksanaan kegiatan ZI 2027.',
    href: 'https://docs.google.com/spreadsheets/d/1PYsyKbvRmiFtxaJaNHmXRC0a-VGsbM57FJCK-CCTVnQ/edit?usp=sharing',
    highlight: true,
  },
  {
    code: 'BUKTI DUKUNG 2027',
    title: 'Drive Bukti Dukung 2027',
    description: 'Folder induk penyimpanan seluruh bukti dukung Pembangunan ZI TA 2027.',
    href: 'https://drive.google.com/drive/u/0/folders/1uaH8zfL3yycQA-owkPgbm40se0r5W7L-',
  },
  {
    code: 'PEDOMAN ZIAPP',
    title: 'Pedoman Pemetaan, Size & Jenis Bukti Dukung ZI',
    description: 'Matriks acuan pemetaan, batas ukuran file, dan jenis bukti dukung pada ZIAPP.',
    href: 'https://docs.google.com/spreadsheets/d/1jB6wH-oEeP3n5Wza_f8wRlvEiDQjZtMFbm2QPsiLfsI/edit?gid=949887826#gid=949887826',
  },
  {
    code: 'PERSIAPAN 2027',
    title: 'Materi Rapat Persiapan ZI 2027',
    description: 'Folder bahan paparan, notulensi, dan dokumen rapat persiapan ZI 2027.',
    href: 'https://drive.google.com/drive/folders/1PdEw7sdPZXWGQusskx48ussc3kSYioAO?usp=sharing',
  },
];

export const ZI_PILARS_2027: ZiPilarItem[] = [
  {
    number: 1,
    code: 'PILAR 1',
    title: 'Manajemen Perubahan',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1UeLHu5S2DXaREq4WaFXdqR73IQ49kbld?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/12RMSW5QrFCJYYjXIzRS2JV9AavYEcCwI',
  },
  {
    number: 2,
    code: 'PILAR 2',
    title: 'Penataan Tata Laksana',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1ZuFBWZCAcTN64C0yNRBMRXboQ7A8eWOQ?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/14emwWg0woNAXjxAktDN2Ma9VuNFchy9m',
  },
  {
    number: 3,
    code: 'PILAR 3',
    title: 'Penataan Sistem Manajemen SDM',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/19S2-2d6FEG0YD6XhSUTjOOZDh7bK_Pgd?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1mAdyz2G4rwTEUHgmQcRcAnYXXKGNKHLI',
  },
  {
    number: 4,
    code: 'PILAR 4',
    title: 'Penguatan Akuntabilitas',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1NlI_-7J0x7epS3ju_lQlE7cONgHcftHh?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1EIsHrMRpEVix6xLtCkptOOQCVERNeqO9',
  },
  {
    number: 5,
    code: 'PILAR 5',
    title: 'Penguatan Pengawasan',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1hTUnSnCwhGB5G2Y_Qwef0DydqPMNpCZC?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1jRGA1e4Ud_YhvzvwCBcted2Tbyc6JwUV',
  },
  {
    number: 6,
    code: 'PILAR 6',
    title: 'Peningkatan Kualitas Pelayanan Publik',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1KwkK_xaBfgcv-gnTsZuZLkpDIAd2eQIT?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1JOR0HMrm3pBduo6JNwpw7IioIjObfHuR',
  },
];

export const ZI_PILARS_2026: ZiPilarItem[] = [
  {
    number: 1,
    code: 'PILAR 1',
    title: 'Manajemen Perubahan',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1cj1vP5krJNj2LCliqtPfYvEpKVWs64QD?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1gfpTQ8SOR22kZAAffIiaEGdB-_geaptj?usp=drive_link',
  },
  {
    number: 2,
    code: 'PILAR 2',
    title: 'Penataan Tata Laksana',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/19NvaHBolSgw5382djiQ8B4RnlLgHA9Pi?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/14iHwYXktdrfrKyfDIcwcIH1M5HPIDnbS?usp=drive_link',
  },
  {
    number: 3,
    code: 'PILAR 3',
    title: 'Penataan Sistem Manajemen SDM',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/16C7_NS-OsT-TaIOXlzh6VkEmU0sC5UL9?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/13d-HXslZRjPtauEfuStLVwTlZqLIUtV_?usp=drive_link',
  },
  {
    number: 4,
    code: 'PILAR 4',
    title: 'Penguatan Akuntabilitas',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1ImSKviNT1WTODqMp2tcK3biWw0MGi9W-?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1fvGnYFYo5wVe5SkbcDSeORAuS_rAX2IF?usp=drive_link',
  },
  {
    number: 5,
    code: 'PILAR 5',
    title: 'Penguatan Pengawasan',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1jZGwvNY1J7P90F-aogOBkiHLlCNo55iV?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1B2CxdVea87JUKL2rqOrkHP0Tr6y6XYht?usp=drive_link',
  },
  {
    number: 6,
    code: 'PILAR 6',
    title: 'Peningkatan Kualitas Pelayanan Publik',
    pemenuhanUrl: 'https://drive.google.com/drive/folders/1GrFvkXHUGM6beNR48rI0D5iwMWQwRm_6?usp=drive_link',
    reformUrl: 'https://drive.google.com/drive/folders/1oGRRfc5Lb5DPvYt6kxsNjyBifkLeyPEL?usp=drive_link',
  },
];

export const ZI_ARCHIVE_2026_LINKS: ZiDocumentLink[] = [
  {
    code: 'SITE PROVINSI',
    title: 'Link Site Provinsi 2026',
    description: 'Portal koordinasi Pembangunan ZI BPS Provinsi Kepulauan Bangka Belitung 2026.',
    href: 'https://bpsbabel.my.canva.site/zibabel2026',
  },
  {
    code: 'DRIVE PROVINSI',
    title: 'Drive Bukti Dukung Provinsi 2026',
    description: 'Folder referensi bukti dukung tingkat Provinsi Kepulauan Bangka Belitung 2026.',
    href: 'https://drive.google.com/drive/folders/1h6O_QR7QPQiJVUIwgufq5oKYJF6oWvEh',
  },
  {
    code: 'LKE 2026',
    title: 'LKE ZI 2026',
    description: 'Arsip Lembar Kerja Evaluasi Pembangunan Zona Integritas TA 2026.',
    href: 'https://docs.google.com/spreadsheets/d/1wnBLmuCoGVJvDbfHOkf-Ii8Af2BE5WItokbFY-Olm8s/edit?usp=sharing',
  },
];

export const PRESIZI_RESOURCES: ZiPlatformResource[] = [
  {
    label: 'Akses PresiZi (s.bps.go.id/presizi)',
    href: 'https://s.bps.go.id/presizi',
    primary: true,
    type: 'portal',
  },
  {
    label: 'Persiapan Penilaian ZI 2027',
    href: 'https://drive.google.com/file/d/1FLnpEeN2Kq6iAhlqZv2LvGzSbfmMAhL1/view?usp=drive_link',
    type: 'doc',
  },
  {
    label: 'Sosialisasi PresiZi',
    href: 'https://docs.google.com/presentation/d/1LaK9N5OSqIxDSB9zScB2u6UFvJA9qkrC/edit?usp=drive_link&ouid=103516283142139294427&rtpof=true&sd=true',
    type: 'slides',
  },
  {
    label: 'Panduan Penggunaan PresiZi',
    href: 'https://drive.google.com/file/d/1vJBylIft4u1KjpZb_KmKTPTs_j1jb1Pn/view?usp=drive_link',
    type: 'doc',
  },
  {
    label: 'Pedoman Evaluasi Pembangunan ZI 2026',
    href: 'https://drive.google.com/file/d/1M2JsrYOxAf4wecx86n3G25HTiaxRyS4q/view?usp=drive_link',
    type: 'doc',
  },
];

export const ZIAPP_RESOURCES: ZiPlatformResource[] = [
  {
    label: 'Akses ZIAPP (penilaianzi.web.bps.go.id)',
    href: 'https://penilaianzi.web.bps.go.id',
    primary: true,
    type: 'portal',
  },
  {
    label: 'Panduan ZIAPP',
    href: 'https://drive.google.com/file/d/1nBtPYQi0YTa-TbMgTeUQPRxmshLj-LLa/view?usp=sharing',
    type: 'doc',
  },
  {
    label: 'Materi Launching ZIAPP',
    href: 'https://drive.google.com/drive/folders/1oSna--2HN0_VMy7dxZn72wEKfG0dFbrv',
    type: 'folder',
  },
  {
    label: 'Rekaman Sosialisasi ZIAPP (YouTube)',
    href: 'https://www.youtube.com/watch?v=1AC9r5UnnLw',
    type: 'video',
  },
  {
    label: 'Tanya Jawab ZIAPP (Spreadsheet)',
    href: 'https://docs.google.com/spreadsheets/d/1ANfnZ6oF6UkNFnqTBlSJa8M7LSrKb8vpBSM9ku_BKrE/edit?usp=sharing',
    type: 'sheet',
  },
];
