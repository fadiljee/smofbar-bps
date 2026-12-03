import React from 'react';
import {
  MobileMenuPopover,
  MoreMenuOverlay,
  SearchModalOverlay,
} from './components';
import { usePortalNavigation } from './hooks';
import { PAGE_REGISTRY } from './pages';
import { PageNavigationProps } from './types';

export function App() {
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
    <>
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
    </>
  );
}

export default App;
