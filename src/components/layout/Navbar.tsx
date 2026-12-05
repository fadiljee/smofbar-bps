import React, { useState } from 'react';
import { ChevronDown, LogOut, Menu, Search, Shield } from 'lucide-react';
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
  const currentMeta = PAGES_META[currentPage];
  const isMorePage = MORE_PAGE_IDS.includes(currentPage);

  return (
    <header
      className="bg-[#0c343d] border-b border-[#1b4d59] sticky top-0 z-40 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#facc15] text-[#0c343d] font-jakarta font-bold text-[13px] px-4 py-2.5 rounded-[8px] shadow-md"
      >
        Lewati ke konten utama
      </a>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[80px] h-[66px] flex items-center justify-between gap-3">
        {/* Brand Identity (identik di semua halaman) */}
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer text-left group shrink-0 min-h-[44px]"
          data-node-id="1:5"
        >
          <BpsLogoBadge className="h-[34px] w-[68px] sm:h-[36px] sm:w-[72px] group-hover:border-[#facc15] transition-colors shrink-0" />
          <div className="bg-[#245866] h-[26px] w-px hidden sm:block" aria-hidden="true" />
          <div className="flex flex-col gap-[1px] items-start leading-tight">
            <span className="font-jakarta font-bold text-[#f8faf9] text-[13px] whitespace-nowrap">
              SMOFBAR
            </span>
            <span className="font-jakarta font-medium text-[#a8c5cb] text-[10.5px] whitespace-nowrap hidden sm:inline">
              BPS Kab. Bangka Barat
            </span>
          </div>
        </button>

        {/* Desktop Nav Menu (1 baris rapi, ukuran & border konsisten) */}
        <nav
          aria-label="Utama"
          className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5 min-w-0"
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
                className={`min-h-[38px] rounded-[8px] px-2.5 xl:px-3.5 py-2 border font-jakarta text-[12.5px] xl:text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'bg-[#134f5c] border-[#2b6b79] font-bold text-[#facc15]'
                    : 'bg-transparent border-transparent hover:bg-[#103e4a] font-semibold text-[#e2eff2]'
                }`}
              >
                {nav.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenMore}
            aria-expanded={isMoreOpen}
            title={isMorePage && currentMeta ? `Aktif: ${currentMeta.shortTitle}` : 'Menu Lainnya'}
            className={`min-h-[38px] rounded-[8px] px-2.5 xl:px-3.5 py-2 border font-jakarta text-[12.5px] xl:text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'bg-[#134f5c] border-[rgba(250,204,21,0.5)] text-[#facc15] font-bold shadow-sm'
                : 'bg-[#103e4a] hover:bg-[#134f5c] border-[#245866] text-[#f8faf9] font-semibold'
            }`}
            data-node-id="1:22"
          >
            <span>Lainnya</span>
            <span
              className={`border font-fira text-[10px] font-bold px-1.5 py-0.5 rounded-[5px] leading-none ${
                isMorePage || isMoreOpen
                  ? 'bg-[#0c343d] text-[#facc15] border-[#facc15]/40'
                  : 'bg-[#092830] text-[#c2d8dc] border-[#245866]'
              }`}
            >
              {MORE_PAGE_IDS.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 transition-transform duration-200 ease-out ${
                isMoreOpen ? 'rotate-180 text-[#facc15]' : 'rotate-0 opacity-85'
              }`}
            />
          </button>
        </nav>

        {/* Actions: Search & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
          <button
            type="button"
            onClick={onOpenSearch}
            className="bg-[#09252c] hover:bg-[#0e353f] border border-[#2b6372] cursor-pointer min-h-[44px] lg:min-h-[38px] rounded-[8px] px-3 py-1.5 flex items-center gap-2 transition-colors duration-150 whitespace-nowrap"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-3.5 text-[#c2d8dc] shrink-0" />
            <span className="font-jakarta font-medium text-[#c2d8dc] text-[12px] xl:text-[13px]">
              Cari...
            </span>
            <span className="hidden xl:inline font-fira font-bold text-[#facc15] bg-[#103e4a] border border-[#245866] px-1.5 py-0.5 rounded text-[10px]">
              CTRL+K
            </span>
          </button>

          {user && (
            <button
              type="button"
              onClick={() => onNavigate(user.can_access_admin ? 'admin' : 'dashboard-login')}
              className={`min-h-[38px] rounded-[8px] px-2.5 py-1.5 border font-jakarta text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                currentPage === 'admin' || currentPage === 'dashboard-login'
                  ? 'bg-[#facc15] border-[#facc15] text-[#0c343d]'
                  : 'bg-[#103e4a] hover:bg-[#134f5c] border-[#245866] text-[#facc15]'
              }`}
              title={
                user.can_access_admin
                  ? 'Buka Dashboard Panel'
                  : 'Login Dashboard Panel (Ketua Tim / Admin Super)'
              }
            >
              <Shield aria-hidden="true" className="size-3.5" />
              <span className="hidden xl:inline">Dashboard</span>
            </button>
          )}

          {user && (
            <button
              type="button"
              onClick={() => setConfirmLogoutOpen(true)}
              title={`Keluar (${user.name})`}
              aria-label="Keluar dari SMOFBAR"
              className="bg-[#103e4a] hover:bg-red-900/70 border border-[#245866] min-h-[38px] rounded-[8px] px-2.5 py-1.5 text-[#e2eff2] hover:text-white flex items-center gap-1.5 text-[12px] font-jakarta font-semibold cursor-pointer transition-colors"
            >
              <LogOut aria-hidden="true" className="size-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6b79] text-[#facc15] font-jakarta font-bold text-[12px] px-3.5 min-h-[44px] rounded-[8px] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-colors duration-150"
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
