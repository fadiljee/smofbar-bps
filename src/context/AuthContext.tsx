import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, resetCsrfState } from '../lib/api';
import { AuthTeam, AuthUser } from '../types/api';

export type AuthStatus = 'loading' | 'unauthenticated' | 'password_required' | 'authenticated';

interface AuthContextValue {
  status: AuthStatus;
  user: AuthUser | null;
  isSuperAdmin: boolean;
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
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);

  const refreshMe = useCallback(async () => {
    try {
      const res = await api<{ data: AuthUser }>('/api/me');
      setUser(res.data);
      setStatus(res.data.must_change_password ? 'password_required' : 'authenticated');
    } catch {
      setUser(null);
      setStatus('unauthenticated');
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  useEffect(() => {
    const onUnauth = () => {
      setUser(null);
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
    setUser(res.data);
    setStatus(res.data.must_change_password ? 'password_required' : 'authenticated');
    return res.data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api<void>('/api/logout', { method: 'POST' });
    } finally {
      resetCsrfState();
      setUser(null);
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

  const adminTeams = useMemo(
    () => (user?.teams ?? []).filter((t) => t.role === 'admin'),
    [user]
  );

  const isTeamLeader = adminTeams.length > 0;

  // Pemisahan tegas 3 role: hanya Ketua Tim (role === 'admin') yang mengelola konten timnya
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
