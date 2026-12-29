import { useCallback, useEffect, useRef, useState } from 'react';
import { api, extractErrorMessage } from '../lib/api';

interface UseApiQueryOptions {
  /** Durasi data dianggap masih segar sebelum revalidate ke server (default: 20 detik). */
  staleTimeMs?: number;
}

interface UseApiQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

interface CacheEntry {
  data: unknown;
  timestamp: number;
}

const DEFAULT_STALE_TIME_MS = 20_000;
const MAX_CACHE_ENTRIES = 100;

// Stale-while-revalidate cache in memory with TTL, LRU cap, and in-flight request deduplication.
const queryCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<unknown>>();
let cacheGeneration = 0;

function setCacheEntry(path: string, data: unknown): void {
  if (queryCache.has(path)) {
    queryCache.delete(path);
  }
  queryCache.set(path, { data, timestamp: Date.now() });

  if (queryCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = queryCache.keys().next().value;
    if (oldestKey !== undefined) {
      queryCache.delete(oldestKey);
    }
  }
}

export function clearApiQueryCache(): void {
  cacheGeneration += 1;
  queryCache.clear();
  inFlightRequests.clear();
}

if (typeof window !== 'undefined') {
  window.addEventListener('smofbar:mutated', clearApiQueryCache);
}

export function prefetchApiQuery(path: string | null, staleTimeMs = DEFAULT_STALE_TIME_MS): void {
  if (!path) return;
  const cached = queryCache.get(path);
  if (cached && Date.now() - cached.timestamp < staleTimeMs) return;
  if (inFlightRequests.has(path)) return;

  const reqGen = cacheGeneration;
  const req = api<unknown>(path);
  inFlightRequests.set(path, req);
  req
    .then((res) => {
      if (reqGen === cacheGeneration) {
        setCacheEntry(path, res);
      }
    })
    .catch(() => {
      // Abaikan error prefetch di background
    })
    .finally(() => {
      if (inFlightRequests.get(path) === req) {
        inFlightRequests.delete(path);
      }
    });
}

const PAGE_ID_PREFETCH_PATH: Record<string, string> = {
  '02': '/api/pages/subbagian-umum',
  '03': '/api/pages/manajemen-sdm',
  '04': '/api/pages/statistik-sosial',
  '05': '/api/production/pillars',
  '06': '/api/pages/statistik-distribusi',
  '07': '/api/pages/nerwilis',
  '08': '/api/pages/pti',
  '09': '/api/pages/manajemen-lapangan-dan-mitra',
  '10': '/api/pages/pembinaan-sektoral',
  '11': '/api/pages/reformasi-birokrasi',
  '12': '/api/pages/humas',
  '13': '/api/innovations',
  '14': '/api/evaluations/periods',
};

export function prefetchPageData(pageId: string): void {
  prefetchApiQuery(PAGE_ID_PREFETCH_PATH[pageId] ?? null);
}

export function useApiQuery<T>(
  path: string | null,
  options?: UseApiQueryOptions
): UseApiQueryResult<T> {
  const staleTimeMs = options?.staleTimeMs ?? DEFAULT_STALE_TIME_MS;

  const [data, setData] = useState<T | null>(() => {
    if (!path) return null;
    const entry = queryCache.get(path);
    return entry ? (entry.data as T) : null;
  });
  const [loading, setLoading] = useState<boolean>(() =>
    Boolean(path && !queryCache.has(path))
  );
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const forceNextRef = useRef(false);
  const prevPathRef = useRef<string | null>(path);

  const refetch = useCallback(() => {
    forceNextRef.current = true;
    setTick((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!path) {
      prevPathRef.current = null;
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const pathChanged = prevPathRef.current !== path;
    prevPathRef.current = path;
    const isForced = forceNextRef.current;
    forceNextRef.current = false;

    let cancelled = false;
    const cached = queryCache.get(path);
    const hasCached = cached !== undefined;

    if (hasCached) {
      setData(cached.data as T);
      setLoading(false);
      setError(null);

      // Masih segar dan bukan manual refetch -> tidak perlu hit server ulang
      if (!isForced && Date.now() - cached.timestamp < staleTimeMs) {
        return;
      }
    } else {
      if (pathChanged) {
        setData(null);
      }
      setLoading(true);
      setError(null);
    }

    const reqGen = cacheGeneration;
    let requestPromise: Promise<T>;
    if (!isForced && inFlightRequests.has(path)) {
      requestPromise = inFlightRequests.get(path) as Promise<T>;
    } else {
      requestPromise = api<T>(path);
      inFlightRequests.set(path, requestPromise);
      requestPromise.finally(() => {
        if (inFlightRequests.get(path) === requestPromise) {
          inFlightRequests.delete(path);
        }
      });
    }

    requestPromise
      .then((res) => {
        if (reqGen === cacheGeneration) {
          setCacheEntry(path, res);
        }
        if (!cancelled) {
          setData(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled && !hasCached) setError(extractErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [path, tick, staleTimeMs]);

  return { data, loading, error, refetch };
}
