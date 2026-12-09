import React, { useState } from 'react';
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
  const currentMeta = PAGES_META[currentPage];
  const isMorePage = MORE_PAGE_IDS.includes(currentPage);

  return (
    <header
      className="sticky top-4 sm:top-6 z-40 flex justify-center px-3 sm:px-6 pt-4 sm:pt-6 w-full"
      data-node-id="1:3"
      data-name="Navbar"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-[#1C1C1C] text-white font-semibold text-[13px] px-4 py-2.5 rounded-full shadow-sm"
      >
        Lewati ke konten utama
      </a>

      <div className="flex w-full max-w-[1360px] items-center justify-between gap-3 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-[0_2px_8px_rgba(20,20,20,0.06)] ring-1 ring-black/5">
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
          {PRIMARY_NAV_ITEMS.map((nav) => {
            const active = currentPage === nav.id;
            return (
              <button
                type="button"
                key={nav.id}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(nav.id)}
                className={`relative h-9 rounded-full px-3 text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-150 flex items-center ${
                  active
                    ? 'font-semibold text-[#1C1C1C]'
                    : 'font-medium text-[#9B9B9B] hover:text-[#1C1C1C]'
                }`}
              >
                <span>{nav.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#1C1C1C]"
                  />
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
                ? 'bg-[#DDF1EC] text-[#0F9D8A] font-semibold'
                : 'text-[#9B9B9B] hover:text-[#1C1C1C] hover:bg-[#F5F5F5] font-medium'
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
                isMoreOpen ? 'rotate-180 text-[#0F9D8A]' : 'rotate-0 opacity-75'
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
            className="bg-[#F5F5F5] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0F9D8A] cursor-pointer size-9 rounded-full flex items-center justify-center transition-colors duration-150 shrink-0"
            data-node-id="1:25"
          >
            <Search aria-hidden="true" className="size-4 shrink-0" />
          </button>

          {user?.can_access_admin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`h-9 rounded-full px-4 text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition duration-150 ${
                currentPage === 'admin'
                  ? 'bg-[#DDF1EC] text-[#0F9D8A]'
                  : 'bg-[#4DB6AC] text-white shadow-[0_6px_16px_-4px_rgba(77,182,172,0.45),inset_0_-3px_0_rgba(0,0,0,0.08)] hover:brightness-105'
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
              className="bg-[#F5F5F5] hover:bg-[#FDE8E8] size-9 rounded-full text-[#3D3D3D] hover:text-[#E5484D] flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="xl:hidden bg-[#4DB6AC] text-white font-semibold text-[13px] px-4 h-9 rounded-full shadow-[0_6px_16px_-4px_rgba(77,182,172,0.45),inset_0_-3px_0_rgba(0,0,0,0.08)] hover:brightness-105 cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition"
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
