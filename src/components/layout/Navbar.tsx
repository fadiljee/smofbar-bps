import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRightStartOnRectangleIcon as LogOut,
  Bars3Icon as Menu,
  ChevronDownIcon as ChevronDown,
  MagnifyingGlassIcon as Search,
  ShieldCheckIcon as Shield,
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import { usePortalPages } from '../../context/PortalContext';
import { prefetchPageData, useApiQuery } from '../../hooks';
import { MORE_PAGE_IDS, PAGES_META, PRIMARY_NAV_ITEMS } from '../../data/portalData';
import { ApiActivityMySummary, NavItem, PageId } from '../../types';
import { BpsLogoBadge } from '../common/VisualAssets';
import { ProfileModal } from '../common/ProfileModal';
import { ConfirmDialog } from '../ui/confirm-dialog';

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

      <div className="flex w-full max-w-[1360px] items-center justify-between gap-3 rounded-full bg-white/92 backdrop-blur-xl px-3.5 py-2 shadow-[0_8px_28px_-8px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-black/6">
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
                    ? 'font-semibold text-[#0A6E61]'
                    : 'font-medium text-[#595959] hover:text-[#1C1C1C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="smofbar-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#DDF1EC]/75 -z-10"
                  />
                )}
                <span className="relative z-10">{nav.label}</span>
                {nav.id === '15' && activeAssignmentCount > 0 && (
                  <span
                    aria-label={`${activeAssignmentCount} penugasan aktif`}
                    className="relative z-10 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#B91C1C] text-white text-[10.5px] font-bold tabular-nums leading-none"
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
            className={`h-9 rounded-full px-3 text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'text-[#1C1C1C] font-semibold'
                : 'text-[#595959] hover:text-[#1C1C1C] font-medium'
            }`}
            data-node-id="1:22"
          >
            <span>Lainnya</span>
            <span className="text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-full bg-[#F0F0F0] text-[#3D3D3D] leading-none">
              {MORE_PAGE_IDS.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 transition-transform duration-200 ${
                isMoreOpen ? 'rotate-180 text-[#0A6E61]' : 'rotate-0 opacity-75'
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
            className="bg-[#F5F5F5] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61] cursor-pointer size-11 sm:size-9 rounded-full flex items-center justify-center transition-colors duration-150 shrink-0"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
          </button>

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`min-h-11 sm:min-h-9 rounded-full px-4 text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition duration-150 ${
                currentPage === 'admin'
                  ? 'bg-[#DDF1EC] text-[#0A6E61]'
                  : 'bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] text-white ring-1 ring-white/30 shadow-[0_8px_18px_-6px_rgba(8,94,83,0.42),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-3px_0_rgba(5,48,42,0.28)] hover:brightness-105 active:translate-y-px'
              }`}
              title="Buka Dashboard Panel"
            >
              <Shield aria-hidden="true" className="size-3.5 shrink-0" />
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
                className="flex items-center gap-2 rounded-full bg-[#F5F5F5] hover:bg-[#DDF1EC] text-[#1C1C1C] hover:text-[#0A6E61] pl-1 pr-1 sm:pr-3 min-h-11 sm:min-h-9 cursor-pointer transition-colors shrink-0 ring-1 ring-black/6"
              >
                <span className="size-8 sm:size-7 rounded-full overflow-hidden bg-[#DDF1EC] text-[#0A6E61] font-bold text-[11px] flex items-center justify-center shrink-0">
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
            className="xl:hidden bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] text-white font-semibold text-[13px] px-4 min-h-11 sm:min-h-9 rounded-full ring-1 ring-white/30 shadow-[0_8px_18px_-6px_rgba(8,94,83,0.42),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-3px_0_rgba(5,48,42,0.28)] hover:brightness-105 active:translate-y-px cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition"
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
