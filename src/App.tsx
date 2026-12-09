import React, { useEffect, useRef } from 'react';
import { ArrowPathIcon as RefreshCw } from '@heroicons/react/24/outline';
import {
  MobileMenuPopover,
  MoreMenuOverlay,
  Navbar,
  SearchModalOverlay,
} from './components';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PortalProvider } from './context/PortalContext';
import { usePortalNavigation } from './hooks';
import {
  CHANGE_PASSWORD_PATH,
  LOGIN_PATH,
  normalizePathname,
  pageIdToPath,
  pathToPageId,
  pushUrl,
} from './lib/routes';
import { PAGE_REGISTRY } from './pages';
import { ChangePasswordPage } from './pages/auth/ChangePasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { PageNavigationProps } from './types';

function AuthenticatedPortal({ intendedPath }: { intendedPath?: string | null }) {
  const { user } = useAuth();
  const initialFromIntent =
    intendedPath ? pathToPageId(intendedPath) ?? '01' : '01';
  const {
    currentPage,
    isMoreOpen,
    isSearchOpen,
    isMobileMenuOpen,
    handleNavigate,
    toggleMore,
    closeMore,
    openSearch,
    closeSearch,
    openMobileMenu,
    closeMobileMenu,
  } = usePortalNavigation(initialFromIntent);

  const effectivePage =
    currentPage === 'admin' && !user?.can_access_admin ? '01' : currentPage;

  const appliedIntentRef = useRef(false);

  // Pastikan address bar selalu cocok dengan halaman aktif (termasuk setelah login)
  useEffect(() => {
    const currentPath = normalizePathname(window.location.pathname);
    if (!appliedIntentRef.current) {
      appliedIntentRef.current = true;
      if (effectivePage === 'admin' && intendedPath?.startsWith('/dashboard')) {
        pushUrl(intendedPath, true);
        return;
      }
    }
    if (effectivePage === 'admin') {
      if (!currentPath.startsWith('/dashboard')) {
        pushUrl('/dashboard', true);
      }
      return;
    }
    const expected = pageIdToPath(effectivePage);
    if (currentPath !== expected) {
      pushUrl(expected, true);
    }
  }, [effectivePage, intendedPath]);

  const navigationProps: PageNavigationProps = {
    isMoreOpen,
    onNavigate: handleNavigate,
    onOpenMore: toggleMore,
    onOpenSearch: openSearch,
    onOpenMobileMenu: openMobileMenu,
  };

  const ActivePage = PAGE_REGISTRY[effectivePage] ?? PAGE_REGISTRY['01'];
  const showPortalNavbar = !['admin', '00', 'M1', 'M2'].includes(effectivePage);

  return (
    <PortalProvider enabled>
      {showPortalNavbar ? (
        <div className="min-h-screen bg-[#EBEBEB] p-2 sm:p-5">
          <div className="relative mx-auto max-w-[1240px] min-h-[calc(100vh-40px)] overflow-x-clip rounded-[28px] sm:rounded-[40px] border-[4px] sm:border-[6px] border-white bg-[#F5F5F5] shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] flex flex-col">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[12%] w-px bg-[#E6E6E6] hidden lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-[12%] w-px bg-[#E6E6E6] hidden lg:block"
            />

            <Navbar
              currentPage={effectivePage}
              isMoreOpen={isMoreOpen}
              onNavigate={handleNavigate}
              onOpenMore={toggleMore}
              onOpenSearch={openSearch}
              onOpenMobileMenu={openMobileMenu}
            />

            <div key={effectivePage} className="page-enter relative z-10 w-full flex-1 flex flex-col">
              <ActivePage {...navigationProps} />
            </div>
          </div>
        </div>
      ) : (
        <div key={effectivePage} className="page-enter w-full">
          <ActivePage {...navigationProps} />
        </div>
      )}

      <MoreMenuOverlay
        isOpen={isMoreOpen}
        currentPage={effectivePage}
        onClose={closeMore}
        onNavigate={handleNavigate}
      />

      <SearchModalOverlay
        isOpen={isSearchOpen}
        onClose={closeSearch}
        onNavigate={handleNavigate}
      />

      <MobileMenuPopover
        isOpen={isMobileMenuOpen}
        currentPage={effectivePage}
        onClose={closeMobileMenu}
        onNavigate={handleNavigate}
      />
    </PortalProvider>
  );
}

function AuthGate() {
  const { status } = useAuth();
  const intendedPathRef = useRef<string | null>(null);

  // Simpan URL tujuan jika user membuka halaman tertentu saat belum login
  if (
    typeof window !== 'undefined' &&
    intendedPathRef.current === null &&
    status !== 'authenticated'
  ) {
    const initial = normalizePathname(window.location.pathname);
    if (initial !== LOGIN_PATH && initial !== CHANGE_PASSWORD_PATH) {
      intendedPathRef.current = initial;
    }
  }

  useEffect(() => {
    if (status === 'unauthenticated') {
      pushUrl(LOGIN_PATH, true);
    } else if (status === 'password_required') {
      pushUrl(CHANGE_PASSWORD_PATH, true);
    }
  }, [status]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#EBEBEB] flex flex-col items-center justify-center gap-3 text-[#3D3D3D]">
        <RefreshCw aria-hidden="true" className="size-6 animate-spin text-[#0F9D8A]" />
        <p className="font-jakarta text-sm">Memeriksa sesi SMOFBAR...</p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <LoginPage />;
  }

  if (status === 'password_required') {
    return <ChangePasswordPage />;
  }

  return <AuthenticatedPortal intendedPath={intendedPathRef.current} />;
}

export function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}

export default App;
