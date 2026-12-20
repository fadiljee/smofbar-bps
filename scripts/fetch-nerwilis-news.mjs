import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../public/data/nerwilis-news.json');
const MAX_ITEMS = 500;

const USER_AGENT = 'SMOFBAR-NerwilisNewsBot/1.0 (+https://github.com/fadiljee/smofbar-bps)';

// Semua query dijangkarkan ke entitas geografis Bangka Barat agar bebas false positive
const FEEDS = [
  {
    name: 'Google News Ekonomi Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (ekonomi OR timah OR pelabuhan OR sawit OR lada OR pasar OR nelayan OR inflasi OR pemkab OR pdrb OR umkm OR pertanian OR pariwisata)'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Wilayah Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" OR "Muntok" OR "Parittiga" OR "Simpang Teritip" OR "Tanjungular" OR "Tanjungkalian"'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Kecamatan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Mentok" OR "Jebus" OR "Kelapa" OR "Tempilang") ("Bangka Barat" OR "Bangka Belitung" OR "Babel")'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Portal Regional & Nasional Babel',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (site:bangka.tribunnews.com OR site:belitung.tribunnews.com OR site:rri.co.id OR site:babelpos.id OR site:metrotvnews.com OR site:jawapos.com OR site:liputan6.com OR site:voi.id OR site:goodnewsfromindonesia.id OR site:inews.id)'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Sosial & Kesejahteraan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '"Bangka Barat" (stunting OR kemiskinan OR bansos OR pengangguran OR ketenagakerjaan OR pendidikan OR sekolah OR kesehatan OR puskesmas OR rsud OR kependudukan OR "dana desa" OR dinsos)'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Desa & Pendidikan Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Bangka Barat" OR "Muntok" OR "Parittiga" OR "Jebus" OR "Kelapa" OR "Tempilang") (podes OR "potensi desa" OR posyandu OR beasiswa OR "tenaga kerja" OR umk OR dukcapil OR disabilitas)'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Mongabay Bangka Belitung',
    url: 'https://mongabay.co.id/location/bangka-belitung/feed/',
    type: 'standard-rss',
  },
];

// Kata kunci spesifik Bangka Barat yang tidak ambigu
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
  /\bpolsek\s+(mentok|jebus|kelapa|tempilang)\b/i,
  /\bpasar\s+(mentok|parittiga|kelapa|jebus|tempilang)\b/i,
  /\brutan\s+mentok\b/i,
  /\bkabupaten\s+bangka\s+barat\b/i,
];

// Kata kecamatan yang butuh pasangan konteks Bangka / Babel agar tidak ambigu
const CONTEXTUAL_KECAMATAN_PATTERNS = [
  /\bmentok\b/i,
  /\bjebus\b/i,
  /\btempilang\b/i,
];

const BABEL_CONTEXT_PATTERNS = [
  /\bbangka\b/i,
  /\bbabel\b/i,
  /\bbabar\b/i,
  /\blada putih\b/i,
  /\bpt timah\b/i,
];

// Pola di luar cakupan wilayah (diabaikan kecuali menyebut "bangka barat" secara eksplisit)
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

function decodeXmlEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTagValue(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXmlEntities(match[1]) : '';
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
  const hasExplicitBangkaBarat = /\bbangka barat\b|\bbangkabarat\b/i.test(combined);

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

function inferCategory(title) {
  const lower = title.toLowerCase();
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
  if (/\b(pelabuhan|tanjung\s?ular|tanjung\s?kalian|kapal|logistik|pasar|harga|inflasi|umkm|dagang|ekonomi|pdrb)\b/.test(lower)) return 'Ekonomi';
  return 'Pemerintahan';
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
  if (/\bkecamatan kelapa\b|\bpolsek kelapa\b|\bpasar kelapa\b/.test(lower)) return 'Kelapa';
  if (/\bmentok\b|\bmuntok\b|\btanjung\s?ular\b|\btanjung\s?kalian\b/.test(lower)) return 'Mentok';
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

function parseRssItems(xmlText, feed) {
  const itemMatches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const results = [];

  for (const block of itemMatches.slice(0, 50)) {
    const rawTitle = getTagValue(block, 'title');
    const link = getTagValue(block, 'link');
    const pubDate = getTagValue(block, 'pubDate');
    const description = getTagValue(block, 'description');

    if (!rawTitle || !link) continue;

    let source = feed.name;
    let sourceUrl = link;
    let title = rawTitle;

    if (feed.type === 'google-news') {
      const src = getSourceTag(block);
      source = src.name || 'Google News';
      sourceUrl = src.url || 'https://news.google.com';
      title = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim();
    } else {
      source = 'Mongabay Indonesia';
      sourceUrl = 'https://mongabay.co.id';
    }

    if (!isInScope(title, `${description} ${source}`)) continue;

    const location = inferLocation(`${title} ${description}`);
    const relevanceScore = scoreRelevance(title, description);
    const timestamp = Number.isNaN(Date.parse(pubDate)) ? 0 : Date.parse(pubDate);

    results.push({
      id: `news-${Buffer.from(title).toString('base64url').slice(0, 16)}`,
      title,
      summary: `Berita regional ${location} dari ${source}. Klik tautan untuk membaca artikel lengkap pada portal sumber.`,
      source,
      sourceDomain: extractDomain(sourceUrl),
      sourceUrl,
      articleUrl: link,
      publishedAt: formatDateId(pubDate),
      publishedIso: timestamp ? new Date(timestamp).toISOString() : null,
      category: inferCategory(title),
      location,
      relevanceScore,
    });
  }

  return results;
}

async function fetchFeed(feed) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(feed.url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseRssItems(xml, feed);
    console.log(`[OK] ${feed.name}: ${items.length} item relevan`);
    return items;
  } catch (err) {
    console.warn(`[WARN] ${feed.name} gagal: ${err.message}`);
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function loadExistingItems() {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const validItems = rawItems.filter((item) => isInScope(item.title || '', item.source || ''));
    return { rawItems, validItems };
  } catch {
    return { rawItems: [], validItems: [] };
  }
}

async function main() {
  const { rawItems, validItems: existingItems } = await loadExistingItems();
  const freshItems = [];

  for (const feed of FEEDS) {
    const items = await fetchFeed(feed);
    freshItems.push(...items);
    // Jeda 1.2 detik antar host sesuai etika crawling
    await new Promise((r) => setTimeout(r, 1200));
  }

  if (freshItems.length === 0 && existingItems.length === 0) {
    console.error('[ERROR] Tidak ada berita relevan yang berhasil diambil. File lama dipertahankan.');
    process.exit(1);
  }

  // Gabungkan berita baru + arsip lama yang valid, dedup berdasarkan judul ternormalisasi
  const dedupMap = new Map();
  for (const item of [...freshItems, ...existingItems]) {
    const key = (item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    if (key && !dedupMap.has(key)) {
      dedupMap.set(key, item);
    }
  }

  const merged = Array.from(dedupMap.values())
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

  // Push ke Backend Laravel cPanel jika NEWS_INGEST_URL & NEWS_INGEST_TOKEN dikonfigurasi
  const ingestUrl = (process.env.NEWS_INGEST_URL || '').trim();
  const ingestToken = (process.env.NEWS_INGEST_TOKEN || '').trim();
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
        trigger: process.env.NEWS_SYNC_TRIGGER || 'windows-sync',
        items: itemsToPush,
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
