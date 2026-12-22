import React, { Component, Suspense, lazy, useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  AppShellSkeleton,
  BackToTopButton,
  CardGridSkeleton,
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
  normalizePathname,
  pageIdToPath,
  pathToPageId,
  pushUrl,
} from './lib/routes';
import { PAGE_REGISTRY } from './pages';
import { PageNavigationProps } from './types';

const ChangePasswordPage = lazy(() =>
  import('./pages/auth/ChangePasswordPage').then((m) => ({ default: m.ChangePasswordPage }))
);
const LoginPage = lazy(() =>
  import('./pages/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);

function LazySubpageFallback() {
  return (
    <div className="container-smofbar py-10 min-h-[calc(100vh-88px)] space-y-8">
      <div className="space-y-3 max-w-2xl">
        <div className="h-4 w-44 rounded-full bg-[#E6E6E6] skeleton-shimmer" />
        <div className="h-10 w-80 max-w-full rounded-xl bg-[#E6E6E6] skeleton-shimmer" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-[#EBEBEB] skeleton-shimmer" />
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
      return (
        <div className="container-smofbar py-16">
          <div className="card max-w-xl mx-auto p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#1C1C1C]">Halaman gagal ditampilkan</h2>
            <p className="text-sm text-[#525252]">{this.state.message}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="btn-brand"
              >
                Coba Muat Ulang
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  this.props.onGoHome();
                }}
                className="btn-white"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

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
        <div className="relative min-h-screen w-full bg-[#F5F5F5] flex flex-col overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-[6%] w-px bg-[#E6E6E6] hidden 2xl:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-[6%] w-px bg-[#E6E6E6] hidden 2xl:block"
          />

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
              className="relative z-10 w-full flex-1 flex flex-col min-h-[calc(100vh-88px)]"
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
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <Suspense fallback={<AppShellSkeleton />}>
              <ActivePage {...navigationProps} />
            </Suspense>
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
      />

      <TaskNotificationToast onNavigate={handleNavigate} />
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
    return <AppShellSkeleton />;
  }

  if (status === 'unauthenticated') {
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
