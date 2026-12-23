import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ClipboardList,
  Compass,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import { AuthUser, PageId } from '../../types';

export interface UserAvatarMenuProps {
  user: AuthUser;
  variant?: 'navbar' | 'admin';
  activeAssignmentCount?: number;
  onNavigate: (page: PageId) => void;
  onOpenProfile: (tab: 'profile' | 'password') => void;
  onRequestLogout: () => void;
}

function getRoleLabel(user: AuthUser): string {
  if (user.is_super_admin) return 'Super Admin';
  if (user.is_head) return 'Kepala BPS';
  if (user.can_access_admin) return 'Ketua Tim';
  return 'Pegawai';
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'U'
  );
}

const ITEM_BASE_CLASS =
  'group/item w-full h-10 px-3 rounded-[12px] flex items-center justify-between gap-2.5 text-[13.5px] font-medium text-[#0F172A] dark:text-[#F0F6FC] hover:bg-[#E8F3FF]/85 hover:text-[#0A58CA] focus-visible:bg-[#E8F3FF]/85 focus-visible:text-[#0A58CA] dark:hover:bg-[#132945]/90 dark:hover:text-[#7DD3FC] dark:focus-visible:bg-[#132945]/90 dark:focus-visible:text-[#7DD3FC] focus-visible:outline-none transition-colors duration-150 cursor-pointer';

const ITEM_ICON_CLASS =
  'size-4 shrink-0 text-[#526075] group-hover/item:text-[#0A58CA] group-focus-visible/item:text-[#0A58CA] dark:text-[#8EA3C0] dark:group-hover/item:text-[#7DD3FC] dark:group-focus-visible/item:text-[#7DD3FC] transition-colors duration-150';

export function UserAvatarMenu({
  user,
  variant = 'navbar',
  activeAssignmentCount = 0,
  onNavigate,
  onOpenProfile,
  onRequestLogout,
}: UserAvatarMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const prefersReducedMotion = useReducedMotion();

  const roleLabel = getRoleLabel(user);
  const initials = getInitials(user.name || 'U');
  const subtitle = user.nip || user.position || roleLabel;

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (!menuRef.current) return;
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

      const items = Array.from(
        menuRef.current.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
      );
      if (items.length === 0) return;

      event.preventDefault();
      const currentIndex = items.indexOf(document.activeElement as HTMLButtonElement);

      if (event.key === 'Home') {
        items[0].focus();
        return;
      }
      if (event.key === 'End') {
        items[items.length - 1].focus();
        return;
      }
      if (event.key === 'ArrowDown') {
        const next = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
        items[next].focus();
        return;
      }
      const prev = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
      items[prev].focus();
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleAction = (action: () => void) => {
    setOpen(false);
    action();
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Menu akun (${user.name})`}
        title={user.name}
        className={`avatar-trigger-ring relative rounded-full flex items-center justify-center cursor-pointer transition-[transform,box-shadow] duration-150 hover:scale-[1.04] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] focus-visible:ring-offset-2 dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0D1628] ${
          variant === 'navbar' ? 'size-11 sm:size-9' : 'size-9'
        }`}
      >
        <span className="size-full rounded-full overflow-hidden bg-white dark:bg-[#0D1628] p-[1.5px] flex items-center justify-center">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <span className="size-full rounded-full bg-gradient-to-br from-[#38BDF8] via-[#0D6EFD] to-[#084FB0] text-white font-semibold text-[11.5px] leading-none flex items-center justify-center">
              {initials}
            </span>
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label="Menu akun pengguna"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
            className="avatar-menu-popover absolute right-0 mt-2.5 w-[264px] max-w-[calc(100vw-2rem)] rounded-[22px] overflow-hidden z-50 origin-top-right"
          >
            <div className="px-3.5 py-3 flex items-center gap-2.5">
              <span className="size-9 rounded-full overflow-hidden bg-gradient-to-br from-[#38BDF8] via-[#0D6EFD] to-[#084FB0] text-white font-semibold text-[12px] flex items-center justify-center shrink-0 ring-1 ring-white/80 dark:ring-white/15">
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="size-full object-cover"
                  />
                ) : (
                  initials
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] font-mono text-[#526075] dark:text-[#8EA3C0] truncate mt-0.5">
                  {subtitle}
                </p>
              </div>
              {variant === 'admin' && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-to-b from-[#E8F3FF] to-[#D6EBFF] text-[#0A58CA] ring-1 ring-[#0B63CE]/20 dark:from-[#1D4ED8]/40 dark:to-[#0E74F4]/25 dark:text-[#BAE6FD] dark:ring-[#7DD3FC]/30 shrink-0 whitespace-nowrap">
                  {roleLabel}
                </span>
              )}
            </div>

            <div role="separator" className="h-px bg-[#0F172A]/8 dark:bg-white/10" />

            <div className="p-1.5 flex flex-col gap-0.5">
              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(() => onOpenProfile('profile'))}
                className={ITEM_BASE_CLASS}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <User aria-hidden="true" className={ITEM_ICON_CLASS} />
                  <span className="truncate">Profil Saya</span>
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(() => onOpenProfile('password'))}
                className={ITEM_BASE_CLASS}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <KeyRound aria-hidden="true" className={ITEM_ICON_CLASS} />
                  <span className="truncate">Ganti Kata Sandi</span>
                </span>
              </button>

              {variant === 'navbar' && user.can_access_admin && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleAction(() => onNavigate('admin'))}
                  className={ITEM_BASE_CLASS}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <LayoutDashboard aria-hidden="true" className={ITEM_ICON_CLASS} />
                    <span className="truncate">Dashboard</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-to-b from-[#E8F3FF] to-[#D6EBFF] text-[#0A58CA] ring-1 ring-[#0B63CE]/20 dark:from-[#1D4ED8]/40 dark:to-[#0E74F4]/25 dark:text-[#BAE6FD] dark:ring-[#7DD3FC]/30 shrink-0 whitespace-nowrap">
                    <ShieldCheck aria-hidden="true" className="size-3 shrink-0" />
                    <span>{roleLabel}</span>
                  </span>
                </button>
              )}

              {variant === 'admin' && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleAction(() => onNavigate('01'))}
                  className={ITEM_BASE_CLASS}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Home aria-hidden="true" className={ITEM_ICON_CLASS} />
                    <span className="truncate">Beranda Portal</span>
                  </span>
                </button>
              )}

              {variant === 'navbar' && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleAction(() => onNavigate('15'))}
                  className={ITEM_BASE_CLASS}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <ClipboardList aria-hidden="true" className={ITEM_ICON_CLASS} />
                    <span className="truncate">Penugasan Saya</span>
                  </span>
                  {activeAssignmentCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-b from-[#FF453A] to-[#FF2D20] text-white text-[10.5px] font-semibold tabular-nums leading-none shrink-0">
                      {activeAssignmentCount > 99 ? '99+' : activeAssignmentCount}
                    </span>
                  )}
                </button>
              )}
            </div>

            <div role="separator" className="h-px bg-[#0F172A]/8 dark:bg-white/10" />

            <div className="p-1.5 flex flex-col gap-0.5">
              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(() => onNavigate('00'))}
                className={ITEM_BASE_CLASS}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Compass aria-hidden="true" className={ITEM_ICON_CLASS} />
                  <span className="truncate">Peta Situs</span>
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(onRequestLogout)}
                className="group/logout w-full h-10 px-3 rounded-[12px] flex items-center gap-2.5 text-[13.5px] font-medium text-[#0F172A] dark:text-[#F0F6FC] hover:bg-[#FEF2F2] hover:text-[#B91C1C] focus-visible:bg-[#FEF2F2] focus-visible:text-[#B91C1C] dark:hover:bg-[#451A23]/80 dark:hover:text-[#FCA5A5] dark:focus-visible:bg-[#451A23]/80 dark:focus-visible:text-[#FCA5A5] focus-visible:outline-none transition-colors duration-150 cursor-pointer"
              >
                <LogOut
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#526075] group-hover/logout:text-[#B91C1C] group-focus-visible/logout:text-[#B91C1C] dark:text-[#8EA3C0] dark:group-hover/logout:text-[#FCA5A5] dark:group-focus-visible/logout:text-[#FCA5A5] transition-colors duration-150"
                />
                <span className="truncate">Keluar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
