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
      className="bg-[#f6f5f2]/95 backdrop-blur-sm border-b border-[#e4e3de] sticky top-0 z-40 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#111210] text-[#c8f135] font-jakarta font-bold text-[13px] px-4 py-2.5 rounded-full shadow-md"
      >
        Lewati ke konten utama
      </a>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-[72px] h-[72px] flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="flex items-center gap-2.5 cursor-pointer text-left group shrink-0 min-h-[44px]"
          data-node-id="1:5"
        >
          <BpsLogoBadge className="h-[34px] w-[66px] sm:h-[36px] sm:w-[70px] border-[#d8d6cf] group-hover:border-[#111210] transition-colors shrink-0" />
          <div className="bg-[#dfddd6] h-[22px] w-px hidden sm:block" aria-hidden="true" />
          <div className="flex flex-col gap-[1px] items-start leading-tight">
            <span className="font-jakarta font-bold text-[#111210] text-[14px] tracking-[-0.02em] whitespace-nowrap">
              SMOFBAR
            </span>
            <span className="font-jakarta font-medium text-[#5a5c55] text-[10.5px] whitespace-nowrap hidden sm:inline">
              BPS Kab. Bangka Barat
            </span>
          </div>
        </button>

        {/* Desktop Nav Menu (Artify editorial clean links, active mulai xl 1280px+) */}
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
                className={`h-[38px] rounded-full px-3.5 2xl:px-4 font-jakarta text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#111210] font-semibold text-white'
                    : 'bg-transparent hover:bg-[#efeee9] font-medium text-[#3d3f3a] hover:text-[#111210]'
                }`}
              >
                {active && (
                  <span
                    className="size-1.5 rounded-full bg-[#c8f135] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{nav.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenMore}
            aria-expanded={isMoreOpen}
            title={isMorePage && currentMeta ? `Aktif: ${currentMeta.shortTitle}` : 'Menu Lainnya'}
            className={`h-[38px] rounded-full px-3.5 2xl:px-4 border font-jakarta text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center gap-1.5 ${
              isMorePage || isMoreOpen
                ? 'bg-[#111210] border-[#111210] text-white font-semibold'
                : 'bg-white hover:bg-[#efeee9] border-[#e4e3de] text-[#111210] font-medium'
            }`}
            data-node-id="1:22"
          >
            <span>Lainnya</span>
            <span
              className={`font-fira text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none tabular-nums ${
                isMorePage || isMoreOpen
                  ? 'bg-[#c8f135] text-[#111210]'
                  : 'bg-[#efeee9] text-[#5a5c55]'
              }`}
            >
              {MORE_PAGE_IDS.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 transition-transform duration-200 ease-out ${
                isMoreOpen ? 'rotate-180 text-[#c8f135]' : 'rotate-0 opacity-75'
              }`}
            />
          </button>
        </nav>

        {/* Actions: Circular Search, Obsidian Dashboard Pill, Logout & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0" data-node-id="1:24">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari di SMOFBAR (Ctrl+K)"
            title="Cari di SMOFBAR (Ctrl+K)"
            className="bg-white hover:bg-[#efeee9] border border-[#e4e3de] hover:border-[#c9c7bf] cursor-pointer size-[40px] 2xl:w-auto 2xl:px-3.5 rounded-full flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-4 text-[#111210] shrink-0" />
            <span className="hidden 2xl:inline font-jakarta font-medium text-[#5a5c55] text-[12.5px]">
              Cari...
            </span>
            <span className="hidden 2xl:inline font-fira font-semibold text-[#111210] bg-[#efeee9] px-1.5 py-0.5 rounded-full text-[10px]">
              ⌘K
            </span>
          </button>

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`h-[40px] rounded-full px-4 border font-jakarta text-[12.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                currentPage === 'admin'
                  ? 'bg-[#c8f135] border-[#b7df24] text-[#111210]'
                  : 'bg-[#111210] hover:bg-[#262823] border-[#111210] text-white'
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
              className="bg-white hover:bg-red-50 border border-[#e4e3de] hover:border-red-300 size-[40px] rounded-full text-[#3d3f3a] hover:text-red-700 flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden bg-[#111210] hover:bg-[#262823] text-white font-jakarta font-semibold text-[12.5px] px-4 h-[40px] rounded-full cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-colors duration-150"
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
