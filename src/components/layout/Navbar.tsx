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

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-[80px] h-[64px] flex items-center justify-between gap-3">
        {/* Brand Identity (identik di semua halaman) */}
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2.5 cursor-pointer text-left group shrink-0 min-h-[40px]"
          data-node-id="1:5"
        >
          <BpsLogoBadge className="h-[34px] w-[66px] sm:h-[36px] sm:w-[70px] group-hover:border-[#facc15] transition-colors shrink-0" />
          <div className="bg-[#245866] h-[24px] w-px hidden sm:block" aria-hidden="true" />
          <div className="flex flex-col gap-[1px] items-start leading-tight">
            <span className="font-jakarta font-bold text-[#f8faf9] text-[13px] whitespace-nowrap">
              SMOFBAR
            </span>
            <span className="font-jakarta font-medium text-[#a8c5cb] text-[10px] whitespace-nowrap hidden sm:inline">
              BPS Kab. Bangka Barat
            </span>
          </div>
        </button>

        {/* Desktop Nav Menu (1 baris rapi tanpa overflow, aktif mulai xl 1280px+) */}
        <nav
          aria-label="Utama"
          className="hidden xl:flex items-center justify-center gap-1 2xl:gap-1.5 min-w-0"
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
                className={`h-[36px] rounded-[8px] px-2.5 2xl:px-3.5 border font-jakarta text-[12.5px] 2xl:text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center ${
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
            className={`h-[36px] rounded-[8px] px-2.5 2xl:px-3.5 border font-jakarta text-[12.5px] 2xl:text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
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

        {/* Actions: Search, Auth, & Mobile/Tablet Menu */}
        <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari di SMOFBAR"
            className="bg-[#09252c] hover:bg-[#0e353f] border border-[#2b6372] cursor-pointer h-[36px] rounded-[8px] px-2.5 sm:px-3 flex items-center gap-2 transition-colors duration-150 whitespace-nowrap"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-3.5 text-[#c2d8dc] shrink-0" />
            <span className="hidden sm:inline font-jakarta font-medium text-[#c2d8dc] text-[12px] 2xl:text-[13px]">
              Cari...
            </span>
            <span className="hidden 2xl:inline font-fira font-bold text-[#facc15] bg-[#103e4a] border border-[#245866] px-1.5 py-0.5 rounded text-[10px]">
              CTRL+K
            </span>
          </button>

          {(user?.can_access_admin || user) && (
            <div className="hidden sm:block bg-[#245866] h-[20px] w-px" aria-hidden="true" />
          )}

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`h-[36px] rounded-[8px] px-2.5 border font-jakarta text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                currentPage === 'admin'
                  ? 'bg-[#facc15] border-[#facc15] text-[#0c343d]'
                  : 'bg-[#103e4a] hover:bg-[#134f5c] border-[#245866] text-[#facc15]'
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
              className="bg-[#103e4a] hover:bg-red-900/70 border border-[#245866] size-[36px] rounded-[8px] text-[#e2eff2] hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <LogOut aria-hidden="true" className="size-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6b79] text-[#facc15] font-jakarta font-bold text-[12px] px-3 h-[36px] rounded-[8px] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-colors duration-150"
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
