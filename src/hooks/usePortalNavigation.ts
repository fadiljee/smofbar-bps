import { useCallback, useEffect, useState } from 'react';
import { PageId } from '../types';

export function usePortalNavigation(initialPage: PageId = '01') {
  const [currentPage, setCurrentPage] = useState<PageId>(initialPage);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeAllOverlays = useCallback(() => {
    setIsMoreOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, anchor?: string) => {
      setCurrentPage(page);
      closeAllOverlays();

      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [closeAllOverlays]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsMoreOpen(false);
        setIsMobileMenuOpen(false);
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        closeAllOverlays();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllOverlays]);

  return {
    currentPage,
    isMoreOpen,
    isSearchOpen,
    isMobileMenuOpen,
    handleNavigate,
    toggleMore: () => setIsMoreOpen((v) => !v),
    closeMore: () => setIsMoreOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    openMobileMenu: () => setIsMobileMenuOpen(true),
    closeMobileMenu: () => setIsMobileMenuOpen(false),
  };
}
