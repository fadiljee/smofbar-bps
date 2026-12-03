import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../public/data/nerwilis-news.json');
const MAX_ITEMS = 500;

const USER_AGENT = 'SMOFBAR-NerwilisNewsBot/1.0 (+https://github.com/fadiljee/smofbar-bps)';

const FEEDS = [
  {
    name: 'Google News Ekonomi Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Bangka Barat" OR Mentok OR Muntok) (ekonomi OR timah OR pelabuhan OR sawit OR lada OR pasar OR nelayan OR inflasi OR pemkab OR pdrb)'
      ) +
      '&hl=id&gl=ID&ceid=ID:id',
    type: 'google-news',
  },
  {
    name: 'Google News Wilayah Bangka Barat',
    url:
      'https://news.google.com/rss/search?q=' +
      encodeURIComponent(
        '("Bangka Barat" OR Mentok OR Muntok OR Parittiga OR Jebus OR Kelapa OR Tempilang OR "Simpang Teritip")'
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

const BABAR_KEYWORDS = [
  'bangka barat',
  'mentok',
  'muntok',
  'parittiga',
  'jebus',
  'kelapa',
  'tempilang',
  'simpang teritip',
  'tanjungular',
  'tanjungkalian',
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

function inferCategory(title) {
  const lower = title.toLowerCase();
  if (/timah|tambang|smelter|mineral/.test(lower)) return 'Pertambangan';
  if (/lada|sawit|kebun|tani|pertanian|pangan/.test(lower)) return 'Perkebunan';
  if (/nelayan|ikan|laut|pesisir/.test(lower)) return 'Perikanan';
  if (/pelabuhan|tanjungular|tanjungkalian|kapal|logistik/.test(lower)) return 'Pelabuhan';
  if (/pasar|harga|inflasi|umkm|dagang|ekonomi|pdrb/.test(lower)) return 'Perdagangan';
  return 'Pemerintahan';
}

function inferLocation(text) {
  const lower = text.toLowerCase();
  if (lower.includes('parittiga')) return 'Parittiga';
  if (lower.includes('mentok') || lower.includes('muntok')) return 'Mentok';
  if (lower.includes('jebus')) return 'Jebus';
  if (lower.includes('kelapa')) return 'Kelapa';
  if (lower.includes('tempilang')) return 'Tempilang';
  if (lower.includes('simpang teritip')) return 'Simpang Teritip';
  if (lower.includes('bangka barat')) return 'Bangka Barat';
  return 'Bangka Belitung';
}

function scoreRelevance(title, description) {
  const t = title.toLowerCase();
  const d = description.toLowerCase();
  let score = 0;
  for (const kw of BABAR_KEYWORDS) {
    if (t.includes(kw)) score += 3;
    else if (d.includes(kw)) score += 1;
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

    const relevanceScore = scoreRelevance(title, description);
    if (feed.type === 'standard-rss' && relevanceScore < 1) continue;

    const timestamp = Number.isNaN(Date.parse(pubDate)) ? 0 : Date.parse(pubDate);

    results.push({
      id: `news-${Buffer.from(title).toString('base64url').slice(0, 16)}`,
      title,
      summary: `Berita regional ${inferLocation(title)} dari ${source}. Klik tautan untuk membaca artikel lengkap pada portal sumber.`,
      source,
      sourceDomain: extractDomain(sourceUrl),
      sourceUrl,
      articleUrl: link,
      publishedAt: formatDateId(pubDate),
      publishedIso: timestamp ? new Date(timestamp).toISOString() : null,
      category: inferCategory(title),
      location: inferLocation(`${title} ${description}`),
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
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/xml, text/xml' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseRssItems(xml, feed);
    console.log(`[OK] ${feed.name}: ${items.length} item`);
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
    return Array.isArray(parsed.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

async function main() {
  const existingItems = await loadExistingItems();
  const freshItems = [];

  for (const feed of FEEDS) {
    const items = await fetchFeed(feed);
    freshItems.push(...items);
    // Jeda 1.2 detik antar host sesuai etika crawling
    await new Promise((r) => setTimeout(r, 1200));
  }

  if (freshItems.length === 0 && existingItems.length === 0) {
    console.error('[ERROR] Tidak ada berita yang berhasil diambil. File lama dipertahankan.');
    process.exit(1);
  }

  // Gabungkan berita baru + arsip lama, dedup berdasarkan judul ternormalisasi (berita baru diprioritaskan)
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

  const prevSignature = JSON.stringify(existingItems.map((item) => item.id));
  const nextSignature = JSON.stringify(merged.map((item) => item.id));
  if (existingItems.length > 0 && prevSignature === nextSignature) {
    console.log(`[SKIP] Tidak ada berita baru (${merged.length} berita tetap sama); file tidak diubah.`);
    return;
  }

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
    `[DONE] Tersimpan ${merged.length} berita (maks ${MAX_ITEMS}, baru: ${freshItems.length}) ke ${OUTPUT_PATH}`
  );
}

main();
