export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(
  /\/+$/,
  ''
);

let csrfReady = false;
let activeRequests = 0;
const loadingListeners = new Set<(count: number) => void>();

function notifyLoadingListeners(): void {
  for (const listener of loadingListeners) {
    listener(activeRequests);
  }
}

export function subscribeApiLoading(listener: (activeCount: number) => void): () => void {
  loadingListeners.add(listener);
  listener(activeRequests);
  return () => {
    loadingListeners.delete(listener);
  };
}

function readXsrfToken(): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}

export function resetCsrfState(): void {
  csrfReady = false;
}

export interface ApiErrorPayload {
  message?: string;
  code?: string;
  errors?: Record<string, string[]>;
  status?: number;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase();
  activeRequests += 1;
  notifyLoadingListeners();

  try {
    const fetchCsrfCookie = async () => {
      await fetch(`${API_BASE_URL}/sanctum/csrf-cookie`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      csrfReady = true;
    };

    const isFormData = init.body instanceof FormData;
    const executeFetch = async () => {
      const xsrf = readXsrfToken();
      const headers: Record<string, string> = {
        Accept: 'application/json',
        ...(xsrf ? { 'X-XSRF-TOKEN': xsrf } : {}),
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...((init.headers as Record<string, string>) ?? {}),
      };

      return fetch(`${API_BASE_URL}${path}`, {
        ...init,
        cache: init.cache ?? 'no-store',
        credentials: 'include',
        headers,
      });
    };

    if (method !== 'GET' && method !== 'HEAD' && !csrfReady) {
      await fetchCsrfCookie();
    }

    let res = await executeFetch();

    // Auto-recover once when session/XSRF token expires in an idle tab.
    if (res.status === 419 && method !== 'GET' && method !== 'HEAD') {
      csrfReady = false;
      await fetchCsrfCookie();
      res = await executeFetch();
    }

    if (res.status === 401 && path !== '/api/login') {
      window.dispatchEvent(new Event('smofbar:unauthenticated'));
    }

    if (res.status === 423) {
      const body = (await res.clone().json().catch(() => ({}))) as ApiErrorPayload;
      if (body?.code === 'password_change_required') {
        window.dispatchEvent(new Event('smofbar:password-required'));
      }
    }

    if (!res.ok) {
      const errBody = (await res.json().catch(() => ({ message: res.statusText }))) as ApiErrorPayload;
      throw { ...errBody, status: res.status };
    }

    if (method !== 'GET' && method !== 'HEAD') {
      window.dispatchEvent(new Event('smofbar:mutated'));
    }

    if (res.status === 204) {
      return undefined as T;
    }

    return res.json() as Promise<T>;
  } finally {
    activeRequests = Math.max(0, activeRequests - 1);
    notifyLoadingListeners();
  }
}

export function extractErrorMessage(err: unknown, fallback = 'Terjadi kesalahan saat memuat data.'): string {
  if (!err || typeof err !== 'object') return fallback;
  const payload = err as ApiErrorPayload;
  if (payload.errors) {
    const firstKey = Object.keys(payload.errors)[0];
    if (firstKey && payload.errors[firstKey]?.[0]) {
      return payload.errors[firstKey][0];
    }
  }
  return payload.message || fallback;
}
