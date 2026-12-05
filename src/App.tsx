import React from 'react';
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
import { LoginPage } from './pages/auth/LoginPage';
import { PageNavigationProps } from './types';

function AuthenticatedPortal() {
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
  } = usePortalNavigation('01');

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

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#0c343d] flex flex-col items-center justify-center gap-3 text-white">
        <RefreshCw aria-hidden="true" className="size-6 animate-spin text-[#facc15]" />
        <p className="font-jakarta text-[14px] text-[#c2d8dc]">Memeriksa sesi SMOFBAR...</p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <LoginPage />;
  }

  if (status === 'password_required') {
    return <ChangePasswordPage />;
  }

  return <AuthenticatedPortal />;
}

export function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}

export default App;
