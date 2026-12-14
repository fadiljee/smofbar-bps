import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { clearApiQueryCache } from '../hooks/useApiQuery';
import { api, resetCsrfState } from '../lib/api';
import { AuthTeam, AuthUser } from '../types/api';

export type AuthStatus = 'loading' | 'unauthenticated' | 'password_required' | 'authenticated';

const USER_CACHE_KEY = 'smofbar:user_cache';
const PAGE_CACHE_KEY = 'smofbar:current_page';
const ADMIN_TAB_KEY = 'smofbar:admin_tab';

function readCachedUser(): AuthUser | null {
  try {
    // Hapus cache lama dari localStorage agar PII tidak tertinggal lintas sesi browser
    localStorage.removeItem(USER_CACHE_KEY);
    const raw = sessionStorage.getItem(USER_CACHE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeCachedUser(user: AuthUser | null): void {
  try {
    localStorage.removeItem(USER_CACHE_KEY);
    if (user) {
      sessionStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
    } else {
      sessionStorage.removeItem(USER_CACHE_KEY);
      localStorage.removeItem(PAGE_CACHE_KEY);
      localStorage.removeItem(ADMIN_TAB_KEY);
    }
  } catch {
    // abaikan jika storage tidak tersedia
  }
}

interface AuthContextValue {
  status: AuthStatus;
  user: AuthUser | null;
  isSuperAdmin: boolean;
  isHead: boolean;
  adminTeams: AuthTeam[];
  isTeamLeader: boolean;
  isTeamAdmin: (teamCode: string) => boolean;
  login: (loginId: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  changePassword: (
    currentPassword: string,
    password: string,
    passwordConfirmation: string
  ) => Promise<void>;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const cached = useMemo(() => readCachedUser(), []);
  const [status, setStatus] = useState<AuthStatus>(() =>
    cached ? (cached.must_change_password ? 'password_required' : 'authenticated') : 'loading'
  );
  const [user, setUser] = useState<AuthUser | null>(cached);

  const refreshMe = useCallback(async () => {
    try {
      const res = await api<{ data: AuthUser }>('/api/me');
      setUser(res.data);
      writeCachedUser(res.data);
      setStatus(res.data.must_change_password ? 'password_required' : 'authenticated');
    } catch {
      clearApiQueryCache();
      setUser(null);
      writeCachedUser(null);
      setStatus('unauthenticated');
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  useEffect(() => {
    const onUnauth = () => {
      clearApiQueryCache();
      setUser(null);
      writeCachedUser(null);
      setStatus('unauthenticated');
    };
    const onPwdReq = () => {
      setStatus('password_required');
    };

    window.addEventListener('smofbar:unauthenticated', onUnauth);
    window.addEventListener('smofbar:password-required', onPwdReq);
    return () => {
      window.removeEventListener('smofbar:unauthenticated', onUnauth);
      window.removeEventListener('smofbar:password-required', onPwdReq);
    };
  }, []);

  const login = useCallback(async (loginId: string, password: string): Promise<AuthUser> => {
    const res = await api<{ data: AuthUser }>('/api/login', {
      method: 'POST',
      body: JSON.stringify({ login: loginId, password }),
    });
    clearApiQueryCache();
    setUser(res.data);
    writeCachedUser(res.data);
    setStatus(res.data.must_change_password ? 'password_required' : 'authenticated');
    return res.data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api<void>('/api/logout', { method: 'POST' });
    } finally {
      resetCsrfState();
      clearApiQueryCache();
      setUser(null);
      writeCachedUser(null);
      setStatus('unauthenticated');
    }
  }, []);

  const changePassword = useCallback(
    async (currentPassword: string, password: string, passwordConfirmation: string) => {
      await api<void>('/api/password', {
        method: 'PUT',
        body: JSON.stringify({
          current_password: currentPassword,
          password,
          password_confirmation: passwordConfirmation,
        }),
      });
      await refreshMe();
    },
    [refreshMe]
  );

  const isSuperAdmin = Boolean(user?.is_super_admin);
  const isHead = Boolean(user?.is_head);

  // Pemisahan tegas role: Super Admin fokus administrasi & Beranda, Kepala BPS fokus monitoring & penugasan
  const adminTeams = useMemo(
    () => (isSuperAdmin || isHead ? [] : (user?.teams ?? []).filter((t) => t.role === 'admin')),
    [user, isSuperAdmin, isHead]
  );

  const isTeamLeader = adminTeams.length > 0;

  const isTeamAdmin = useCallback(
    (teamCode: string) => adminTeams.some((t) => t.code === teamCode),
    [adminTeams]
  );

  return (
    <AuthContext.Provider
      value={{
        status,
        user,
        isSuperAdmin,
        isHead,
        adminTeams,
        isTeamLeader,
        isTeamAdmin,
        login,
        logout,
        changePassword,
        refreshMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
