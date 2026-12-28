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
        '"Bangka Barat" (site:bangka.tribunnews.com OR site:belitung.tribunnews.com OR site:rri.co.id OR site:babelpos.id OR site:metrotvnews.com OR site:jawapos.com OR site:liputan6.com OR site:voi.id OR site:goodnewsfromindonesia.id OR site:inews.id) when:7d -kriminal -polres -ditangkap'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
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
  'tidak bernyawa',
  'tewas mengenaskan',
];

const NOISE_TITLE_PATTERNS = [
  /^photo(?:s)?\s+by\b/i,
  /^reel\s+by\b/i,
  /^video\s+by\b/i,
  /^(bps\s+kabupaten\s+bangka\s+barat|diskominfo\s+bangka\s+barat|pemkab\s+bangka\s+barat)$/i,
  /^halo\s+sobat\b/i,
  /\bmengucapkan\s+selamat\s+(merayakan\s+hari|hari\s+raya|tahun\s+baru|natal|idul\s*fitri|idul\s*adha)\b/i,
];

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

function buildItem({ rawTitle, rawUrl, rawDesc, rawDate, source, sourceUrl }, cutoffMs) {
  const title = cleanTitle(rawTitle, source);
  const articleUrl = normalizeUrl(rawUrl);
  if (!title || !articleUrl || isNoiseTitle(title)) return null;

  const summary = cleanSummary(rawDesc, title, source);
  if (isCrimeNews(`${title} ${summary || ''}`)) return null;
  if (!isInScope(title, `${summary || ''} ${source}`)) return null;

  const parsedMs = rawDate ? Date.parse(rawDate) : Date.now();
  const timestamp = Number.isNaN(parsedMs) ? Date.now() : parsedMs;
  if (timestamp < cutoffMs) return null;

  const location = inferLocation(`${title} ${summary || ''}`);
  return {
    id: `news-${Buffer.from(title).toString('base64url').slice(0, 16)}`,
    title,
    summary,
    source: source || 'RSS',
    sourceDomain: extractDomain(sourceUrl || articleUrl),
    sourceUrl: sourceUrl || articleUrl,
    articleUrl,
    publishedAt: formatDateId(new Date(timestamp).toISOString()),
    publishedIso: new Date(timestamp).toISOString(),
    category: inferCategory(`${title} ${summary || ''}`),
    location,
    relevanceScore: scoreRelevance(title, summary || ''),
  };
}

function parseXmlItems(xmlText, feed, cutoffMs) {
  const results = [];

  if (/<item\b/i.test(xmlText)) {
    const matches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
    for (const block of matches.slice(0, 60)) {
      const src = getSourceTag(block);
      const isGoogle = feed.url.includes('news.google.com');
      const item = buildItem(
        {
          rawTitle: getTagValue(block, 'title'),
          rawUrl: getTagValue(block, 'link'),
          rawDesc: getTagValue(block, 'description'),
          rawDate: getTagValue(block, 'pubDate'),
          source: isGoogle ? src.name || 'Google News' : feed.name,
          sourceUrl: isGoogle ? src.url || 'https://news.google.com' : feed.url,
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
        },
        cutoffMs
      );
      if (item) results.push(item);
    }
    return results;
  }

  return null;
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
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { text: await res.text(), finalUrl: res.url || url };
  } finally {
    clearTimeout(timeout);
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
      let fallbackUrl = null;
      if (/(?:^|\.)youtube\.com$/i.test(new URL(finalUrl).hostname)) {
        const idMatch =
          text.match(/"externalId"\s*:\s*"(UC[\w-]{10,})"/) ||
          text.match(/\/channel\/(UC[\w-]{10,})/);
        fallbackUrl = idMatch
          ? `https://www.youtube.com/feeds/videos.xml?channel_id=${idMatch[1]}`
          : buildGoogleNewsSiteFeed(feed.url);
      } else {
        fallbackUrl = discoverFeedUrlFromHtml(text, finalUrl) || buildGoogleNewsSiteFeed(feed.url);
      }

      const fallback = await fetchText(fallbackUrl);
      items = parseXmlItems(fallback.text, feed, cutoffMs) || [];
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

  const seenUrls = new Set();
  const seenTitles = new Set();
  const deduped = [];
  for (const item of [...freshItems, ...existingItems]) {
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
