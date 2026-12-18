import { PageId } from '../types';

export const LOGIN_PATH = '/login';
export const CHANGE_PASSWORD_PATH = '/ganti-password';
export const DASHBOARD_BASE_PATH = '/dashboard';

export const PAGE_TO_PATH: Record<PageId, string> = {
  '00': '/peta-situs',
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
  M1: '/preview/mobile-beranda',
  M2: '/preview/mobile-subbagian-umum',
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
  'data-deletion': '/data-deletion',
};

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

/**
 * Konversi admin tab ID (mis. 'users', 'team:umum', 'mod:news') ke path URL /dashboard/...
 */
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

/**
 * Parse path URL /dashboard/... menjadi admin tab ID (atau null jika tidak cocok).
 */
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
  const target = normalizePathname(path);
  const current = normalizePathname(window.location.pathname);
  const browserTarget = withBasePath(target);
  if (target === current && window.location.pathname === browserTarget) return;
  if (replace) {
    window.history.replaceState({}, '', browserTarget);
  } else {
    window.history.pushState({}, '', browserTarget);
  }
}
