import { PageId } from '../types';

export const LOGIN_PATH = '/login';
export const CHANGE_PASSWORD_PATH = '/ganti-password';
export const DASHBOARD_BASE_PATH = '/dashboard';

export const PUBLIC_LEGAL_PAGES: PageId[] = ['privacy', 'terms', 'data-deletion'];

export const PAGE_TO_PATH: Record<PageId, string> = {
  '01': '/',
  '02': '/subbagian-umum',
  '03': '/manajemen-sdm',
  '04': '/statistik-sosial',
  '05': '/statistik-produksi',
  '06': '/statistik-distribusi',
  '07': '/nerwilis',
  '08': '/pti',
  '09': '/lapangan-mitra',
  '10': '/pembinaan-sektoral',
  '11': '/reformasi-birokrasi',
  '12': '/tim-humas',
  '13': '/inovasi',
  '14': '/analisis-evaluasi',
  '15': '/aktivitas',
  admin: DASHBOARD_BASE_PATH,
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
  'data-deletion': '/data-deletion',
};

const PAGE_TITLES: Record<PageId, string> = {
  '01': 'Beranda',
  '02': 'Subbagian Umum',
  '03': 'Manajemen SDM',
  '04': 'Statistik Sosial',
  '05': 'Statistik Produksi',
  '06': 'Statistik Distribusi',
  '07': 'Nerwilis',
  '08': 'PTI (Pengolahan & TI)',
  '09': 'Manajemen Lapangan & Mitra',
  '10': 'Pembinaan Statistik Sektoral',
  '11': 'Reformasi Birokrasi & ZI',
  '12': 'Tim Humas',
  '13': 'Inovasi',
  '14': 'Analisis Evaluasi',
  '15': 'Aktivitas & Penugasan',
  admin: 'Dashboard Admin',
  privacy: 'Kebijakan Privasi',
  terms: 'Syarat & Ketentuan',
  'data-deletion': 'Permohonan Hapus Data',
};

export function pageIdToTitle(page: PageId, subLabel?: string): string {
  const base = PAGE_TITLES[page] ?? 'SMOFBAR';
  if (subLabel) {
    return `${subLabel} | ${base} | SMOFBAR`;
  }
  return `${base} | SMOFBAR BPS Bangka Barat`;
}

export function isPublicLegalPage(page: PageId | null): page is PageId {
  return page !== null && PUBLIC_LEGAL_PAGES.includes(page);
}

const PATH_TO_PAGE: Record<string, PageId> = Object.entries(PAGE_TO_PATH).reduce(
  (acc, [pageId, path]) => {
    acc[path] = pageId as PageId;
    return acc;
  },
  {} as Record<string, PageId>
);

export function getAppBasePath(): string {
  const raw = (import.meta.env.BASE_URL || '/').trim();
  if (!raw || raw === '/') return '';
  return raw.replace(/\/+$/, '');
}

export function withBasePath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = getAppBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!base) return normalized;
  if (normalized === '/') return `${base}/`;
  if (normalized === base || normalized.startsWith(`${base}/`)) return normalized;
  return `${base}${normalized}`;
}

export function normalizePathname(pathname: string): string {
  let clean = pathname.split('?')[0].split('#')[0];
  const base = getAppBasePath();
  if (base && (clean === base || clean.startsWith(`${base}/`))) {
    clean = clean.slice(base.length) || '/';
  }
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

export function pathToPageId(pathname: string): PageId | null {
  const normalized = normalizePathname(pathname);
  if (normalized === DASHBOARD_BASE_PATH || normalized.startsWith(`${DASHBOARD_BASE_PATH}/`)) {
    return 'admin';
  }
  return PATH_TO_PAGE[normalized] ?? null;
}

export function pageIdToPath(page: PageId): string {
  return PAGE_TO_PATH[page] ?? '/';
}

export function adminTabToPath(tabId: string): string {
  if (tabId === 'overview') {
    return DASHBOARD_BASE_PATH;
  }
  if (tabId.startsWith('team:')) {
    return `${DASHBOARD_BASE_PATH}/tim/${tabId.slice(5)}`;
  }
  if (tabId.startsWith('mod:')) {
    return `${DASHBOARD_BASE_PATH}/modul/${tabId.slice(4)}`;
  }
  return `${DASHBOARD_BASE_PATH}/${tabId}`;
}

export function pathToAdminTab(pathname: string): string | null {
  const normalized = normalizePathname(pathname);
  if (normalized === DASHBOARD_BASE_PATH) return 'overview';
  if (!normalized.startsWith(`${DASHBOARD_BASE_PATH}/`)) return null;
  const sub = normalized.slice(DASHBOARD_BASE_PATH.length + 1);
  if (sub.startsWith('tim/')) {
    const code = sub.slice(4);
    return code ? `team:${code}` : null;
  }
  if (sub.startsWith('modul/')) {
    const mod = sub.slice(6);
    return mod ? `mod:${mod}` : null;
  }
  return sub || null;
}

export function pushUrl(path: string, replace = false): void {
  if (typeof window === 'undefined') return;
  const hashIdx = path.indexOf('#');
  const hash = hashIdx >= 0 ? path.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? path.slice(0, hashIdx) : path;
  const queryIdx = withoutHash.indexOf('?');
  const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : '';
  const rawPathname = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  const target = normalizePathname(rawPathname);
  const current = normalizePathname(window.location.pathname);
  const preserveSuffix = !query && !hash && target === current ? `${window.location.search}${window.location.hash}` : `${query}${hash}`;
  const browserTarget = `${withBasePath(target)}${preserveSuffix}`;
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (currentFull === browserTarget) return;
  if (replace) {
    window.history.replaceState({}, '', browserTarget);
  } else {
    window.history.pushState({}, '', browserTarget);
  }
}
