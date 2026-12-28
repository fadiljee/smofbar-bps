import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../public/data/nerwilis-news.json');
const MAX_ITEMS = 500;
const MAX_SYNC_AGE_DAYS = 14;
const USER_AGENT = 'SMOFBAR-NewsBot/1.0 (+https://github.com/fadiljee/smofbar-bps)';

const TRACKING_QUERY_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'fbclid',
  'gclid',
  'igshid',
  'mc_cid',
  'mc_eid',
  'ref',
]);

// Semua query dijangkarkan ke entitas geografis Bangka Barat dan dibatasi 7 hari terakhir
const DEFAULT_FEEDS = [
  {
    name: 'Google News Ekonomi Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (ekonomi OR timah OR pelabuhan OR dermaga OR sawit OR lada OR pasar OR nelayan OR inflasi OR pemkab OR pdrb OR umkm OR pertanian OR pariwisata) when:7d -kriminal -polres -polsek -ditangkap -narkoba'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Wilayah Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Bangka Barat" OR "Muntok" OR "Parittiga" OR "Simpang Teritip" OR "Tanjungular" OR "Tanjungkalian") when:7d -kriminal -polres -polsek -ditangkap -narkoba -pencurian -pembunuhan -tersangka'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Kecamatan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Mentok" OR "Jebus" OR "Kecamatan Kelapa" OR "Tempilang") ("Bangka Barat" OR "Bangka Belitung" OR "Babel") when:7d -kriminal -polres -ditangkap -narkoba'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Portal Regional & Nasional Babel',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (site:bangka.tribunnews.com OR site:belitung.tribunnews.com OR site:posbelitung.tribunnews.com OR site:rri.co.id OR site:babelpos.id OR site:babelpos.disway.id OR site:bangkabaratkab.go.id OR site:metrotvnews.com OR site:jawapos.com OR site:liputan6.com OR site:voi.id OR site:goodnewsfromindonesia.id OR site:inews.id) when:7d -kriminal -polres -ditangkap'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Wow Babel (News Sitemap)',
    url: 'https://www.wowbabel.com/sitemap-news.xml',
    type: 'rss',
  },
  {
    name: 'RRI Sungailiat (Regional)',
    url: 'https://rri.co.id/sungailiat/regional/sitemap_news.xml',
    type: 'rss',
  },
  {
    name: 'RRI Sungailiat (Info Pemda)',
    url: 'https://rri.co.id/sungailiat/info-pemda/sitemap_news.xml',
    type: 'rss',
  },
  {
    name: 'RRI Sungailiat (Bisnis & Ekonomi)',
    url: 'https://rri.co.id/sungailiat/bisnis/sitemap_news.xml',
    type: 'rss',
  },
  {
    name: 'RRI Sungailiat (Kesehatan)',
    url: 'https://rri.co.id/sungailiat/kesehatan/sitemap_news.xml',
    type: 'rss',
  },
  {
    name: 'Suara Bangka',
    url: 'https://www.suarabangka.com/feed/',
    type: 'rss',
  },
  {
    name: 'Negeri Laskar Pelangi',
    url: 'https://negerilaskarpelangi.com/feed/',
    type: 'rss',
  },
  {
    name: 'ANTARA Babel (Bangka Barat)',
    url: 'https://babel.antaranews.com/rss/bangka-barat.xml',
    type: 'rss',
  },
  {
    name: 'Babel Review',
    url: 'https://babelreview.co.id/feed/',
    type: 'rss',
  },
  {
    name: 'Fakta Berita Babel',
    url: 'https://faktaberita.co.id/feed/',
    type: 'rss',
  },
  {
    name: 'Kilas Babel',
    url: 'https://kilasbabel.com/feed/',
    type: 'rss',
  },
  {
    name: 'Detik Babel',
    url: 'https://detikbabel.com/feed/',
    type: 'rss',
  },
  {
    name: 'Bangka Terkini',
    url: 'https://bangkaterkini.id/feed/',
    type: 'rss',
  },
  {
    name: 'iNews Babel (News Sitemap)',
    url: 'https://babel.inews.id/sitemap.xml',
    type: 'rss',
  },
  {
    name: 'Mediaqu Babel',
    url: 'https://mediaqu.id/feed/',
    type: 'rss',
  },
  {
    name: 'Kabar Bangka',
    url: 'https://kabarbangka.com/feed/',
    type: 'rss',
  },
  {
    name: 'Suara Bahana',
    url: 'https://suarabahana.com/feed/',
    type: 'rss',
  },
  {
    name: 'Google News Sosial & Kesejahteraan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (stunting OR kemiskinan OR bansos OR pengangguran OR ketenagakerjaan OR pendidikan OR sekolah OR kesehatan OR puskesmas OR rsud OR kependudukan OR "dana desa" OR dinsos) when:7d -kriminal -polres -ditangkap'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Desa & Pendidikan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Bangka Barat" OR "Muntok" OR "Parittiga" OR "Jebus" OR "Kecamatan Kelapa" OR "Tempilang") (podes OR "potensi desa" OR posyandu OR beasiswa OR "tenaga kerja" OR umk OR dukcapil OR disabilitas) when:7d -kriminal -polres'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Mongabay Bangka Belitung',
    url: 'https://mongabay.co.id/location/bangka-belitung/feed/',
    type: 'rss',
  },
];

// Kata kunci spesifik Bangka Barat yang tidak ambigu (tanpa polsek/rutan)
const STRONG_BABAR_PATTERNS = [
  /\bbangka barat\b/i,
  /\bbangkabarat\b/i,
  /\bmuntok\b/i,
  /\bparittiga\b/i,
  /\bparit tiga\b/i,
  /\bsimpang teritip\b/i,
  /\btanjung\s?ular\b/i,
  /\btanjung\s?kalian\b/i,
  /\bbelo laut\b/i,
  /\bpelangas\b/i,
  /\bsinarmanik\b/i,
  /\bkecamatan\s+(mentok|jebus|kelapa|tempilang)\b/i,
  /\bkec\.\s*(mentok|jebus|kelapa|tempilang)\b/i,
  /\bpasar\s+(mentok|parittiga|kelapa|jebus|tempilang)\b/i,
  /\bdesa\s+kelapa\b/i,
  /\bkelurahan\s+kelapa\b/i,
  /\bkabupaten\s+bangka\s+barat\b/i,
];

const CONTEXTUAL_KECAMATAN_PATTERNS = [/\bmentok\b/i, /\bjebus\b/i, /\btempilang\b/i];
const BABEL_CONTEXT_PATTERNS = [/\bbangka\b/i, /\bbabel\b/i, /\bbabar\b/i, /\blada putih\b/i, /\bpt timah\b/i];

const NEIGHBORING_REGENCY_PATTERNS = [
  /\bpangkal\s?pinang\b/i,
  /\bsungailiat\b/i,
  /\bkoba\b/i,
  /\btoboali\b/i,
  /\bbelitung\b/i,
  /\bbeltim\b/i,
  /\bbelitung\s+timur\b/i,
  /\bmanggar\b/i,
  /\btanjung\s?pandan\b/i,
  /\bbangka\s+tengah\b/i,
  /\bbangka\s+selatan\b/i,
  /\bkelapa\s+kampit\b/i,
  /\bkelapa\s+dua\b/i,
  /\bkelapa\s+gading\b/i,
];

const OUT_OF_SCOPE_PATTERNS = [
  /\bkelapa kampit\b/i,
  /\bbeltim\b/i,
  /\bbelitung timur\b/i,
  /\bkelapa dua\b/i,
  /\bkelapa gading\b/i,
  /\bkelapa nias\b/i,
  /\bkebon kelapa\b/i,
  /\btalang kelapa\b/i,
  /\bbatok kelapa\b/i,
  /\bgta\s*6\b/i,
  /\bmacbook\b/i,
  /\bsorong\b/i,
  /\baceh\b/i,
  /\bbantul\b/i,
  /\bkubu raya\b/i,
  /\bkalimantan timur\b/i,
  /\bpolda sumsel\b/i,
  /\bdki jakarta\b/i,
  /\brsud koja\b/i,
];

const CRIME_KEYWORDS = [
  'kriminal',
  'kejahatan',
  'tindak pidana',
  'pidana',
  'pembunuhan',
  'membunuh',
  'dibunuh',
  'bunuh diri',
  'pembacokan',
  'bacok',
  'penikaman',
  'ditikam',
  'pencurian',
  'pencuri',
  'mencuri',
  'dicuri',
  'maling',
  'curanmor',
  'begal',
  'perampokan',
  'dirampok',
  'penipuan',
  'penggelapan',
  'narkoba',
  'narkotika',
  'bandar narkoba',
  'kurir sabu',
  'sabu',
  'ganja',
  'penganiayaan',
  'aniaya',
  'pengeroyokan',
  'tawuran',
  'penjambretan',
  'jambret',
  'pemerkosaan',
  'pencabulan',
  'sodomi',
  'asusila',
  'kdrt',
  'tersangka',
  'terdakwa',
  'ditangkap',
  'ditahan',
  'diringkus',
  'ringkus',
  'satreskrim',
  'reskrim',
  'polres',
  'polsek',
  'polda',
  'polisi',
  'penjara',
  'lapas',
  'rutan',
  'tahanan',
  'buronan',
  'korupsi',
  'tipikor',
  'pungli',
  'perjudian',
  'judi',
  'penyelundupan',
  'vonis',
  'mayat',
  'ditemukan tewas',
  'ditemukan meninggal',
  'ditemukan tak bernyawa',
  'tidak bernyawa',
  'tewas mengenaskan',
  'penemuan kerangka',
  'kerangka manusia',
  'tengkorak',
  'penemuan mayat',
  'penemuan jasad',
  'jasad bayi',
  'kasus kematian',
  'berujung maut',
  'otaki pembunuhan',
  'gantung diri',
  'tewas tertabrak',
  'kecelakaan maut',
  'propam',
  'satlantas',
  'satnarkoba',
  'satresnarkoba',
  'kapolres',
  'kapolsek',
  'orang diamankan',
  'pelaku diamankan',
  'pria diamankan',
  'warga diamankan',
  'polisi amankan',
  'polres amankan',
];

const NOISE_TITLE_PATTERNS = [
  /^photo(?:s)?\s+by\b/i,
  /^reel\s+by\b/i,
  /^video\s+by\b/i,
  /^(bps\s+kabupaten\s+bangka\s+barat|diskominfo\s+bangka\s+barat|pemkab\s+bangka\s+barat)$/i,
  /^halo\s+sobat\b/i,
  /\bmengucapkan\s+selamat\s+(merayakan\s+hari|hari\s+raya|tahun\s+baru|natal|idul\s*fitri|idul\s*adha)\b/i,
  /^berita\s+(?:dan\s+informasi|terbaru|terkini)\b.*\b(?:terkini|terbaru|hari\s+ini)\b/i,
  /^kumpulan\s+berita\b/i,
  /^indeks\s+berita\b/i,
  /^daftar\s+berita\b/i,
  /^(?:tag|topik|kategori)\s*[:|-]\s*/i,
  /\bterkini\s+dan\s+terbaru\s+hari\s+ini\b/i,
];

const ENRICH_SKIP_HOSTS = [
  'news.google.com',
  'antaranews.com',
  'youtube.com',
  'youtu.be',
  't.me',
  'telegram.me',
];

const VALID_AI_CATEGORIES = new Set([
  'ekonomi',
  'pertambangan',
  'pertanian',
  'perikanan',
  'lingkungan',
  'pemerintahan',
  'ketenagakerjaan',
  'kemiskinan',
  'kesehatan',
  'pendidikan',
  'kependudukan',
  'sosial',
  'umum',
]);

const VALID_AI_REGIONS = new Set([
  'Bangka Barat',
  'Mentok',
  'Parittiga',
  'Simpang Teritip',
  'Jebus',
  'Kelapa',
  'Tempilang',
]);

const CATEGORY_LABEL_BY_SLUG = {
  ekonomi: 'Ekonomi',
  pertambangan: 'Pertambangan',
  pertanian: 'Pertanian',
  perikanan: 'Perikanan',
  lingkungan: 'Lingkungan',
  pemerintahan: 'Pemerintahan',
  ketenagakerjaan: 'Ketenagakerjaan',
  kemiskinan: 'Kemiskinan',
  kesehatan: 'Kesehatan',
  pendidikan: 'Pendidikan',
  kependudukan: 'Kependudukan',
  sosial: 'Sosial',
  umum: 'Umum',
};

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00A0|\u200B/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeComparisonKey(text) {
  return decodeXmlEntities(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function normalizeUrl(rawUrl) {
  try {
    const u = new URL(String(rawUrl || '').trim());
    u.hash = '';
    for (const key of Array.from(u.searchParams.keys())) {
      if (TRACKING_QUERY_PARAMS.has(key.toLowerCase())) {
        u.searchParams.delete(key);
      }
    }
    u.searchParams.sort();
    return u.toString();
  } catch {
    return String(rawUrl || '').trim();
  }
}

function cleanTitle(rawTitle, source = '') {
  let title = decodeXmlEntities(rawTitle);
  const srcClean = decodeXmlEntities(source);
  if (srcClean) {
    const suffix = ` - ${srcClean}`;
    if (title.toLowerCase().endsWith(suffix.toLowerCase())) {
      title = title.slice(0, title.length - suffix.length).trim();
    }
  }
  return title.replace(/\s+-\s+[^-]{2,60}$/, '').trim();
}

function cleanSummary(rawDesc, title, source = '') {
  let summary = decodeXmlEntities(rawDesc);
  if (!summary) return null;

  summary = summary
    .replace(/(?:\s*(?:Selengkapnya|Baca\s+(?:selengkapnya|juga)|Read\s+more))?\s*\bThe\s+post\s+[\s\S]*$/i, '')
    .replace(/(?:\s*(?:\[\.\.\.\]|\[\u2026\]|Selengkapnya\.?))?\s*\bArtikel\s+[\s\S]*?\bpertama\s+kali\s+tampil\s+pada\s+[\s\S]*$/i, '')
    .replace(/(?:\s*(?:\[\.\.\.\]|\[\u2026\]))\s*\bArtikel\b[\s\S]*$/i, '')
    .replace(/(?:\s*(?:\[\.\.\.\]|\[\u2026\]|Selengkapnya\.?|Baca\s+selengkapnya\.?|Read\s+more\.?))+$/i, '')
    .trim();
  if (!summary) return null;

  const srcClean = decodeXmlEntities(source);
  if (srcClean) {
    const escaped = srcClean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    summary = summary.replace(new RegExp(`(?:\\s*[-|]\\s*|\\s+)${escaped}$`, 'i'), '').trim();
  }

  const titleKey = normalizeComparisonKey(title);
  const summaryKey = normalizeComparisonKey(summary);
  if (!summaryKey || summaryKey === titleKey) return null;
  if (titleKey && summaryKey.startsWith(titleKey) && summaryKey.length - titleKey.length < 20) {
    return null;
  }

  return summary.length > 280 ? `${summary.slice(0, 277).trimEnd()}...` : summary;
}

function isCrimeNews(text) {
  const lower = decodeXmlEntities(text).toLowerCase();
  return CRIME_KEYWORDS.some((kw) => lower.includes(kw));
}

function isNoiseTitle(title) {
  const cleaned = decodeXmlEntities(title);
  if (!cleaned || cleaned.length < 12) return true;
  return NOISE_TITLE_PATTERNS.some((rx) => rx.test(cleaned));
}

function isTopicOrIndexUrl(rawUrl) {
  try {
    const u = new URL(String(rawUrl || '').trim());
    const host = u.hostname.toLowerCase();
    if (host === 'news.google.com' || host.endsWith('.news.google.com')) {
      return false;
    }
    const cleanPath = u.pathname.replace(/^\/+|\/+$/g, '');
    if (!cleanPath) return true;
    return /(?:^|\/)(?:tag|tags|topik|topic|topics|kategori|category|indeks|index|arsip|archive|author|penulis|search|cari)(?:\/|$)/i.test(
      `/${cleanPath}/`
    );
  } catch {
    return true;
  }
}

function sanitizeImageUrl(rawUrl, baseUrl = null) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed || /^data:/i.test(trimmed)) return null;
  try {
    const u = baseUrl ? new URL(trimmed, baseUrl) : new URL(trimmed);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    const host = u.hostname.toLowerCase();
    if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
      return null;
    }
    if (/^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) {
      return null;
    }
    if (/(?:1x1|spacer|blank\.gif|pixel|tracking|beacon)/i.test(u.pathname)) {
      return null;
    }
    return u.toString().slice(0, 1000);
  } catch {
    return null;
  }
}

function extractImageFromXmlBlock(block, rawDesc = '', rawContent = '') {
  const mediaContent = block.match(/<media:content\b[^>]*\burl=["']([^"']+)["'][^>]*>/i);
  if (mediaContent) {
    const tag = mediaContent[0];
    if (/medium=["']image["']/i.test(tag) || /type=["']image\//i.test(tag) || !/type=/i.test(tag)) {
      return decodeXmlEntities(mediaContent[1]);
    }
  }
  const mediaThumb = block.match(/<media:thumbnail\b[^>]*\burl=["']([^"']+)["']/i);
  if (mediaThumb) return decodeXmlEntities(mediaThumb[1]);
  const enclosure = block.match(/<enclosure\b[^>]*>/i);
  if (enclosure && /type=["']image\//i.test(enclosure[0])) {
    const urlMatch = enclosure[0].match(/\burl=["']([^"']+)["']/i);
    if (urlMatch) return decodeXmlEntities(urlMatch[1]);
  }
  const imgLoc = block.match(/<image:loc>([\s\S]*?)<\/image:loc>/i);
  if (imgLoc) return decodeXmlEntities(imgLoc[1]);
  for (const html of [rawDesc, rawContent]) {
    if (!html) continue;
    const imgMatch = html.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
    if (imgMatch) return decodeXmlEntities(imgMatch[1]);
  }
  return null;
}

function getRawTagValue(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  if (!match) return '';
  return match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
}

function getTagValue(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXmlEntities(match[1]) : '';
}

function getAtomLink(block) {
  const attr = block.match(/<link[^>]+href="([^"]+)"/i);
  if (attr) return decodeXmlEntities(attr[1]);
  return getTagValue(block, 'link');
}

function getSourceTag(block) {
  const match = block.match(/<source(?:\s+url="([^"]*)")?[^>]*>([\s\S]*?)<\/source>/i);
  if (!match) return { name: '', url: '' };
  return {
    url: decodeXmlEntities(match[1] || ''),
    name: decodeXmlEntities(match[2] || ''),
  };
}

function isInScope(title, extraText = '') {
  const combined = `${title} ${extraText}`;
  const titleHasStrongBabar = STRONG_BABAR_PATTERNS.some((rx) => rx.test(title));
  const hasExplicitBangkaBarat = /\bbangka barat\b|\bbangkabarat\b/i.test(combined);

  if (!titleHasStrongBabar && NEIGHBORING_REGENCY_PATTERNS.some((rx) => rx.test(title))) {
    return false;
  }

  if (!hasExplicitBangkaBarat && OUT_OF_SCOPE_PATTERNS.some((rx) => rx.test(combined))) {
    return false;
  }

  if (STRONG_BABAR_PATTERNS.some((rx) => rx.test(combined))) {
    return true;
  }

  const hasKecamatan = CONTEXTUAL_KECAMATAN_PATTERNS.some((rx) => rx.test(title));
  const hasBabelContext = BABEL_CONTEXT_PATTERNS.some((rx) => rx.test(combined));
  return hasKecamatan && hasBabelContext;
}

function inferCategory(text) {
  const lower = decodeXmlEntities(text).toLowerCase().replace(/belo laut/g, '');
  if (/\b(ketenagakerjaan|tenaga\s+kerja|pengangguran|lapangan\s+kerja|lowongan\s+kerja|sakernas|umk|ump|buruh|pekerja|phk|job\s+fair|disnaker|blk|pelatihan\s+kerja)\b/.test(lower)) return 'Ketenagakerjaan';
  if (/\b(kemiskinan|miskin|bansos|bantuan\s+sosial|pkh|bpnt|blt|dtks|desil|susenas|prasejahtera|subsidi)\b/.test(lower)) return 'Kemiskinan';
  if (/\b(stunting|kesehatan|puskesmas|rsud|rumah\s+sakit|gizi|posyandu|bpjs\s+kesehatan|imunisasi|vaksin|dbd|demam\s+berdarah|sanitasi|dinkes|tenaga\s+medis)\b/.test(lower)) return 'Kesehatan';
  if (/\b(pendidikan|sekolah|siswa|pelajar|guru|beasiswa|paud|smp|sma|smk|madrasah|literasi|disdik|kuliah|putus\s+sekolah)\b/.test(lower)) return 'Pendidikan';
  if (/\b(kependudukan|penduduk|sensus\s+penduduk|dukcapil|disdukcapil|ktp|kelahiran|transmigrasi|podes|potensi\s+desa|dana\s+desa|pembangunan\s+desa|bumdes|kepala\s+desa|kades)\b/.test(lower)) return 'Kependudukan';
  if (/\b(dinsos|kesejahteraan\s+sosial|disabilitas|lansia|panti\s+asuhan|anak\s+yatim|karang\s+taruna|perlindungan\s+anak|korban\s+bencana|bakti\s+sosial)\b/.test(lower)) return 'Sosial';
  if (/\b(timah|tambang|smelter|mineral)\b/.test(lower)) return 'Pertambangan';
  if (/\b(lada|sawit|perkebunan|petani|pertanian|pangan)\b/.test(lower)) return 'Pertanian';
  if (/\b(nelayan|ikan|perikanan|laut|pesisir)\b/.test(lower)) return 'Perikanan';
  if (/\b(lingkungan|hutan|mangrove|konservasi|sampah|reklamasi|banjir|karhutla|bmkg|iklim)\b/.test(lower)) return 'Lingkungan';
  if (/\b(pelabuhan|dermaga|penumpang|tanjung\s?ular|tanjung\s?kalian|kapal|logistik|asdp|transportasi|pelindo|pasar|harga|inflasi|umkm|dagang|ekonomi|pdrb)\b/.test(lower)) return 'Ekonomi';
  if (/\b(pemkab|bupati|wakil\s+bupati|sekda|dprd|apbd|opd|pemda|kpu|bawaslu|bps|kejari|kejaksaan|kantah|kemenag)\b/.test(lower)) return 'Pemerintahan';
  return 'Umum';
}

const CATEGORY_SLUG_MAP = {
  ketenagakerjaan: 'ketenagakerjaan',
  kemiskinan: 'kemiskinan',
  kesehatan: 'kesehatan',
  pendidikan: 'pendidikan',
  kependudukan: 'kependudukan',
  sosial: 'sosial',
  pertambangan: 'pertambangan',
  pertanian: 'pertanian',
  perkebunan: 'pertanian',
  perikanan: 'perikanan',
  lingkungan: 'lingkungan',
  ekonomi: 'ekonomi',
  perdagangan: 'ekonomi',
  pelabuhan: 'ekonomi',
  pemerintahan: 'pemerintahan',
  umum: 'umum',
};

function toCategorySlug(category, title = '') {
  const key = (category || '').toLowerCase().trim();
  if (CATEGORY_SLUG_MAP[key]) return CATEGORY_SLUG_MAP[key];
  const inferred = inferCategory(title).toLowerCase();
  return CATEGORY_SLUG_MAP[inferred] || 'umum';
}

function inferLocation(text) {
  const lower = text.toLowerCase();
  if (/\bparit\s?tiga\b/.test(lower)) return 'Parittiga';
  if (/\bsimpang teritip\b/.test(lower)) return 'Simpang Teritip';
  if (/\bjebus\b/.test(lower)) return 'Jebus';
  if (/\btempilang\b/.test(lower)) return 'Tempilang';
  if (/\b(kecamatan|kec\.?|desa|pasar)\s+kelapa\b/.test(lower)) return 'Kelapa';
  if (/\b(mentok|muntok|tanjung\s?ular|tanjung\s?kalian|belo laut)\b/.test(lower)) return 'Mentok';
  return 'Bangka Barat';
}

function scoreRelevance(title, description) {
  let score = 0;
  for (const rx of STRONG_BABAR_PATTERNS) {
    if (rx.test(title)) score += 3;
    else if (rx.test(description)) score += 1;
  }
  return score;
}

function formatDateId(raw) {
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw || 'Terbaru';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
}

function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'news.google.com';
  }
}

function buildItem({ rawTitle, rawUrl, rawDesc, rawDate, source, sourceUrl, imageUrl = null, extraContext = '' }, cutoffMs) {
  const title = cleanTitle(rawTitle, source);
  const articleUrl = normalizeUrl(rawUrl);
  if (!title || !articleUrl || isNoiseTitle(title) || isTopicOrIndexUrl(articleUrl)) return null;

  const summary = cleanSummary(rawDesc, title, source);
  const secondaryContext = [summary || '', extraContext || ''].filter(Boolean).join(' ');
  if (isCrimeNews(`${title} ${secondaryContext}`)) return null;
  if (!isInScope(title, `${secondaryContext} ${source}`)) return null;

  const parsedMs = rawDate ? Date.parse(rawDate) : Date.now();
  const timestamp = Number.isNaN(parsedMs) ? Date.now() : parsedMs;
  if (timestamp < cutoffMs) return null;

  const location = inferLocation(`${title} ${secondaryContext}`);
  return {
    id: `news-${Buffer.from(title).toString('base64url').slice(0, 16)}`,
    title,
    summary,
    imageUrl: sanitizeImageUrl(imageUrl),
    source: source || 'RSS',
    sourceDomain: extractDomain(sourceUrl || articleUrl),
    sourceUrl: sourceUrl || articleUrl,
    articleUrl,
    publishedAt: formatDateId(new Date(timestamp).toISOString()),
    publishedIso: new Date(timestamp).toISOString(),
    category: inferCategory(`${title} ${secondaryContext}`),
    location,
    relevanceScore: scoreRelevance(title, secondaryContext),
  };
}

function parseXmlItems(xmlText, feed, cutoffMs) {
  const results = [];

  if (/<item\b/i.test(xmlText)) {
    const matches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
    for (const block of matches.slice(0, 60)) {
      const src = getSourceTag(block);
      const isGoogle = feed.url.includes('news.google.com');
      const rawDescHtml = getRawTagValue(block, 'description');
      const rawContentHtml = getRawTagValue(block, 'content:encoded');
      const effectiveDesc = decodeXmlEntities(rawDescHtml) ? rawDescHtml : rawContentHtml;
      const item = buildItem(
        {
          rawTitle: getTagValue(block, 'title'),
          rawUrl: getTagValue(block, 'link'),
          rawDesc: effectiveDesc,
          rawDate: getTagValue(block, 'pubDate'),
          source: isGoogle ? src.name || 'Google News' : feed.name,
          sourceUrl: isGoogle ? src.url || 'https://news.google.com' : feed.url,
          imageUrl: extractImageFromXmlBlock(block, rawDescHtml, rawContentHtml),
        },
        cutoffMs
      );
      if (item) results.push(item);
    }
    return results;
  }

  if (/<entry\b/i.test(xmlText)) {
    const matches = xmlText.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
    for (const block of matches.slice(0, 60)) {
      const authorName = getTagValue(block, 'name') || feed.name;
      const desc =
        getTagValue(block, 'summary') ||
        getTagValue(block, 'content') ||
        getTagValue(block, 'media:description');
      const item = buildItem(
        {
          rawTitle: getTagValue(block, 'title'),
          rawUrl: getAtomLink(block),
          rawDesc: desc,
          rawDate: getTagValue(block, 'published') || getTagValue(block, 'updated'),
          source: authorName,
          sourceUrl: feed.url,
          imageUrl: extractImageFromXmlBlock(block),
        },
        cutoffMs
      );
      if (item) results.push(item);
    }
    return results;
  }

  if (/<urlset\b/i.test(xmlText) && /<news:news\b/i.test(xmlText)) {
    const matches = xmlText.match(/<url\b[\s\S]*?<\/url>/gi) || [];
    for (const block of matches.slice(0, 60)) {
      const pubName = getTagValue(block, 'news:name') || feed.name;
      const item = buildItem(
        {
          rawTitle: getTagValue(block, 'news:title'),
          rawUrl: getTagValue(block, 'loc'),
          rawDesc: '',
          rawDate: getTagValue(block, 'news:publication_date') || getTagValue(block, 'lastmod'),
          source: pubName,
          sourceUrl: feed.url,
          imageUrl: extractImageFromXmlBlock(block),
          extraContext: getTagValue(block, 'news:keywords'),
        },
        cutoffMs
      );
      if (item) results.push(item);
    }
    return results;
  }

  return null;
}

function extractNewsSitemapFromIndex(xmlText, baseUrl) {
  if (!/<sitemapindex\b/i.test(xmlText)) return null;
  const matches = xmlText.match(/<sitemap\b[\s\S]*?<\/sitemap>/gi) || [];
  for (const block of matches.slice(0, 25)) {
    const loc = getTagValue(block, 'loc');
    if (!loc) continue;
    try {
      const resolved = new URL(loc, baseUrl);
      if (resolved.pathname.toLowerCase().includes('news')) {
        return resolved.toString();
      }
    } catch {
      continue;
    }
  }
  return null;
}

function shouldSkipEnrich(rawUrl) {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
    return ENRICH_SKIP_HOSTS.some((skip) => host === skip || host.endsWith(`.${skip}`));
  } catch {
    return true;
  }
}

function flattenJsonLdNodes(decoded) {
  const nodes = [];
  const list = Array.isArray(decoded) ? decoded : [decoded];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    nodes.push(item);
    if (Array.isArray(item['@graph'])) {
      for (const child of item['@graph']) {
        if (child && typeof child === 'object') nodes.push(child);
      }
    }
  }
  return nodes;
}

function extractJsonLdImageUrl(image, baseUrl) {
  if (typeof image === 'string') return sanitizeImageUrl(image, baseUrl);
  if (!image || typeof image !== 'object') return null;
  if (typeof image.url === 'string') return sanitizeImageUrl(image.url, baseUrl);
  if (Array.isArray(image) && image.length > 0) return extractJsonLdImageUrl(image[0], baseUrl);
  return null;
}

function extractMetaTag(html, attrName, attrValue) {
  const re1 = new RegExp(`<meta[^>]+${attrName}=["']${attrValue}["'][^>]+content=["']([^"']+)["']`, 'i');
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${attrValue}["']`, 'i');
  const m = html.match(re1) || html.match(re2);
  return m ? decodeXmlEntities(m[1]) : null;
}

function extractArticleMetadataFromHtml(html, baseUrl) {
  let hasArticleType = false;
  let isCollectionOnly = false;
  let summary = null;
  let imageUrl = null;
  const articleTypes = new Set(['newsarticle', 'article', 'reportagenewsarticle', 'blogposting']);
  const collectionTypes = new Set(['collectionpage', 'searchresultspage']);

  const scripts = html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const match of scripts) {
    let decoded;
    try {
      decoded = JSON.parse(match[1].trim());
    } catch {
      continue;
    }
    for (const node of flattenJsonLdNodes(decoded)) {
      const rawTypes = Array.isArray(node['@type']) ? node['@type'] : [node['@type'] || ''];
      const types = rawTypes.map((t) => String(t).toLowerCase());
      if (types.some((t) => collectionTypes.has(t))) isCollectionOnly = true;
      if (types.some((t) => articleTypes.has(t))) {
        hasArticleType = true;
        if (!summary && typeof node.description === 'string') {
          const clean = decodeXmlEntities(node.description);
          if (clean) summary = clean;
        }
        if (!imageUrl && node.image) {
          imageUrl = extractJsonLdImageUrl(node.image, baseUrl);
        }
      }
    }
  }

  if (isCollectionOnly && !hasArticleType) {
    return { isTopicPage: true, summary: null, imageUrl: null };
  }

  if (!summary) {
    summary =
      extractMetaTag(html, 'property', 'og:description') ||
      extractMetaTag(html, 'name', 'description') ||
      extractMetaTag(html, 'name', 'twitter:description');
  }
  if (!imageUrl) {
    const rawImg =
      extractMetaTag(html, 'property', 'og:image') ||
      extractMetaTag(html, 'name', 'twitter:image') ||
      extractMetaTag(html, 'property', 'twitter:image');
    imageUrl = sanitizeImageUrl(rawImg, baseUrl);
  }

  return { isTopicPage: false, summary, imageUrl };
}

async function enrichDirectArticles(items, maxEnrich = 15) {
  let enrichedCount = 0;
  const output = [];

  for (const item of items) {
    const needsSummary = !item.summary;
    const needsImage = !item.imageUrl;
    const url = item.articleUrl || item.url || '';

    if ((!needsSummary && !needsImage) || !url || enrichedCount >= maxEnrich || shouldSkipEnrich(url)) {
      output.push(item);
      continue;
    }

    enrichedCount += 1;
    try {
      const { text, finalUrl } = await fetchText(url);
      const meta = extractArticleMetadataFromHtml(text, finalUrl);
      if (meta.isTopicPage) continue;

      const updated = { ...item };
      if (needsSummary && meta.summary) {
        const cleaned = cleanSummary(meta.summary, updated.title, updated.source);
        if (cleaned) {
          if (isCrimeNews(`${updated.title} ${cleaned}`)) continue;
          updated.summary = cleaned;
          if (updated.category === 'Umum') {
            const inferred = inferCategory(`${updated.title} ${cleaned}`);
            if (inferred !== 'Umum') updated.category = inferred;
          }
        }
      }
      if (needsImage && meta.imageUrl) {
        const safeImg = sanitizeImageUrl(meta.imageUrl, finalUrl);
        if (safeImg) updated.imageUrl = safeImg;
      }
      output.push(updated);
    } catch {
      output.push(item);
    }
  }

  return output;
}

async function classifyWithCloudAi(items) {
  const enabledRaw = String(process.env.NEWS_AI_ENABLED ?? 'true').toLowerCase();
  const enabled = enabledRaw !== 'false' && enabledRaw !== '0' && enabledRaw !== 'no';
  const apiKey = (process.env.NEWS_AI_API_KEY || process.env.GEMINI_API_KEY || '').trim();
  if (!enabled || !apiKey || items.length === 0) {
    return { items, used: false, rejected: 0 };
  }

  const provider = (process.env.NEWS_AI_PROVIDER || 'gemini').trim().toLowerCase() || 'gemini';
  const model = (process.env.NEWS_AI_MODEL || 'gemini-3.5-flash-lite').trim() || 'gemini-3.5-flash-lite';
  const baseUrl = (process.env.NEWS_AI_BASE_URL || '').trim().replace(/\/+$/, '');
  const batchSize = Math.max(1, Math.min(Number(process.env.NEWS_AI_BATCH_SIZE || 20) || 20, 30));

  const output = [];
  let used = false;
  let rejected = 0;

  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const payloadItems = chunk.map((item, idx) => ({
      idx,
      title: item.title,
      source: item.source,
      summary: item.summary || null,
      rule_region: item.location || 'Bangka Barat',
      rule_category: toCategorySlug(item.category, item.title),
    }));

    const prompt = [
      'Tugas: Kurasi berita untuk dashboard BPS Kabupaten Bangka Barat (SMOFBAR).',
      'Aturan untuk setiap item:',
      '1. keep=false jika berita tentang kriminalitas, kecelakaan maut, penemuan jenazah/kerangka, penangkapan/hukum pidana, ucapan selamat seremonial tanpa substansi, atau halaman indeks/topik/kumpulan berita.',
      '2. keep=true jika berita faktual dan relevan bagi Bangka Barat.',
      `3. Pilih tepat satu category dari: ${Array.from(VALID_AI_CATEGORIES).join(', ')}.`,
      `4. Pilih tepat satu region dari: ${Array.from(VALID_AI_REGIONS).join(', ')}.`,
      '5. Rapikan summary faktual 1 kalimat singkat (maks 220 karakter) tanpa mengarang fakta baru. Jika tidak ada fakta tambahan selain judul, isi summary=null.',
      'Kembalikan HANYA JSON valid: {"decisions":[{"idx":0,"keep":true,"category":"ekonomi","region":"Mentok","summary":null}]}',
      'Data berita:',
      JSON.stringify(payloadItems),
    ].join('\n');

    let rawText = '';
    try {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);
        try {
          let res;
          if (provider === 'openai') {
            const endpoint = `${baseUrl || 'https://api.openai.com/v1'}/chat/completions`;
            res = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${apiKey}`,
              },
              body: JSON.stringify({
                model,
                temperature: 0.1,
                response_format: { type: 'json_object' },
                messages: [
                  { role: 'system', content: 'Anda adalah kurator berita BPS Bangka Barat. Jawab hanya JSON valid.' },
                  { role: 'user', content: prompt },
                ],
              }),
              signal: controller.signal,
            });
          } else {
            const endpoint = `${baseUrl || 'https://generativelanguage.googleapis.com/v1beta'}/models/${encodeURIComponent(model)}:generateContent`;
            res = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                  temperature: 0.1,
                  responseMimeType: 'application/json',
                },
              }),
              signal: controller.signal,
            });
          }

          if (!res.ok) {
            if (attempt === 0 && (res.status === 429 || res.status === 503)) {
              await new Promise((r) => setTimeout(r, 1000));
              continue;
            }
            throw new Error(`HTTP ${res.status}`);
          }

          const json = await res.json();
          if (provider === 'openai') {
            rawText = String(json?.choices?.[0]?.message?.content || '');
          } else {
            const parts = Array.isArray(json?.candidates?.[0]?.content?.parts)
              ? json.candidates[0].content.parts
              : [];
            const answerPart = parts.find((p) => p && typeof p.text === 'string' && p.thought !== true)
              || parts.find((p) => p && typeof p.text === 'string');
            rawText = String(answerPart?.text || '');
          }
          break;
        } catch (err) {
          if (attempt === 0 && !/^HTTP (?!429$|503$)\d+$/.test(err.message)) {
            await new Promise((r) => setTimeout(r, 1000));
            continue;
          }
          throw err;
        } finally {
          clearTimeout(timer);
        }
      }

      const trimmed = rawText.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1').trim();
      const parsed = JSON.parse(trimmed);
      if (!Array.isArray(parsed?.decisions)) throw new Error('Skema keputusan AI tidak valid');

      used = true;
      const decisionMap = new Map();
      for (const d of parsed.decisions) {
        if (d && typeof d.idx === 'number') decisionMap.set(d.idx, d);
      }

      chunk.forEach((item, idx) => {
        const d = decisionMap.get(idx);
        if (!d) {
          output.push(item);
          return;
        }
        if (d.keep === false) {
          rejected += 1;
          return;
        }
        const updated = { ...item };
        if (typeof d.category === 'string') {
          const slug = d.category.trim().toLowerCase();
          if (VALID_AI_CATEGORIES.has(slug) && CATEGORY_LABEL_BY_SLUG[slug]) {
            updated.category = CATEGORY_LABEL_BY_SLUG[slug];
          }
        }
        if (typeof d.region === 'string') {
          const region = d.region.trim();
          if (VALID_AI_REGIONS.has(region)) {
            updated.location = region;
          }
        }
        if (typeof d.summary === 'string' && d.summary.trim()) {
          const cleaned = cleanSummary(d.summary, updated.title, updated.source);
          if (cleaned) updated.summary = cleaned;
        }
        output.push(updated);
      });
    } catch (err) {
      console.warn(`[WARN] AI Lapis 2 fallback ke Rule-Based V2 (${provider}): ${err.message}`);
      output.push(...chunk);
    }
  }

  return { items: output, used, rejected };
}

function parseTelegramHtml(html, feed, cutoffMs) {
  const results = [];
  const blocks = html.match(/<div[^>]+class="[^"]*\btgme_widget_message\b[^"]*"[^>]*data-post="[^"]+"[\s\S]*?(?=<div[^>]+class="[^"]*\btgme_widget_message\b|$)/gi) || [];
  for (const block of blocks) {
    const postMatch = block.match(/data-post="([^"]+)"/i);
    const textMatch = block.match(/class="[^"]*\btgme_widget_message_text\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    const timeMatch = block.match(/<time[^>]+datetime="([^"]+)"/i);
    if (!postMatch || !textMatch) continue;

    const rawText = decodeXmlEntities(textMatch[1].replace(/<br\s*\/?>/gi, '\n'));
    const rawTitle = rawText.split(/\r?\n/)[0] || rawText;
    const item = buildItem(
      {
        rawTitle: rawTitle.length > 160 ? `${rawTitle.slice(0, 157)}...` : rawTitle,
        rawUrl: `https://t.me/${postMatch[1]}`,
        rawDesc: rawText,
        rawDate: timeMatch ? timeMatch[1] : '',
        source: feed.name,
        sourceUrl: `https://t.me/${postMatch[1]}`,
      },
      cutoffMs
    );
    if (item) results.push(item);
  }
  return results;
}

function extractTelegramChannel(rawUrl) {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (host !== 't.me' && host !== 'telegram.me') return null;
    const seg = u.pathname.replace(/^\/+/, '').replace(/^s\//, '').split('/')[0];
    return /^[a-zA-Z0-9_]{4,64}$/.test(seg) ? seg : null;
  } catch {
    return null;
  }
}

function discoverFeedUrlFromHtml(html, baseUrl) {
  const tags = html.match(/<link[^>]+rel=["']alternate["'][^>]*>/gi) || [];
  for (const tag of tags) {
    if (!/type=["']application\/(rss|atom)\+xml["']/i.test(tag)) continue;
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    try {
      return new URL(hrefMatch[1], baseUrl).toString();
    } catch {
      continue;
    }
  }
  return null;
}

function buildGoogleNewsSiteFeed(rawUrl) {
  const u = new URL(rawUrl);
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const seg = u.pathname.replace(/^\/+/, '').split('/')[0] || '';
  const siteQuery = seg && !seg.includes('.') ? `site:${host}/${seg}` : `site:${host}`;
  return (
    'https://news.google.com/rss/search?q=' +
    encodeURIComponent(`${siteQuery} "Bangka Barat" when:${MAX_SYNC_AGE_DAYS}d -kriminal -polres -polsek -ditangkap -narkoba`) +
    '&hl=id&gl=ID&ceid=ID:id'
  );
}

async function fetchText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.9',
        'Accept-Language': 'id-ID,id;q=0.9,en;q=0.5',
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { text: await res.text(), finalUrl: res.url || url };
  } finally {
    clearTimeout(timeout);
  }
}

function parseYouTubeRelativeDate(text) {
  const clean = String(text || '')
    .replace(/\u00A0|\u200B/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(?:streaming|streamed|ditayangkan|premiered)\s+/i, '');
  const match = clean.match(/(\d+)\s*([a-zA-Z]+)\s+(lalu|ago)\b/i);
  if (!match) return null;

  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  const lang = match[3].toLowerCase();
  let offsetMs = null;

  if (lang === 'lalu') {
    if (unit === 'dtk' || unit === 'detik') offsetMs = value * 1000;
    else if (unit === 'mnt' || unit === 'menit') offsetMs = value * 60_000;
    else if (unit === 'jam') offsetMs = value * 3_600_000;
    else if (unit === 'h' || unit === 'hari') offsetMs = value * 86_400_000;
    else if (unit === 'mgg' || unit === 'minggu') offsetMs = value * 7 * 86_400_000;
    else if (unit === 'bln' || unit === 'bulan') offsetMs = value * 30 * 86_400_000;
    else if (unit === 'thn' || unit === 'tahun') offsetMs = value * 365 * 86_400_000;
  } else {
    if (['s', 'sec', 'secs', 'second', 'seconds'].includes(unit)) offsetMs = value * 1000;
    else if (['m', 'min', 'mins', 'minute', 'minutes'].includes(unit)) offsetMs = value * 60_000;
    else if (['h', 'hr', 'hrs', 'hour', 'hours'].includes(unit)) offsetMs = value * 3_600_000;
    else if (['d', 'day', 'days'].includes(unit)) offsetMs = value * 86_400_000;
    else if (['w', 'wk', 'wks', 'week', 'weeks'].includes(unit)) offsetMs = value * 7 * 86_400_000;
    else if (['mo', 'mos', 'month', 'months'].includes(unit)) offsetMs = value * 30 * 86_400_000;
    else if (['y', 'yr', 'yrs', 'year', 'years'].includes(unit)) offsetMs = value * 365 * 86_400_000;
  }

  return offsetMs === null ? null : new Date(Date.now() - offsetMs).toISOString();
}

function parseYouTubeInitialData(html, feed, cutoffMs) {
  const m =
    html.match(/var\s+ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/i) ||
    html.match(/window\["ytInitialData"\]\s*=\s*(\{[\s\S]*?\});/i);
  if (!m) return null;

  let data;
  try {
    data = JSON.parse(m[1]);
  } catch {
    return null;
  }

  const channelTitle = decodeXmlEntities(data?.metadata?.channelMetadataRenderer?.title || '') || feed.name;
  const seen = new Set();
  const rawVideos = [];
  const stack = [data];

  while (stack.length > 0 && rawVideos.length < 30) {
    const node = stack.pop();
    if (!node || typeof node !== 'object') continue;

    const lv = node.lockupViewModel;
    if (lv && lv.contentType === 'LOCKUP_CONTENT_TYPE_VIDEO' && /^[\w-]{11}$/.test(lv.contentId || '') && !seen.has(lv.contentId)) {
      const meta = lv.metadata?.lockupMetadataViewModel;
      const title = String(meta?.title?.content || '').trim();
      const rows = Array.isArray(meta?.metadata?.contentMetadataViewModel?.metadataRows)
        ? meta.metadata.contentMetadataViewModel.metadataRows
        : [];
      const parts = rows.flatMap((rw) => (Array.isArray(rw?.metadataParts) ? rw.metadataParts.map((p) => String(p?.text?.content || '').trim()) : []));
      const ago = parts.find((p) => /\b(lalu|ago)\b/i.test(p)) || '';
      if (title && ago) {
        seen.add(lv.contentId);
        rawVideos.push({ id: lv.contentId, title, ago });
      }
    }

    const vr = node.videoRenderer;
    if (vr && /^[\w-]{11}$/.test(vr.videoId || '') && !seen.has(vr.videoId)) {
      const title = String(vr.title?.runs?.[0]?.text || vr.title?.simpleText || '').trim();
      const ago = String(vr.publishedTimeText?.simpleText || '').trim();
      if (title && ago) {
        seen.add(vr.videoId);
        rawVideos.push({ id: vr.videoId, title, ago });
      }
    }

    for (const val of Object.values(node)) {
      if (val && typeof val === 'object') stack.push(val);
    }
  }

  const results = [];
  for (const video of rawVideos) {
    const publishedIso = parseYouTubeRelativeDate(video.ago);
    if (!publishedIso) continue;
    const item = buildItem(
      {
        rawTitle: video.title,
        rawUrl: `https://www.youtube.com/watch?v=${video.id}`,
        rawDesc: '',
        rawDate: publishedIso,
        source: channelTitle,
        sourceUrl: feed.url,
        imageUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
        extraContext: channelTitle,
      },
      cutoffMs
    );
    if (item) results.push(item);
  }
  return results;
}

async function fetchYouTubeViaApi(feed, cutoffMs) {
  const apiKey = (process.env.YOUTUBE_API_KEY || '').trim();
  if (!apiKey) return null;

  let parsedUrl;
  try {
    parsedUrl = new URL(feed.url);
  } catch {
    return null;
  }

  const host = parsedUrl.hostname.toLowerCase().replace(/^www\./, '');
  if (host !== 'youtube.com' && host !== 'm.youtube.com') return null;

  const cleanPath = parsedUrl.pathname.replace(/^\/+|\/+$/g, '');
  const queryChannelId = parsedUrl.searchParams.get('channel_id') || '';
  let channelId = /^UC[\w-]+$/.test(queryChannelId) ? queryChannelId : null;
  let handle = null;

  if (!channelId) {
    const chMatch = cleanPath.match(/^channel\/(UC[\w-]+)/);
    const handleMatch = cleanPath.match(/^@([\w.-]+)/);
    if (chMatch) channelId = chMatch[1];
    else if (handleMatch) handle = handleMatch[1];
    else return null;
  }

  let uploadsPlaylistId = null;
  let channelTitle = feed.name;
  const headers = { 'X-Goog-Api-Key': apiKey };

  try {
    if (handle) {
      const chUrl = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&forHandle=${encodeURIComponent(handle)}`;
      const chRes = await fetch(chUrl, { headers, signal: AbortSignal.timeout(8000) });
      if (!chRes.ok) {
        console.warn(`[WARN] YouTube Data API v3 channels gagal (HTTP ${chRes.status}), fallback ke Atom RSS.`);
        return null;
      }
      const chJson = await chRes.json();
      uploadsPlaylistId = chJson?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads || '';
      const apiTitle = decodeXmlEntities(chJson?.items?.[0]?.snippet?.title || '');
      if (apiTitle) channelTitle = apiTitle;
    } else if (channelId && channelId.startsWith('UC')) {
      uploadsPlaylistId = `UU${channelId.slice(2)}`;
    }

    if (!uploadsPlaylistId) return null;

    const plUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${encodeURIComponent(uploadsPlaylistId)}&maxResults=15`;
    const plRes = await fetch(plUrl, { headers, signal: AbortSignal.timeout(8000) });
    if (!plRes.ok) {
      console.warn(`[WARN] YouTube Data API v3 playlistItems gagal (HTTP ${plRes.status}), fallback ke Atom RSS.`);
      return null;
    }
    const plJson = await plRes.json();
    const entries = Array.isArray(plJson?.items) ? plJson.items : [];
    const items = [];

    for (const entry of entries) {
      const snippet = entry?.snippet || {};
      const videoId = String(snippet?.resourceId?.videoId || '').trim();
      const rawTitle = String(snippet?.title || '');
      const titleLower = rawTitle.trim().toLowerCase();
      if (!videoId || titleLower === 'private video' || titleLower === 'deleted video') continue;

      const itemChannelTitle = decodeXmlEntities(snippet?.channelTitle || channelTitle) || channelTitle;
      const thumb =
        snippet?.thumbnails?.high?.url ||
        snippet?.thumbnails?.medium?.url ||
        snippet?.thumbnails?.default?.url ||
        null;

      const item = buildItem(
        {
          rawTitle,
          rawUrl: `https://www.youtube.com/watch?v=${videoId}`,
          rawDesc: snippet?.description || '',
          rawDate: snippet?.publishedAt || '',
          source: itemChannelTitle,
          sourceUrl: feed.url,
          imageUrl: thumb,
          extraContext: itemChannelTitle,
        },
        cutoffMs
      );
      if (item) items.push(item);
    }

    console.log(`[OK] ${feed.name} (YouTube API v3): ${items.length} item relevan`);
    return {
      items,
      report: feed.id
        ? {
            source_id: feed.id,
            status: items.length > 0 ? 'ok' : 'empty',
            items_count: items.length,
            error: items.length > 0 ? null : `Tidak ada video relevan dalam ${MAX_SYNC_AGE_DAYS} hari terakhir.`,
          }
        : null,
    };
  } catch (err) {
    console.warn(`[WARN] YouTube Data API v3 fallback ke Atom RSS (${feed.name}): ${err.message}`);
    return null;
  }
}

async function fetchFeed(feed, cutoffMs) {
  try {
    const tgChannel = extractTelegramChannel(feed.url);
    if (tgChannel) {
      const { text } = await fetchText(`https://t.me/s/${tgChannel}`);
      const items = parseTelegramHtml(text, feed, cutoffMs);
      console.log(`[OK] ${feed.name} (Telegram): ${items.length} item relevan`);
      return {
        items,
        report: feed.id
          ? {
              source_id: feed.id,
              status: items.length > 0 ? 'ok' : 'empty',
              items_count: items.length,
              error: items.length > 0 ? null : 'Tidak ada pesan relevan terbaru.',
            }
          : null,
      };
    }

    const ytApiResult = await fetchYouTubeViaApi(feed, cutoffMs);
    if (ytApiResult) {
      return ytApiResult;
    }

    let targetUrl = feed.url;
    const parsedUrl = new URL(targetUrl);
    if (/(?:^|\.)youtube\.com$/i.test(parsedUrl.hostname)) {
      const chMatch = parsedUrl.pathname.match(/^\/channel\/(UC[\w-]+)/);
      if (chMatch) {
        targetUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${chMatch[1]}`;
      }
    }

    const { text, finalUrl } = await fetchText(targetUrl);
    let items = parseXmlItems(text, feed, cutoffMs);

    if (items === null) {
      const newsSitemapUrl = extractNewsSitemapFromIndex(text, finalUrl);
      if (newsSitemapUrl) {
        const smResp = await fetchText(newsSitemapUrl);
        items = parseXmlItems(smResp.text, feed, cutoffMs) || [];
      } else if (/(?:^|\.)youtube\.com$/i.test(new URL(finalUrl).hostname)) {
        const idMatch =
          text.match(/"externalId"\s*:\s*"(UC[\w-]{10,})"/) ||
          text.match(/\/channel\/(UC[\w-]{10,})/);
        let ytItems = null;
        if (idMatch) {
          try {
            const atomResp = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${idMatch[1]}`);
            ytItems = parseXmlItems(atomResp.text, feed, cutoffMs);
          } catch {
            ytItems = null;
          }
        }
        if (ytItems === null) {
          ytItems = parseYouTubeInitialData(text, feed, cutoffMs);
          const cleanPath = new URL(finalUrl).pathname.replace(/\/+$/, '');
          if ((ytItems === null || ytItems.length === 0) && !/\/(videos|streams)$/i.test(cleanPath)) {
            try {
              const vResp = await fetchText(`${new URL(finalUrl).origin}${cleanPath}/videos`);
              const retryItems = parseYouTubeInitialData(vResp.text, feed, cutoffMs);
              if (retryItems !== null) ytItems = retryItems;
            } catch {
              // keep previous ytItems result
            }
          }
        }
        items = ytItems || [];
      } else {
        const fallbackUrl = discoverFeedUrlFromHtml(text, finalUrl) || buildGoogleNewsSiteFeed(feed.url);
        const fallback = await fetchText(fallbackUrl);
        items = parseXmlItems(fallback.text, feed, cutoffMs) || [];
      }
    }

    console.log(`[OK] ${feed.name}: ${items.length} item relevan`);
    return {
      items,
      report: feed.id
        ? {
            source_id: feed.id,
            status: items.length > 0 ? 'ok' : 'empty',
            items_count: items.length,
            error: items.length > 0 ? null : `Tidak ada berita relevan dalam ${MAX_SYNC_AGE_DAYS} hari terakhir.`,
          }
        : null,
    };
  } catch (err) {
    console.warn(`[WARN] ${feed.name} gagal: ${err.message}`);
    return {
      items: [],
      report: feed.id
        ? {
            source_id: feed.id,
            status: 'failed',
            items_count: 0,
            error: String(err.message || 'Gagal mengambil sumber').slice(0, 250),
          }
        : null,
    };
  }
}

async function loadFeedsFromBackend(ingestUrl, ingestToken) {
  const configUrl = (process.env.NEWS_CONFIG_URL || '').trim() || ingestUrl.replace(/\/news\/ingest\/?$/, '/news/sync-config');
  try {
    const res = await fetch(configUrl, {
      headers: {
        Accept: 'application/json',
        'X-Sync-Token': ingestToken,
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const list = Array.isArray(json?.data) ? json.data : [];
    return list.length > 0 ? list : null;
  } catch {
    return null;
  }
}

async function loadExistingItems(cutoffMs) {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const validItems = rawItems.filter((item) => {
      const ts = item.publishedIso ? Date.parse(item.publishedIso) : 0;
      if (ts && ts < cutoffMs) return false;
      if (isNoiseTitle(item.title || '')) return false;
      if (isCrimeNews(`${item.title || ''} ${item.summary || ''}`)) return false;
      return isInScope(item.title || '', item.source || '');
    });
    return { rawItems, validItems };
  } catch {
    return { rawItems: [], validItems: [] };
  }
}

async function main() {
  const cutoffMs = Date.now() - MAX_SYNC_AGE_DAYS * 24 * 60 * 60 * 1000;
  const ingestUrl = (process.env.NEWS_INGEST_URL || '').trim();
  const ingestToken = (process.env.NEWS_INGEST_TOKEN || '').trim();

  let feeds = DEFAULT_FEEDS;
  if (ingestUrl && ingestToken) {
    const remoteFeeds = await loadFeedsFromBackend(ingestUrl, ingestToken);
    if (remoteFeeds) {
      feeds = remoteFeeds;
      console.log(`[CONFIG] Memakai ${feeds.length} sumber aktif dari backend.`);
    }
  }

  const { rawItems, validItems: existingItems } = await loadExistingItems(cutoffMs);
  const freshItems = [];
  const sourceReports = [];

  for (const feed of feeds) {
    const { items, report } = await fetchFeed(feed, cutoffMs);
    freshItems.push(...items);
    if (report) sourceReports.push(report);
    await new Promise((r) => setTimeout(r, 1200));
  }

  if (freshItems.length === 0 && existingItems.length === 0) {
    console.error('[ERROR] Tidak ada berita relevan yang berhasil diambil.');
    process.exit(1);
  }

  const existingUrls = new Set(existingItems.map((item) => normalizeUrl(item.articleUrl || item.url || '')).filter(Boolean));
  const existingTitles = new Set(existingItems.map((item) => normalizeComparisonKey(item.title || '')).filter(Boolean));
  const seenFreshUrls = new Set();
  const seenFreshTitles = new Set();
  const brandNewItems = [];
  for (const item of freshItems) {
    const urlKey = normalizeUrl(item.articleUrl || item.url || '');
    const titleKey = normalizeComparisonKey(item.title || '');
    if (!titleKey || (urlKey && (existingUrls.has(urlKey) || seenFreshUrls.has(urlKey))) || existingTitles.has(titleKey) || seenFreshTitles.has(titleKey)) {
      continue;
    }
    if (urlKey) seenFreshUrls.add(urlKey);
    seenFreshTitles.add(titleKey);
    brandNewItems.push(item);
  }

  const enrichedNewItems = await enrichDirectArticles(brandNewItems, 15);
  const aiResult = await classifyWithCloudAi(enrichedNewItems);
  const aiUsed = aiResult.used;
  if (aiUsed) {
    console.log(`[AI] Lapis 2 aktif: ${aiResult.items.length} lolos, ${aiResult.rejected} disaring.`);
  }

  const seenUrls = new Set();
  const seenTitles = new Set();
  const deduped = [];
  for (const item of [...aiResult.items, ...existingItems]) {
    const urlKey = normalizeUrl(item.articleUrl || item.url || '');
    const titleKey = normalizeComparisonKey(item.title || '');
    if (!titleKey || (urlKey && seenUrls.has(urlKey)) || seenTitles.has(titleKey)) continue;
    if (urlKey) seenUrls.add(urlKey);
    seenTitles.add(titleKey);
    deduped.push(item);
  }

  const merged = deduped
    .sort((a, b) => {
      const ta = a.publishedIso ? Date.parse(a.publishedIso) : 0;
      const tb = b.publishedIso ? Date.parse(b.publishedIso) : 0;
      if (tb !== ta) return tb - ta;
      return (b.relevanceScore || 0) - (a.relevanceScore || 0);
    })
    .slice(0, MAX_ITEMS)
    .map(({ relevanceScore, ...publicItem }) => publicItem);

  const prevSignature = JSON.stringify(rawItems.map((item) => `${item.id}:${item.category}`));
  const nextSignature = JSON.stringify(merged.map((item) => `${item.id}:${item.category}`));
  const hasChanges = rawItems.length === 0 || prevSignature !== nextSignature;

  if (hasChanges) {
    const payload = {
      updatedAt: new Date().toISOString(),
      updatedLabel:
        new Date().toLocaleString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Jakarta',
        }) + ' WIB',
      maxItems: MAX_ITEMS,
      total: merged.length,
      items: merged,
    };

    await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(
      `[DONE] Tersimpan ${merged.length} berita relevan Bangka Barat (maks ${MAX_ITEMS}, baru: ${freshItems.length})`
    );
  } else {
    console.log(`[SKIP] File lokal sama (${merged.length} berita relevan).`);
  }

  if (ingestUrl && ingestToken) {
    const itemsToPush = merged
      .map((item) => ({
        title: item.title,
        url: item.articleUrl || item.url,
        source: item.source || 'RSS',
        region: item.location || item.region || 'Bangka Barat',
        category_slug: toCategorySlug(item.category, item.title),
        summary: item.summary || null,
        image_url: item.imageUrl || null,
        published_at: item.publishedIso || null,
      }))
      .filter((item) => item.title && item.url)
      .slice(0, 250);

    const res = await fetch(ingestUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Sync-Token': ingestToken,
      },
      body: JSON.stringify({
        trigger: process.env.NEWS_SYNC_TRIGGER || 'windows-pc',
        ai_classified: aiUsed,
        items: itemsToPush,
        ...(sourceReports.length > 0 ? { source_reports: sourceReports } : {}),
      }),
    });

    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Push ingest ke ${ingestUrl} gagal (HTTP ${res.status}): ${text.slice(0, 300)}`);
    }
    console.log(`[INGEST] Berhasil push ke backend: ${text}`);
  }
}

main();
