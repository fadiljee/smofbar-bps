import React, { useEffect, useState } from 'react';
import {
  ArrowRightStartOnRectangleIcon as LogOut,
  Bars3Icon as Menu,
  ChevronDownIcon as ChevronDown,
  MagnifyingGlassIcon as Search,
  ShieldCheckIcon as Shield,
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import { MORE_PAGE_IDS, PAGES_META, PRIMARY_NAV_ITEMS } from '../../data/portalData';
import { PageId } from '../../types';
import { BpsLogoBadge } from '../common/VisualAssets';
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
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const currentMeta = PAGES_META[currentPage];
  const isMorePage = MORE_PAGE_IDS.includes(currentPage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`bg-[#F6F3EE]/95 backdrop-blur-sm sticky top-0 z-40 w-full transition-colors duration-150 ${
        scrolled ? 'border-b border-[#E4E1DA]' : 'border-b border-transparent'
      }`}
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#141414] text-white font-jakarta font-semibold text-[13px] px-4 py-2.5 rounded-full"
      >
        Lewati ke konten utama
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2.5 cursor-pointer text-left group shrink-0 min-h-[44px]"
          data-node-id="1:5"
        >
          <BpsLogoBadge className="h-[36px] sm:h-[40px] w-auto shrink-0" />
          <div className="bg-[#E4E1DA] h-[20px] w-px hidden sm:block" aria-hidden="true" />
          <div className="flex flex-col gap-[1px] items-start leading-tight">
            <span className="font-jakarta font-semibold text-[#141414] text-[14px] tracking-[-0.02em] whitespace-nowrap">
              SMOFBAR
            </span>
            <span className="font-jakarta font-normal text-[#6A6A64] text-[10.5px] whitespace-nowrap hidden sm:inline">
              BPS Kab. Bangka Barat
            </span>
          </div>
        </button>

        <nav
          aria-label="Utama"
          className="hidden xl:flex items-center justify-center gap-1 min-w-0"
          data-node-id="1:11"
        >
          {PRIMARY_NAV_ITEMS.map((nav) => {
            const active = currentPage === nav.id;
            return (
              <button
                type="button"
                key={nav.id}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(nav.id)}
                className={`h-[36px] rounded-[var(--radius-pill)] px-3.5 font-jakarta text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center ${
                  active
                    ? 'bg-[#EBFA9C] font-semibold text-[#141414]'
                    : 'bg-transparent hover:bg-white font-medium text-[#6A6A64] hover:text-[#141414]'
                }`}
              >
                <span>{nav.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenMore}
            aria-expanded={isMoreOpen}
            title={isMorePage && currentMeta ? `Aktif: ${currentMeta.shortTitle}` : 'Menu Lainnya'}
            className={`h-[36px] rounded-[var(--radius-pill)] px-3.5 border font-jakarta text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'bg-[#141414] border-[#141414] text-white font-medium'
                : 'bg-white hover:border-[#141414] border-[#E4E1DA] text-[#141414] font-medium'
            }`}
            data-node-id="1:22"
          >
            <span>Lainnya</span>
            <span
              className={`font-fira text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none tabular-nums ${
                isMorePage || isMoreOpen
                  ? 'bg-[#D4F53C] text-[#141414]'
                  : 'bg-[#F6F3EE] text-[#6A6A64]'
              }`}
            >
              {MORE_PAGE_IDS.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 transition-transform duration-200 ease-out ${
                isMoreOpen ? 'rotate-180 text-[#D4F53C]' : 'rotate-0 opacity-75'
              }`}
            />
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari di SMOFBAR (Ctrl+K)"
            title="Cari di SMOFBAR (Ctrl+K)"
            className="bg-white hover:border-[#141414] border border-[#E4E1DA] cursor-pointer size-[40px] rounded-full flex items-center justify-center transition-colors duration-150 shrink-0"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-4 text-[#141414] shrink-0" />
          </button>

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`h-[40px] rounded-[var(--radius-pill)] px-4 font-jakarta text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                currentPage === 'admin'
                  ? 'bg-[#D4F53C] text-[#141414]'
                  : 'bg-[#141414] hover:bg-[#2B2B2B] text-white'
              }`}
              title="Buka Dashboard Panel"
            >
              <Shield aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          )}

          {user && (
            <button
              type="button"
              onClick={() => setConfirmLogoutOpen(true)}
              title={`Keluar (${user.name})`}
              aria-label="Keluar dari SMOFBAR"
              className="bg-white hover:bg-red-50 border border-[#E4E1DA] hover:border-red-300 size-[40px] rounded-full text-[#6A6A64] hover:text-red-700 flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden bg-[#141414] hover:bg-[#2B2B2B] text-white font-jakarta font-medium text-[12.5px] px-4 h-[40px] rounded-[var(--radius-pill)] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-colors duration-150"
          >
            <Menu aria-hidden="true" className="size-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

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
