import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHANGE_PASSWORD_PATH,
  LOGIN_PATH,
  normalizePathname,
  pageIdToPath,
  pageIdToTitle,
  pathToPageId,
  pushUrl,
} from '../lib/routes';
import { PageId } from '../types';

const PAGE_STORAGE_KEY = 'smofbar:current_page';

function readInitialPage(fallback: PageId): PageId {
  if (typeof window !== 'undefined') {
    const fromUrl = pathToPageId(window.location.pathname);
    if (fromUrl) return fromUrl;
  }
  try {
    const saved = localStorage.getItem(PAGE_STORAGE_KEY) as PageId | null;
    if (saved && pageIdToPath(saved)) return saved;
  } catch {
    return fallback;
  }
  return fallback;
}

function isUnknownInitialPath(): boolean {
  if (typeof window === 'undefined') return false;
  const clean = normalizePathname(window.location.pathname);
  if (clean === '/' || clean === LOGIN_PATH || clean === CHANGE_PASSWORD_PATH) return false;
  return pathToPageId(clean) === null;
}

function scrollToAnchorWhenReady(anchor: string): () => void {
  let cancelled = false;
  let attempts = 0;
  const maxAttempts = 40;
  const tryScroll = () => {
    if (cancelled) return;
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    attempts += 1;
    if (attempts < maxAttempts) {
      window.requestAnimationFrame(tryScroll);
    }
  };
  window.requestAnimationFrame(tryScroll);
  return () => {
    cancelled = true;
  };
}

export function usePortalNavigation(initialPage: PageId = '01', canAccessAdmin = true) {
  const resolveAllowed = useCallback(
    (page: PageId): PageId => (page === 'admin' && !canAccessAdmin ? '01' : page),
    [canAccessAdmin]
  );

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    const initial = initialPage !== '01' ? initialPage : readInitialPage(initialPage);
    return initial === 'admin' && !canAccessAdmin ? '01' : initial;
  });
  const [isUnknownPath, setIsUnknownPath] = useState<boolean>(() => isUnknownInitialPath());
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cancelAnchorScrollRef = useRef<(() => void) | null>(null);

  const closeAllOverlays = useCallback(() => {
    setIsMoreOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, anchor?: string) => {
      cancelAnchorScrollRef.current?.();
      cancelAnchorScrollRef.current = null;
      setIsUnknownPath(false);

      const targetPath = anchor ? `${pageIdToPath(page)}#${anchor}` : pageIdToPath(page);

      if (page === currentPage) {
        closeAllOverlays();
        pushUrl(targetPath, true);
        if (anchor) {
          cancelAnchorScrollRef.current = scrollToAnchorWhenReady(anchor);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      setCurrentPage(page);
      closeAllOverlays();
      try {
        localStorage.setItem(PAGE_STORAGE_KEY, page);
      } catch {
        // Storage unavailable in restricted browser contexts.
      }
      pushUrl(targetPath);

      if (anchor) {
        cancelAnchorScrollRef.current = scrollToAnchorWhenReady(anchor);
      }
    },
    [currentPage, closeAllOverlays]
  );

  useEffect(() => {
    if (currentPage === 'admin' && !canAccessAdmin) {
      setCurrentPage('01');
    }
  }, [currentPage, canAccessAdmin]);

  useEffect(() => {
    if (!isUnknownPath && currentPage !== 'admin') {
      document.title = pageIdToTitle(currentPage);
    }
  }, [currentPage, isUnknownPath]);

  useEffect(() => {
    const onPopState = () => {
      const clean = normalizePathname(window.location.pathname);
      if (clean === LOGIN_PATH || clean === CHANGE_PASSWORD_PATH) {
        setIsUnknownPath(false);
        setCurrentPage('01');
        closeAllOverlays();
        pushUrl('/', true);
        return;
      }
      const fromUrl = pathToPageId(window.location.pathname);
      if (fromUrl) {
        const resolved = resolveAllowed(fromUrl);
        setIsUnknownPath(false);
        setCurrentPage(resolved);
        closeAllOverlays();
        if (resolved !== fromUrl) {
          pushUrl(pageIdToPath(resolved), true);
        }
        try {
          localStorage.setItem(PAGE_STORAGE_KEY, resolved);
        } catch {
          // Storage unavailable.
        }
        const hash = window.location.hash.replace(/^#/, '');
        if (hash) {
          cancelAnchorScrollRef.current?.();
          cancelAnchorScrollRef.current = scrollToAnchorWhenReady(hash);
        }
      } else {
        setIsUnknownPath(true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      cancelAnchorScrollRef.current?.();
    };
  }, [closeAllOverlays, resolveAllowed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (currentPage !== 'admin' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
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
    isUnknownPath,
    dismissUnknownPath: () => setIsUnknownPath(false),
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
