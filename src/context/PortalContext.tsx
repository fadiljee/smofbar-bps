import React, { createContext, useContext } from 'react';
import { useApiQuery } from '../hooks/useApiQuery';
import { ApiPage } from '../types/api';

interface PortalContextValue {
  pages: ApiPage[];
  loading: boolean;
  refetchPages: () => void;
}

const PortalContext = createContext<PortalContextValue>({
  pages: [],
  loading: false,
  refetchPages: () => {},
});

export function PortalProvider({
  enabled,
  children,
}: {
  enabled: boolean;
  children: React.ReactNode;
}) {
  const { data, loading, refetch } = useApiQuery<{ data: ApiPage[] }>(
    enabled ? '/api/pages' : null
  );

  return (
    <PortalContext.Provider
      value={{
        pages: data?.data ?? [],
        loading,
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
