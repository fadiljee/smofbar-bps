export type NewsCategory =
  | 'Perdagangan'
  | 'Pertambangan'
  | 'Perkebunan'
  | 'Perikanan'
  | 'Pelabuhan'
  | 'Pemerintahan';

export interface NerwilisNewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceDomain: string;
  sourceUrl: string;
  articleUrl: string;
  publishedAt: string;
  category: NewsCategory;
  location: string;
}

export interface NewsPortalSource {
  name: string;
  domain: string;
  href: string;
  method: string;
}

export const GOOGLE_NEWS_RSS_QUERY =
  '("Bangka Barat" OR Mentok OR Muntok) (ekonomi OR timah OR pelabuhan OR sawit OR lada OR pasar OR nelayan OR pemkab)';

export const GOOGLE_NEWS_WEB_URL = `https://news.google.com/search?q=${encodeURIComponent(
  '("Bangka Barat" OR Mentok OR Muntok)'
)}&hl=id&gl=ID&ceid=ID:id`;

export const VERIFIED_NERWILIS_NEWS: NerwilisNewsItem[] = [
  {
    id: 'news-1',
    title: 'Pemkab Bangka Barat Berencana Revitalisasi Pasar Mentok dan Pasar Parittiga',
    summary:
      'Rencana penataan infrastruktur perdagangan rakyat di Kecamatan Mentok dan Parittiga untuk mendorong aktivitas perdagangan dan distribusi lokal.',
    source: 'Tribunnews Babel',
    sourceDomain: 'babel.tribunnews.com',
    sourceUrl: 'https://babel.tribunnews.com',
    articleUrl:
      'https://news.google.com/rss/articles/CBMitwFBVV95cUxPb3FhWFZxY1M3S2k0ZmVxNU5aR3B2dnZValVVak5FelVoTmhuZW5YOENUa0ZaMkcxaWl3Q0FwM3F4bl9LUkhxOFNYZWtDNUJwYTdCZjFNRDhnbjZzaWxZMDRDbWhhRnVXWTV0Y3NPN21HQlo4UDN2aWhDRFNhRmMxejl3c0xXcDJKc0tVdm9ZdXU4ekJONVV4MnBOcHhVMmxCWXNkUTFyTUpGOGJvU2RHWWx5SnNjWkk?oc=5',
    publishedAt: '1 Des 2026',
    category: 'Perdagangan',
    location: 'Mentok & Parittiga',
  },
  {
    id: 'news-2',
    title: 'Bareskrim Sita 17,5 Ton Timah Ilegal di Gudang Bangka Barat',
    summary:
      'Penindakan tata niaga komoditas timah di wilayah Kabupaten Bangka Barat sebagai bagian dari pengawasan sektor pertambangan dan pengolahan.',
    source: 'Mcwnews.com',
    sourceDomain: 'mcwnews.com',
    sourceUrl: 'https://mcwnews.com',
    articleUrl:
      'https://news.google.com/rss/articles/CBMiiwFBVV95cUxNMXZJSTZ5OVhFLWFrLWluYVJpM0JHWnltVmZXRGR4dnc3UjZ1Z011Mnd1M2pMSzJxeG5sbWp0WXRWdGNrSHY4aVVOUWJGUFAtNDVjT2daMUd1Z21YV2p4dTFzcjFlSVZQRm1MNTVkYlpXeGtneElLR3poRGlGakE5S2dBemFRVW8tN3Nr?oc=5',
    publishedAt: '2 Des 2026',
    category: 'Pertambangan',
    location: 'Bangka Barat',
  },
  {
    id: 'news-3',
    title: 'Holding UMKM Perkebunan Perkuat Rantai Nilai Lada Putih Muntok',
    summary:
      'Penguatan ekosistem hilirisasi dan rantai pasok komoditas unggulan perkebunan Lada Putih Muntok bagi petani dan pelaku UMKM daerah.',
    source: 'Kementerian UMKM',
    sourceDomain: 'umkm.go.id',
    sourceUrl: 'https://umkm.go.id',
    articleUrl:
      'https://news.google.com/rss/articles/CBMiXEFVX3lxTE9XUnQwUGZRWXpYdFAtUlpISGxTS0JVSUxtM2J4TnVmV1d4VFRpdmFXZkFSTHRoOTFFaTVzQk1LeTNFWWY5TVVPd3FydTlZTFhOdjlwb0hGMkJyR19U?oc=5',
    publishedAt: '14 Agu 2026',
    category: 'Perkebunan',
    location: 'Mentok',
  },
  {
    id: 'news-4',
    title: 'Bangka Barat Serahkan Pengelolaan Pelabuhan Tanjungular ke Pelindo',
    summary:
      'Penyerahan pengelolaan fasilitas kepelabuhanan Tanjungular guna mendukung kelancaran arus logistik laut dan perdagangan antarwilayah.',
    source: 'ANTARA News',
    sourceDomain: 'www.antaranews.com',
    sourceUrl: 'https://www.antaranews.com',
    articleUrl:
      'https://www.antaranews.com/berita/5835011/bangka-barat-serahkan-pengelolaan-pelabuhan-tanjungular-ke-pelindo',
    publishedAt: 'Referensi 2026',
    category: 'Pelabuhan',
    location: 'Mentok',
  },
  {
    id: 'news-5',
    title: 'Warga Apresiasi Polres Bangka Barat Bantu Pembangunan Jembatan Nelayan',
    summary:
      'Dukungan akses infrastruktur tambatan dan jembatan nelayan untuk memperlancar aktivitas perikanan tangkap masyarakat pesisir Mentok.',
    source: 'BabelReview',
    sourceDomain: 'babelreview.co.id',
    sourceUrl: 'https://babelreview.co.id',
    articleUrl:
      'https://news.google.com/rss/articles/CBMivgFBVV95cUxNZmNTMndEYzJ0ekxVbmRxMFVJUlZrVGdTNFpnZGtEbWZjU3p5RnVZcnBOcS0zSE5SaV84MmM2bUFGV1k5MDJ5eVdVZHNBLXB5MTQwYnNzSkRFazN2djhHLWt0SmJSSXdyaXhUZENLTjFTZHlMb05zV0xPSU13VmJySnVXamdzZEgtcG1USkxSUjdXcUhKbnQxVWN2U2gtbWtwd2FxWlBjemk0VUtySDM4Vzh2MGlRNHlYbTRJcVpR?oc=5',
    publishedAt: '2 Des 2026',
    category: 'Perikanan',
    location: 'Mentok',
  },
  {
    id: 'news-6',
    title: 'Bangka Barat Kekurangan 335 Guru, Pemkab Berencana Buka Seleksi PPPK Penuh Waktu',
    summary:
      'Dinamika kebutuhan tenaga pendidik dan rencana pengadaan pegawai pemerintah di lingkungan Pemkab Bangka Barat.',
    source: 'Tribunnews Babel',
    sourceDomain: 'babel.tribunnews.com',
    sourceUrl: 'https://babel.tribunnews.com',
    articleUrl:
      'https://news.google.com/rss/articles/CBMiwwFBVV95cUxNQUJKbWVWeEFiWlZuN3oyOFAtQUJHV0ZOMXRhdVBhNlBQYWVwY2YzWlpLSEZKd3JTNVpjd1ViRGFqck1UMVR6aXNUVnJMUXVHbmVGVVhVcFA4WklGXzhuRWt5WFdiVDJwY0xnNlhZdjI1Qlg4enJ0bHpLTDRxTmNwMS1HUmZVZHRUX18wdm52Q0xmdDFab1pJMkVCTk80NTRPOTBrMUcyUTNlQ0xjQnlYZVlYLWwtcFgwR3lhSDZCaXh3SEk?oc=5',
    publishedAt: '29 Nov 2026',
    category: 'Pemerintahan',
    location: 'Bangka Barat',
  },
];

export const NERWILIS_NEWS_SOURCES: NewsPortalSource[] = [
  {
    name: 'Bangkapos (Tribun)',
    domain: 'bangka.tribunnews.com',
    href: 'https://bangka.tribunnews.com',
    method: 'Portal Regional (/lokal)',
  },
  {
    name: 'Pos Belitung (Tribun)',
    domain: 'belitung.tribunnews.com',
    href: 'https://belitung.tribunnews.com',
    method: 'Portal Regional (/lokal)',
  },
  {
    name: 'RRI Sungailiat',
    domain: 'rri.co.id/sungailiat',
    href: 'https://rri.co.id/sungailiat',
    method: 'Portal Regional',
  },
  {
    name: 'Babelpos.id',
    domain: 'babelpos.id',
    href: 'https://babelpos.id',
    method: 'Portal Regional',
  },
  {
    name: 'ANTARA News Babel',
    domain: 'antaranews.com',
    href: 'https://www.antaranews.com/tag/bangka-belitung',
    method: 'Judul & Tautan Saja',
  },
  {
    name: 'Mongabay Indonesia',
    domain: 'mongabay.co.id',
    href: 'https://mongabay.co.id/location/bangka-belitung',
    method: 'RSS & Tag Wilayah',
  },
  {
    name: 'Metro TV News',
    domain: 'metrotvnews.com',
    href: 'https://www.metrotvnews.com',
    method: 'Portal Nasional',
  },
  {
    name: 'Jawa Pos (Daerah)',
    domain: 'jawapos.com',
    href: 'https://www.jawapos.com/berita-daerah',
    method: 'Portal Nasional',
  },
  {
    name: 'Liputan6 Regional',
    domain: 'liputan6.com',
    href: 'https://www.liputan6.com/regional',
    method: 'Portal Nasional',
  },
  {
    name: 'VOI.id',
    domain: 'voi.id',
    href: 'https://voi.id',
    method: 'Portal Nasional',
  },
  {
    name: 'Good News From Indonesia',
    domain: 'goodnewsfromindonesia.id',
    href: 'https://www.goodnewsfromindonesia.id',
    method: 'Liputan Budaya & Daerah',
  },
  {
    name: 'iNews.id Babel',
    domain: 'inews.id/regional/babel',
    href: 'https://www.inews.id/regional/babel/',
    method: 'Kanal Regional Babel',
  },
  {
    name: 'DKPP Bangka Barat',
    domain: 'dkpp.bangkabaratkab.go.id',
    href: 'https://www.dkpp.bangkabaratkab.go.id/',
    method: 'Sumber Resmi OPD',
  },
  {
    name: 'BPS Kab. Bangka Barat',
    domain: 'bangkabaratkab.bps.go.id',
    href: 'https://bangkabaratkab.bps.go.id/',
    method: 'BRS & Publikasi',
  },
  {
    name: 'Google News Bangka Barat',
    domain: 'news.google.com',
    href: GOOGLE_NEWS_WEB_URL,
    method: 'RSS Lintas Portal',
  },
];
