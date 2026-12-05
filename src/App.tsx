import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  MobileMenuPopover,
  MoreMenuOverlay,
  SearchModalOverlay,
} from './components';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PortalProvider } from './context/PortalContext';
import { usePortalNavigation } from './hooks';
import { PAGE_REGISTRY } from './pages';
import { ChangePasswordPage } from './pages/auth/ChangePasswordPage';
import { DashboardLoginPage } from './pages/auth/DashboardLoginPage';
import { LoginPage } from './pages/auth/LoginPage';
import { PageId, PageNavigationProps } from './types';

function AuthenticatedPortal({ initialPage = '01' }: { initialPage?: PageId }) {
  const { user } = useAuth();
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
  } = usePortalNavigation(initialPage);

  if (currentPage === 'dashboard-login' || (currentPage === 'admin' && !user?.can_access_admin)) {
    return (
      <DashboardLoginPage
        onSuccess={() => handleNavigate('admin')}
        onBack={() => handleNavigate('01')}
      />
    );
  }

  const navigationProps: PageNavigationProps = {
    isMoreOpen,
    onNavigate: handleNavigate,
    onOpenMore: toggleMore,
    onOpenSearch: openSearch,
    onOpenMobileMenu: openMobileMenu,
  };

  const ActivePage = PAGE_REGISTRY[currentPage] ?? PAGE_REGISTRY['01'];

  return (
    <PortalProvider enabled>
      <ActivePage {...navigationProps} />

      <MoreMenuOverlay
        isOpen={isMoreOpen}
        currentPage={currentPage}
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
        currentPage={currentPage}
        onClose={closeMobileMenu}
        onNavigate={handleNavigate}
      />
    </PortalProvider>
  );
}

function AuthGate() {
  const { status } = useAuth();
  const [loginMode, setLoginMode] = useState<'portal' | 'dashboard'>('portal');
  const [postLoginPage, setPostLoginPage] = useState<PageId>('01');

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3 text-slate-700">
        <RefreshCw aria-hidden="true" className="size-6 animate-spin text-slate-900" />
        <p className="font-jakarta text-sm">Memeriksa sesi SMOFBAR...</p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    if (loginMode === 'dashboard') {
      return (
        <DashboardLoginPage
          onSuccess={() => setPostLoginPage('admin')}
          onBack={() => setLoginMode('portal')}
        />
      );
    }

    return (
      <LoginPage
        onSwitchToDashboardLogin={() => {
          setPostLoginPage('admin');
          setLoginMode('dashboard');
        }}
      />
    );
  }

  if (status === 'password_required') {
    return <ChangePasswordPage />;
  }

  return <AuthenticatedPortal initialPage={postLoginPage} />;
}

export function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}

export default App;
