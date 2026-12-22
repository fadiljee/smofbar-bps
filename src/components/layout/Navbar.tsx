import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  LogOut,
  Menu,
  ChevronDown,
  Search,
  LayoutDashboard as DashboardIcon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePortalPages } from '../../context/PortalContext';
import { prefetchPageData, useApiQuery } from '../../hooks';
import { MORE_PAGE_IDS, PAGES_META, PRIMARY_NAV_ITEMS } from '../../data/portalData';
import { ApiActivityMySummary, NavItem, PageId } from '../../types';
import { BpsLogoBadge } from '../common/VisualAssets';
import { ProfileModal } from '../common/ProfileModal';
import { NavbarNotificationBell } from '../common/TaskNotificationCenter';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { ModeToggle } from '../ui/mode-toggle';

interface NavbarProps {
  currentPage: PageId;
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Navbar({
  currentPage,
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
}: NavbarProps) {
  const { user, logout } = useAuth();
  const { pages: portalPages } = usePortalPages();
  const [profileOpen, setProfileOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const userInitials = (user?.name || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
  const activitySummaryRes = useApiQuery<ApiActivityMySummary>(
    user ? '/api/activities/my-summary' : null
  );
  const activeAssignmentCount = activitySummaryRes.data?.active_count ?? 0;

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

  const primaryNavItems = useMemo<NavItem[]>(() => {
    if (portalPages.length === 0) return PRIMARY_NAV_ITEMS;
    const pinned: NavItem[] = [
      { id: '01', label: 'Beranda' },
      { id: '15', label: 'Aktivitas' },
    ];
    const dynamicPrimary = portalPages
      .filter((p) => !p.in_more_menu && p.slug !== 'beranda' && p.slug !== 'aktivitas' && Boolean(SLUG_TO_PAGE_ID[p.slug]))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((p) => ({
        id: SLUG_TO_PAGE_ID[p.slug],
        label: p.title,
      }));
    return [...pinned, ...dynamicPrimary];
  }, [portalPages]);

  const morePageIds = useMemo<PageId[]>(() => {
    if (portalPages.length === 0) return MORE_PAGE_IDS;
    const ids = portalPages
      .filter((p) => p.in_more_menu && Boolean(SLUG_TO_PAGE_ID[p.slug]))
      .map((p) => SLUG_TO_PAGE_ID[p.slug]);
    if (!ids.includes('13')) ids.push('13');
    return ids;
  }, [portalPages]);

  const currentMeta = PAGES_META[currentPage];
  const isMorePage = morePageIds.includes(currentPage);

  return (
    <header
      className="sticky top-2 sm:top-3 z-40 flex justify-center px-3 sm:px-6 pt-2 sm:pt-3 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#1C1C1C] text-white font-semibold text-[13px] px-4 py-2.5 rounded-full shadow-sm"
      >
        Lewati ke konten utama
      </a>

      <div className="flex w-full max-w-[1360px] items-center justify-between gap-3 rounded-full bg-white/74 dark:bg-[#0D1628]/84 backdrop-blur-2xl backdrop-saturate-150 px-3.5 py-2 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(147,197,253,0.28)] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(125,211,252,0.08)] ring-1 ring-white/85 dark:ring-white/12">
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2 pl-1.5 pr-2 cursor-pointer text-left shrink-0 min-h-[40px]"
          data-node-id="1:5"
        >
          <BpsLogoBadge className="h-7 w-auto shrink-0" />
          <span className="font-display font-bold text-[#1C1C1C] text-[15px] tracking-[-0.02em] whitespace-nowrap">
            SMOFBAR
          </span>
        </button>

        <nav
          aria-label="Utama"
          className="hidden xl:flex items-center justify-center gap-1 min-w-0"
          data-node-id="1:11"
        >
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
                className={`relative h-9 rounded-full px-3.5 text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
                  active
                    ? 'font-semibold text-[#0A58CA] dark:text-[#7DD3FC]'
                    : 'font-medium text-[#526075] hover:text-[#0F172A]'
                }`}
              >
                {active && !isMoreOpen && (
                  <motion.span
                    layoutId="smofbar-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="nav-active-pill absolute inset-0 rounded-full -z-10"
                  />
                )}
                <span className="relative z-10">{nav.label}</span>
                {nav.id === '15' && activeAssignmentCount > 0 && (
                  <span
                    aria-label={`${activeAssignmentCount} penugasan aktif`}
                    className="absolute -top-1 -right-1 z-20 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-b from-[#FF453A] to-[#FF2D20] text-white text-[10.5px] font-semibold tabular-nums leading-none ring-2 ring-white shadow-[0_2px_6px_rgba(255,59,48,0.45)]"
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
            title={isMorePage && currentMeta ? `Aktif: ${currentMeta.shortTitle}` : 'Menu Lainnya'}
            className={`relative h-9 rounded-full px-3 text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'text-[#0A58CA] dark:text-[#7DD3FC] font-semibold'
                : 'text-[#526075] hover:text-[#0F172A] font-medium'
            }`}
            data-node-id="1:22"
          >
            {(isMorePage || isMoreOpen) && (
              <motion.span
                layoutId="smofbar-nav-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="nav-active-pill absolute inset-0 rounded-full -z-10"
              />
            )}
            <span className="relative z-10">Lainnya</span>
            <span
              className={`relative z-10 text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-full leading-none ${
                isMorePage || isMoreOpen
                  ? 'bg-white/80 dark:bg-white/15 text-[#0A58CA] dark:text-[#7DD3FC]'
                  : 'bg-[#F0F0F0] text-[#3D3D3D]'
              }`}
            >
              {MORE_PAGE_IDS.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`relative z-10 size-3.5 transition-transform duration-200 ${
                isMoreOpen ? 'rotate-180 text-[#0A58CA] dark:text-[#7DD3FC]' : 'rotate-0 opacity-75'
              }`}
            />
          </button>
        </nav>

        <div className="flex items-center gap-1.5 shrink-0" data-node-id="1:24">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari di SMOFBAR (Ctrl+K)"
            title="Cari di SMOFBAR (Ctrl+K)"
            className="bg-[#F4F7FB] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] cursor-pointer size-11 sm:size-9 rounded-full flex items-center justify-center transition-colors duration-150 shrink-0"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
          </button>

          <ModeToggle />

          {user && (
            <NavbarNotificationBell
              summary={activitySummaryRes.data}
              onNavigate={onNavigate}
            />
          )}

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`min-h-11 sm:min-h-9 rounded-full px-3.5 text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-[filter,color,transform,box-shadow] duration-150 ${
                currentPage === 'admin'
                  ? 'btn-mint rounded-full min-h-11 sm:min-h-9 px-3.5'
                  : 'btn-brand rounded-full min-h-11 sm:min-h-9 px-3.5'
              }`}
              title="Buka Dashboard Panel"
            >
              <DashboardIcon aria-hidden="true" className="size-4 shrink-0" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          )}

          {user && (
            <>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                title={`Profil (${user.name})`}
                aria-label="Buka profil akun"
                className="flex items-center gap-2 rounded-full bg-[#F4F7FB] hover:bg-[#E8F3FF] text-[#0F172A] hover:text-[#0A58CA] pl-1 pr-1 sm:pr-3 min-h-11 sm:min-h-9 cursor-pointer transition-colors shrink-0 ring-1 ring-black/6"
              >
                <span className="size-8 sm:size-7 rounded-full overflow-hidden bg-[#E8F3FF] text-[#0A58CA] font-bold text-[11px] flex items-center justify-center shrink-0">
                  {user.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    userInitials
                  )}
                </span>
                <span className="hidden md:inline text-[12.5px] font-semibold max-w-[110px] truncate">
                  Profil
                </span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmLogoutOpen(true)}
                title={`Keluar (${user.name})`}
                aria-label="Keluar dari SMOFBAR"
                className="bg-[#F5F5F5] hover:bg-[#FDE8E8] size-11 sm:size-9 rounded-full text-[#3D3D3D] hover:text-[#B91C1C] flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <LogOut aria-hidden="true" className="size-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden btn-brand px-4 min-h-11 sm:min-h-9 rounded-full cursor-pointer whitespace-nowrap gap-1.5"
          >
            <Menu aria-hidden="true" className="size-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />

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
