import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  AppShellSkeleton,
  BackToTopButton,
  BpsLogoBadge,
  CardGridSkeleton,
  ErrorStatePage,
  MobileMenuPopover,
  MoreMenuOverlay,
  Navbar,
  SearchModalOverlay,
} from './components';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskNotificationToast } from './components/common/TaskNotificationCenter';
import { TopProgressBar } from './components/common/TopProgressBar';
import { PortalProvider } from './context/PortalContext';
import { usePortalNavigation } from './hooks';
import {
  CHANGE_PASSWORD_PATH,
  LOGIN_PATH,
  isPublicLegalPage,
  normalizePathname,
  pageIdToPath,
  pageIdToTitle,
  pathToPageId,
  pushUrl,
} from './lib/routes';
import { PAGE_REGISTRY } from './pages';
import { PageId, PageNavigationProps } from './types';

const ChangePasswordPage = lazy(() =>
  import('./pages/auth/ChangePasswordPage').then((m) => ({ default: m.ChangePasswordPage }))
);
const LoginPage = lazy(() =>
  import('./pages/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);

function LazySubpageFallback() {
  return (
    <div className="container-smofbar py-10 min-h-[calc(100dvh-88px)] space-y-8">
      <div className="space-y-3 max-w-2xl">
        <div className="h-4 w-44 rounded-full bg-[#E6EDF5] skeleton-shimmer" />
        <div className="h-10 w-80 max-w-full rounded-xl bg-[#E6EDF5] skeleton-shimmer" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-[#EDF3FA] skeleton-shimmer" />
      </div>
      <CardGridSkeleton count={4} cols={2} pills={2} />
    </div>
  );
}

class PageErrorBoundary extends Component<
  { resetKey: string; onGoHome: () => void; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { resetKey: string; onGoHome: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Terjadi kesalahan saat memuat halaman.' };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      const handleReset = () => this.setState({ hasError: false, message: '' });
      const handleGoHome = () => {
        this.setState({ hasError: false, message: '' });
        this.props.onGoHome();
      };
      return (
        <ErrorStatePage
          code="500"
          title="Ups, halaman mengalami kendala"
          description="Terjadi gangguan sementara saat memuat tampilan ini. Coba muat ulang halaman atau kembali ke Beranda."
          detailMessage={this.state.message}
          primaryActionLabel="Coba Muat Ulang"
          onPrimaryAction={handleReset}
          secondaryActionLabel="Kembali ke Beranda"
          onSecondaryAction={handleGoHome}
          onBrandClick={handleGoHome}
          headerActionLabel="Beranda"
          onHeaderAction={handleGoHome}
          fullScreenOverlay
        />
      );
    }
    return this.props.children;
  }
}

function PublicLegalShell({
  initialPage,
  onGoToLogin,
}: {
  initialPage: PageId;
  onGoToLogin: () => void;
}) {
  const [legalPage, setLegalPage] = useState<PageId>(initialPage);

  useEffect(() => {
    document.title = pageIdToTitle(legalPage);
  }, [legalPage]);

  useEffect(() => {
    const onPopState = () => {
      const next = pathToPageId(window.location.pathname);
      if (isPublicLegalPage(next)) {
        setLegalPage(next);
      } else {
        onGoToLogin();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [onGoToLogin]);

  const handleNavigate = (page: PageId) => {
    if (isPublicLegalPage(page)) {
      setLegalPage(page);
      pushUrl(pageIdToPath(page));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onGoToLogin();
  };

  const ActiveLegal = PAGE_REGISTRY[legalPage];

  return (
    <div className="min-h-[100dvh] w-full bg-[#F4F7FB] flex flex-col overflow-x-clip">
      <header className="sticky top-0 z-40 border-b border-[#DCE5F0] bg-white/95 px-4 sm:px-6 py-3">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={onGoToLogin}
            className="flex items-center gap-2 text-left min-h-11"
          >
            <BpsLogoBadge className="h-7 w-auto shrink-0" />
            <span className="font-display font-semibold text-[#0F172A] text-[15px]">
              SMOFBAR
            </span>
          </button>
          <button
            type="button"
            onClick={onGoToLogin}
            className="btn-brand px-4 min-h-11 sm:min-h-9 text-[13px]"
          >
            Masuk ke Portal
          </button>
        </div>
      </header>

      <div className="flex-1 w-full">
        <Suspense fallback={<LazySubpageFallback />}>
          <ActiveLegal
            onNavigate={handleNavigate}
            onOpenMore={onGoToLogin}
            onOpenSearch={onGoToLogin}
            onOpenMobileMenu={onGoToLogin}
          />
        </Suspense>
      </div>
    </div>
  );
}

function AuthenticatedPortal({ intendedPath }: { intendedPath?: string | null }) {
  const { user } = useAuth();
  const initialFromIntent =
    intendedPath ? pathToPageId(intendedPath) ?? '01' : '01';
  const {
    currentPage,
    isUnknownPath,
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
  } = usePortalNavigation(initialFromIntent, Boolean(user?.can_access_admin));

  const effectivePage =
    currentPage === 'admin' && !user?.can_access_admin ? '01' : currentPage;

  const appliedIntentRef = useRef(false);

  // Sync address bar with active page (including post-login redirect).
  useEffect(() => {
    const currentPath = normalizePathname(window.location.pathname);
    if (!appliedIntentRef.current) {
      appliedIntentRef.current = true;
      if (effectivePage === 'admin' && intendedPath?.startsWith('/dashboard')) {
        pushUrl(intendedPath, true);
        return;
      }
      if (isUnknownPath) {
        return;
      }
    }
    if (isUnknownPath) return;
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
  }, [effectivePage, intendedPath, isUnknownPath]);

  useEffect(() => {
    if (isUnknownPath) {
      document.title = '404 Halaman Tidak Ditemukan | SMOFBAR BPS Bangka Barat';
    }
  }, [isUnknownPath]);

  if (isUnknownPath) {
    return (
      <PortalProvider enabled>
        <ErrorStatePage
          code="404"
          title="Ups, sepertinya kita tersesat"
          description="Halaman yang Anda cari tidak tersedia di portal SMOFBAR. Mari kembali ke halaman yang lebih familiar."
          primaryActionLabel="Kembali ke Beranda"
          onPrimaryAction={() => handleNavigate('01')}
          onBrandClick={() => handleNavigate('01')}
          headerActionLabel="Beranda"
          onHeaderAction={() => handleNavigate('01')}
        />
      </PortalProvider>
    );
  }

  const navigationProps: PageNavigationProps = {
    isMoreOpen,
    intendedPath,
    onNavigate: handleNavigate,
    onOpenMore: toggleMore,
    onOpenSearch: openSearch,
    onOpenMobileMenu: openMobileMenu,
  };

  const ActivePage = PAGE_REGISTRY[effectivePage] ?? PAGE_REGISTRY['01'];
  const showPortalNavbar = effectivePage !== 'admin';

  return (
    <PortalProvider enabled>
      {showPortalNavbar ? (
        <div className="relative min-h-[100dvh] w-full bg-[#F4F7FB] flex flex-col overflow-x-clip">
          <Navbar
            currentPage={effectivePage}
            isMoreOpen={isMoreOpen}
            onNavigate={handleNavigate}
            onOpenMore={toggleMore}
            onOpenSearch={openSearch}
            onOpenMobileMenu={openMobileMenu}
          />

          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => {
              if (!window.location.hash) {
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              }
            }}
          >
            <motion.div
              key={effectivePage}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full flex-1 flex flex-col min-h-[calc(100dvh-88px)]"
            >
              <PageErrorBoundary resetKey={effectivePage} onGoHome={() => handleNavigate('01')}>
                <Suspense fallback={<LazySubpageFallback />}>
                  <ActivePage {...navigationProps} />
                </Suspense>
              </PageErrorBoundary>
            </motion.div>
          </AnimatePresence>

          <BackToTopButton hideOnXl={effectivePage === '01'} />
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={effectivePage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <PageErrorBoundary resetKey={effectivePage} onGoHome={() => handleNavigate('01')}>
              <Suspense fallback={<AppShellSkeleton />}>
                <ActivePage {...navigationProps} />
              </Suspense>
            </PageErrorBoundary>
          </motion.div>
        </AnimatePresence>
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
        onOpenSearch={openSearch}
      />

      <TaskNotificationToast onNavigate={handleNavigate} />
    </PortalProvider>
  );
}

function AuthGate() {
  const { status } = useAuth();
  const intendedPathRef = useRef<string | null>(null);
  const wasAuthenticatedRef = useRef(false);
  const [publicLegalPage, setPublicLegalPage] = useState<PageId | null>(() => {
    if (typeof window === 'undefined') return null;
    const initial = pathToPageId(window.location.pathname);
    return isPublicLegalPage(initial) ? initial : null;
  });

  // Capture initial intended URL when user opens a protected page while signed out.
  if (
    typeof window !== 'undefined' &&
    intendedPathRef.current === null &&
    status !== 'authenticated' &&
    !wasAuthenticatedRef.current
  ) {
    const initial = normalizePathname(window.location.pathname);
    const parsed = pathToPageId(initial);
    if (
      initial !== LOGIN_PATH &&
      initial !== CHANGE_PASSWORD_PATH &&
      !isPublicLegalPage(parsed)
    ) {
      intendedPathRef.current = initial;
    }
  }

  useEffect(() => {
    if (status === 'authenticated') {
      wasAuthenticatedRef.current = true;
      setPublicLegalPage(null);
      return;
    }
    if (status === 'unauthenticated') {
      if (wasAuthenticatedRef.current) {
        intendedPathRef.current = null;
        wasAuthenticatedRef.current = false;
      }
      if (publicLegalPage) return;
      pushUrl(LOGIN_PATH, true);
      document.title = 'Masuk | SMOFBAR BPS Bangka Barat';
    } else if (status === 'password_required') {
      pushUrl(CHANGE_PASSWORD_PATH, true);
      document.title = 'Perbarui Kata Sandi | SMOFBAR BPS Bangka Barat';
    }
  }, [status, publicLegalPage]);

  useEffect(() => {
    if (status !== 'unauthenticated') return;
    const onPopState = () => {
      const next = pathToPageId(window.location.pathname);
      setPublicLegalPage(isPublicLegalPage(next) ? next : null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [status]);

  if (status === 'loading') {
    return <AppShellSkeleton />;
  }

  if (status === 'unauthenticated') {
    if (publicLegalPage) {
      return (
        <PublicLegalShell
          initialPage={publicLegalPage}
          onGoToLogin={() => {
            setPublicLegalPage(null);
            pushUrl(LOGIN_PATH);
          }}
        />
      );
    }
    return (
      <Suspense fallback={<AppShellSkeleton />}>
        <LoginPage />
      </Suspense>
    );
  }

  if (status === 'password_required') {
    return (
      <Suspense fallback={<AppShellSkeleton />}>
        <ChangePasswordPage />
      </Suspense>
    );
  }

  return <AuthenticatedPortal intendedPath={intendedPathRef.current} />;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <TopProgressBar />
        <AuthGate />
      </AuthProvider>
    </MotionConfig>
  );
}

export default App;
