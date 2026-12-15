import React, { createContext, useContext, useEffect } from 'react';
import { useApiQuery } from '../hooks/useApiQuery';
import { ApiPage } from '../types/api';

interface PortalContextValue {
  pages: ApiPage[];
  loading: boolean;
  error: string | null;
  refetchPages: () => void;
}

const PortalContext = createContext<PortalContextValue>({
  pages: [],
  loading: false,
  error: null,
  refetchPages: () => {},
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

  useEffect(() => {
    if (!enabled) return;
    const onMutated = () => refetch();
    window.addEventListener('smofbar:mutated', onMutated);
    return () => window.removeEventListener('smofbar:mutated', onMutated);
  }, [enabled, refetch]);

  return (
    <PortalContext.Provider
      value={{
        pages: data?.data ?? [],
        loading,
        error,
        refetchPages: refetch,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortalPages(): PortalContextValue {
  return useContext(PortalContext);
}
