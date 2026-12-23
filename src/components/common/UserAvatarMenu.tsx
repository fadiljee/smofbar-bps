import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ClipboardList,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import { getInitials } from '../../lib/format';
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

const ITEM_BASE_CLASS =
  'group/item w-full min-h-11 sm:min-h-10 px-3 rounded-xl flex items-center justify-between gap-2.5 text-[13.5px] font-medium text-[#0F172A] hover:bg-[#E8F3FF] hover:text-[#0A58CA] focus-visible:outline-2 focus-visible:outline-[#0A58CA] focus-visible:outline-offset-[-2px] focus-visible:bg-[#E8F3FF] focus-visible:text-[#0A58CA] transition-colors duration-150';

const ITEM_ICON_CLASS =
  'size-4 shrink-0 text-[#526075] group-hover/item:text-[#0A58CA] group-focus-visible/item:text-[#0A58CA] transition-colors duration-150';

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
        className="avatar-trigger-ring relative size-11 sm:size-9 rounded-full flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] focus-visible:ring-offset-2"
      >
        <span className="size-full rounded-full overflow-hidden bg-white p-[1.5px] flex items-center justify-center">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name}
              width={36}
              height={36}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <span className="size-full rounded-full bg-[#0B63CE] text-white font-semibold text-[12px] leading-none flex items-center justify-center">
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
            className="avatar-menu-popover fixed inset-x-4 top-[76px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2.5 sm:w-[272px] rounded-[20px] overflow-hidden z-50 origin-top-right"
          >
            <div className="px-3.5 py-3 flex items-center gap-2.5">
              <span className="size-9 rounded-full overflow-hidden bg-[#0B63CE] text-white font-semibold text-[12px] flex items-center justify-center shrink-0">
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    width={36}
                    height={36}
                    className="size-full object-cover"
                  />
                ) : (
                  initials
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#0F172A] truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[12px] text-[#526075] truncate mt-0.5 tabular-nums">
                  {subtitle}
                </p>
              </div>
              {variant === 'admin' && (
                <span className="text-[12px] font-semibold px-2 py-0.5 rounded-full bg-[#E8F3FF] text-[#0A58CA] shrink-0 whitespace-nowrap">
                  {roleLabel}
                </span>
              )}
            </div>

            <div role="separator" className="h-px bg-[#DCE5F0]" />

            <div className="p-2 flex flex-col gap-1">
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
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold px-2 py-0.5 rounded-full bg-[#E8F3FF] text-[#0A58CA] shrink-0 whitespace-nowrap">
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
                    <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#C81E1E] text-white text-[12px] font-semibold tabular-nums leading-none shrink-0">
                      {activeAssignmentCount > 99 ? '99+' : activeAssignmentCount}
                    </span>
                  )}
                </button>
              )}
            </div>

            <div role="separator" className="h-px bg-[#DCE5F0]" />

            <div className="p-2 flex flex-col gap-1">
              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(onRequestLogout)}
                className="group/logout w-full min-h-11 sm:min-h-10 px-3 rounded-xl flex items-center gap-2.5 text-[13.5px] font-medium text-[#0F172A] hover:bg-[#FDE8E8] hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-[#B91C1C] focus-visible:outline-offset-[-2px] focus-visible:bg-[#FDE8E8] focus-visible:text-[#B91C1C] transition-colors duration-150"
              >
                <LogOut
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#526075] group-hover/logout:text-[#B91C1C] group-focus-visible/logout:text-[#B91C1C] transition-colors duration-150"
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
