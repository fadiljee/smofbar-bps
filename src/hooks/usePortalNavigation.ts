import { useCallback, useEffect, useState } from 'react';
import { pageIdToPath, pathToPageId, pushUrl } from '../lib/routes';
import { runViewTransition } from '../lib/viewTransition';
import { PageId } from '../types';

const PAGE_STORAGE_KEY = 'smofbar:current_page';

function readInitialPage(fallback: PageId): PageId {
  if (typeof window !== 'undefined') {
    const fromUrl = pathToPageId(window.location.pathname);
    if (fromUrl) return fromUrl;
  }
  try {
    const saved = localStorage.getItem(PAGE_STORAGE_KEY) as PageId | null;
    return saved || fallback;
  } catch {
    return fallback;
  }
}

export function usePortalNavigation(initialPage: PageId = '01') {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    initialPage !== '01' ? initialPage : readInitialPage(initialPage)
  );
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
      if (page === currentPage) {
        closeAllOverlays();
        if (anchor) {
          requestAnimationFrame(() => {
            const el = document.getElementById(anchor);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      runViewTransition(() => {
        setCurrentPage(page);
        closeAllOverlays();
      });
      try {
        localStorage.setItem(PAGE_STORAGE_KEY, page);
      } catch {
        // abaikan jika storage tidak tersedia
      }
      pushUrl(pageIdToPath(page));

      if (anchor) {
        requestAnimationFrame(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [currentPage, closeAllOverlays]
  );

  // Sinkronkan tombol Back / Forward browser dengan state halaman
  useEffect(() => {
    const onPopState = () => {
      const fromUrl = pathToPageId(window.location.pathname);
      if (fromUrl) {
        runViewTransition(() => {
          setCurrentPage(fromUrl);
          closeAllOverlays();
        });
        try {
          localStorage.setItem(PAGE_STORAGE_KEY, fromUrl);
        } catch {
          // abaikan
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [closeAllOverlays]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (currentPage === '01' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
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
  }, [currentPage, closeAllOverlays]);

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
