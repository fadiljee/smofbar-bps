import React, { createContext, useCallback, useContext, useEffect } from 'react';
import { useApiQuery } from '../hooks/useApiQuery';
import { ApiActivityMySummary, ApiPage } from '../types/api';

interface PortalContextValue {
  pages: ApiPage[];
  loading: boolean;
  error: string | null;
  refetchPages: () => void;
  activitySummary: ApiActivityMySummary | null;
  activitySummaryError: string | null;
  setActivitySummary: (summary: ApiActivityMySummary | null) => void;
  refetchActivitySummary: () => void;
}

const PortalContext = createContext<PortalContextValue>({
  pages: [],
  loading: false,
  error: null,
  refetchPages: () => {},
  activitySummary: null,
  activitySummaryError: null,
  setActivitySummary: () => {},
  refetchActivitySummary: () => {},
});

export function PortalProvider({
  enabled,
  children,
}: {
  enabled: boolean;
  children: React.ReactNode;
}) {
  const { data, loading, error, refetch } = useApiQuery<{ data: ApiPage[] }>(
    enabled ? '/api/pages' : null
  );
  const summaryRes = useApiQuery<ApiActivityMySummary>(
    enabled ? '/api/activities/my-summary' : null
  );
  const [summaryOverride, setSummaryOverride] = React.useState<ApiActivityMySummary | null>(null);

  const setActivitySummary = useCallback((next: ApiActivityMySummary | null) => {
    setSummaryOverride(next);
  }, []);

  useEffect(() => {
    if (summaryRes.data) {
      setSummaryOverride(summaryRes.data);
    }
  }, [summaryRes.data]);

  useEffect(() => {
    if (!enabled) return;
    const onMutated = () => {
      refetch();
      summaryRes.refetch();
    };
    window.addEventListener('smofbar:mutated', onMutated);
    return () => window.removeEventListener('smofbar:mutated', onMutated);
  }, [enabled, refetch, summaryRes.refetch]);

  return (
    <PortalContext.Provider
      value={{
        pages: data?.data ?? [],
        loading,
        error,
        refetchPages: refetch,
        activitySummary: summaryOverride ?? summaryRes.data ?? null,
        activitySummaryError: summaryRes.error,
        setActivitySummary,
        refetchActivitySummary: summaryRes.refetch,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortalPages(): PortalContextValue {
  return useContext(PortalContext);
}
