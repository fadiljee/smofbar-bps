import { useCallback, useEffect, useState } from 'react';
import { api, extractErrorMessage } from '../lib/api';

interface UseApiQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// Stale-while-revalidate cache in memory so switching pages renders without layout jump.
const queryCache = new Map<string, unknown>();

export function useApiQuery<T>(path: string | null): UseApiQueryResult<T> {
  const [data, setData] = useState<T | null>(() =>
    path && queryCache.has(path) ? (queryCache.get(path) as T) : null
  );
  const [loading, setLoading] = useState<boolean>(() =>
    Boolean(path && !queryCache.has(path))
  );
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const hasCached = queryCache.has(path);
    if (hasCached) {
      setData(queryCache.get(path) as T);
      setLoading(false);
    } else {
      setLoading(true);
    }
    setError(null);

    api<T>(path)
      .then((res) => {
        queryCache.set(path, res);
        if (!cancelled) setData(res);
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
  }, [path, tick]);

  return { data, loading, error, refetch };
}
