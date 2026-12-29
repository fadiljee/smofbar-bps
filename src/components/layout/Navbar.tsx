import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePortalPages } from '../../context/PortalContext';
import { prefetchPageData } from '../../hooks';
import { MORE_PAGE_IDS, PAGES_META, PRIMARY_NAV_ITEMS } from '../../data/portalData';
import { NavItem, PageId } from '../../types';
import { BpsLogoBadge } from '../common/VisualAssets';
import { ProfileModal } from '../common/ProfileModal';
import { NavbarNotificationBell } from '../common/TaskNotificationCenter';
import { UserAvatarMenu } from '../common/UserAvatarMenu';
import { ConfirmDialog } from '../ui/confirm-dialog';

interface NavbarProps {
  currentPage: PageId;
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

const SLUG_TO_PAGE_ID: Record<string, PageId> = {
  beranda: '01',
  'subbagian-umum': '02',
  'manajemen-sdm': '03',
  'statistik-sosial': '04',
  'statistik-produksi': '05',
  'statistik-distribusi': '06',
  nerwilis: '07',
  pti: '08',
  'manajemen-lapangan-dan-mitra': '09',
  'pembinaan-sektoral': '10',
  'reformasi-birokrasi': '11',
  humas: '12',
  inovasi: '13',
  'analisis-evaluasi': '14',
  aktivitas: '15',
};

export function Navbar({
  currentPage,
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
}: NavbarProps) {
  const { user, logout } = useAuth();
  const { pages: portalPages, activitySummary } = usePortalPages();
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileTab, setProfileTab] = useState<'profile' | 'password'>('profile');
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const activeAssignmentCount = activitySummary?.active_count ?? 0;

  const primaryNavItems = useMemo<NavItem[]>(() => {
    if (portalPages.length === 0) return PRIMARY_NAV_ITEMS;
    const pinned: NavItem[] = [
      { id: '01', label: 'Beranda' },
      { id: '15', label: 'Aktivitas' },
    ];
    const dynamicPrimary = portalPages
      .filter((p) => !p.in_more_menu && p.slug !== 'beranda' && p.slug !== 'aktivitas' && Boolean(SLUG_TO_PAGE_ID[p.slug]))
      .toSorted((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((p) => ({
        id: SLUG_TO_PAGE_ID[p.slug],
        label: p.title,
      }));
    return [...pinned, ...dynamicPrimary];
  }, [portalPages]);

  const morePageIds = useMemo<PageId[]>(() => {
    if (portalPages.length === 0) return MORE_PAGE_IDS;
    const inovasiInPrimary = portalPages.some((p) => p.slug === 'inovasi' && !p.in_more_menu);
    const ids = portalPages
      .filter((p) => p.in_more_menu && Boolean(SLUG_TO_PAGE_ID[p.slug]))
      .map((p) => SLUG_TO_PAGE_ID[p.slug]);
    if (!inovasiInPrimary && !ids.includes('13')) ids.push('13');
    return ids;
  }, [portalPages]);

  const currentMeta = PAGES_META[currentPage];
  const isMorePage = morePageIds.includes(currentPage);

  return (
    <header className="sticky top-2 sm:top-3 z-40 flex justify-center px-3 sm:px-6 pt-[max(0.5rem,env(safe-area-inset-top,0px))] w-full">
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#0F172A] text-white font-semibold text-[13px] px-4 py-2.5 rounded-xl shadow-sm"
      >
        Lewati ke konten utama
      </a>

      <div className="navbar-glass-shell flex w-full max-w-[1360px] items-center justify-between gap-2 sm:gap-3 rounded-full px-3 sm:px-3.5 py-2">
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2 pl-1 pr-1.5 text-left shrink-0 min-h-11 sm:min-h-9 rounded-full"
        >
          <BpsLogoBadge className="h-6 sm:h-7 w-auto shrink-0" />
          <span className="font-display font-semibold text-[#0F172A] text-[14px] sm:text-[15px] whitespace-nowrap">
            SMOFBAR
          </span>
        </button>

        <nav aria-label="Navigasi utama" className="hidden xl:flex items-center justify-center gap-1 min-w-0">
          {primaryNavItems.map((nav) => {
            const active = currentPage === nav.id;
            return (
              <button
                type="button"
                key={nav.id}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(nav.id)}
                onMouseEnter={() => prefetchPageData(nav.id)}
                onFocus={() => prefetchPageData(nav.id)}
                className={`relative h-9 rounded-full px-3.5 text-[13px] whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5 ${
                  active
                    ? 'font-semibold text-[#0A58CA]'
                    : 'font-medium text-[#526075] hover:text-[#0F172A]'
                }`}
              >
                {active && !isMoreOpen && (
                  <motion.span
                    layoutId="smofbar-nav-active-pill"
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="nav-active-pill absolute inset-0 rounded-full -z-10"
                  />
                )}
                <span className="relative z-10">{nav.label}</span>
                {nav.id === '15' && activeAssignmentCount > 0 && (
                  <span
                    aria-label={`${activeAssignmentCount} penugasan aktif`}
                    className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#C81E1E] text-white text-[12px] font-semibold tabular-nums leading-none ring-2 ring-white"
                  >
                    {activeAssignmentCount > 99 ? '99+' : activeAssignmentCount}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenMore}
            aria-expanded={isMoreOpen}
            aria-label={isMorePage && currentMeta ? `Lainnya, aktif ${currentMeta.shortTitle}` : 'Menu lainnya'}
            className={`relative h-9 rounded-full px-3 text-[13px] whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'text-[#0A58CA] font-semibold'
                : 'text-[#526075] hover:text-[#0F172A] font-medium'
            }`}
          >
            {(isMorePage || isMoreOpen) && (
              <motion.span
                layoutId="smofbar-nav-active-pill"
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="nav-active-pill absolute inset-0 rounded-full -z-10"
              />
            )}
            <span className="relative z-10">Lainnya</span>
            <span
              className={`relative z-10 text-[12px] font-semibold tabular-nums px-1.5 py-0.5 rounded-full leading-none ${
                isMorePage || isMoreOpen
                  ? 'bg-white text-[#0A58CA]'
                  : 'bg-[#EDF3FA] text-[#334155]'
              }`}
            >
              {morePageIds.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`relative z-10 size-3.5 transition-transform duration-150 ${
                isMoreOpen ? 'rotate-180 text-[#0A58CA]' : 'rotate-0 text-[#526075]'
              }`}
            />
          </button>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari di SMOFBAR (Ctrl+K)"
            className="hidden sm:flex bg-[#F4F7FB] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] size-9 rounded-full items-center justify-center transition-colors duration-150 shrink-0 border border-[#DCE5F0]"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
          </button>

          {user && (
            <NavbarNotificationBell
              summary={activitySummary}
              onNavigate={onNavigate}
            />
          )}

          {user && (
            <UserAvatarMenu
              user={user}
              variant="navbar"
              activeAssignmentCount={activeAssignmentCount}
              onNavigate={onNavigate}
              onOpenProfile={(tab) => {
                setProfileTab(tab);
                setProfileOpen(true);
              }}
              onRequestLogout={() => setConfirmLogoutOpen(true)}
            />
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden btn-brand rounded-full px-3.5 min-h-11 sm:min-h-9 whitespace-nowrap gap-1.5"
          >
            <Menu aria-hidden="true" className="size-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <ProfileModal
        open={profileOpen}
        initialTab={profileTab}
        onClose={() => setProfileOpen(false)}
      />

      <ConfirmDialog
        open={confirmLogoutOpen}
        title="Keluar dari SMOFBAR?"
        description={`Sesi aktif akun ${user?.name || 'Anda'} akan diakhiri dan Anda perlu login kembali untuk mengakses portal.`}
        confirmLabel="Ya, Keluar"
        cancelLabel="Batal"
        variant="destructive"
        loading={loggingOut}
        onCancel={() => setConfirmLogoutOpen(false)}
        onConfirm={async () => {
          setLoggingOut(true);
          try {
            await logout();
          } finally {
            setLoggingOut(false);
            setConfirmLogoutOpen(false);
          }
        }}
      />
    </header>
  );
}
