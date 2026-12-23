import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { ApiActivityMySummary, PageId } from '../../types';
import { PriorityBadge } from '../ui/badge';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';

type SummaryTaskItem = ApiActivityMySummary['items'][number];

const POLL_INTERVAL_MS = 30_000;
const AUTO_CLOSE_SECONDS = 12;

function getSeenStorageKey(userId: number): string {
  return `smofbar:seen_task_ids:${userId}`;
}

function readSeenIds(userId: number): Set<number> {
  try {
    const raw = localStorage.getItem(getSeenStorageKey(userId));
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is number => typeof v === 'number'));
  } catch {
    return new Set();
  }
}

function saveSeenIds(userId: number, ids: Set<number>): void {
  try {
    // Simpan maksimal 200 ID terakhir agar localStorage tetap ringan
    const arr = Array.from(ids).slice(-200);
    localStorage.setItem(getSeenStorageKey(userId), JSON.stringify(arr));
  } catch {
    // abaikan jika storage penuh / private mode
  }
}

function formatDueDate(iso: string | null): string {
  if (!iso) return 'Tanpa tenggat';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export interface TaskAlertBannerProps {
  tone?: 'urgent' | 'brand';
  appLabel?: string;
  title: string;
  description: string;
  timeLabel?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  onClose?: () => void;
  countdownSeconds?: number | null;
  stacked?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className?: string;
}

export function TaskAlertBanner({
  tone = 'brand',
  appLabel,
  title,
  description,
  timeLabel,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
  onClose,
  countdownSeconds = null,
  stacked = false,
  onMouseEnter,
  onMouseLeave,
  className = '',
}: TaskAlertBannerProps) {
  const isUrgent = tone === 'urgent';
  const resolvedAppLabel = appLabel ?? (isUrgent ? 'Penugasan Mendesak' : 'SMOFBAR Aktivitas');
  const resolvedTime =
    timeLabel ?? (countdownSeconds !== null ? `${countdownSeconds} dtk` : 'Aktif');

  return (
    <div
      role="status"
      aria-live="polite"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative ${stacked ? 'pb-3.5' : ''} ${className}`}
    >
      {/* iOS Liquid Glass stacked back layers */}
      {stacked && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-10 rounded-[22px] bg-white/30 dark:bg-[#0D1628]/48 backdrop-blur-xl shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-1.5 h-10 rounded-[23px] bg-white/42 dark:bg-[#0D1628]/68 backdrop-blur-xl shadow-[0_14px_32px_-10px_rgba(15,23,42,0.20),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]"
          />
        </>
      )}

      {/* Primary Liquid Glass Card */}
      <div
        onClick={onPrimary}
        className={`group relative rounded-[24px] px-4 py-3.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_48px_-14px_rgba(20,20,20,0.22),inset_0_1px_1px_rgba(255,255,255,0.92),inset_0_-1px_1px_rgba(255,255,255,0.35)] dark:shadow-[0_20px_48px_-14px_rgba(0,0,0,0.68),inset_0_1px_1px_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(255,255,255,0.04)] transition-[background-color,transform] duration-200 ${
          isUrgent ? 'bg-rose-50/72 hover:bg-rose-50/82 dark:bg-rose-950/88 dark:hover:bg-rose-950/95' : 'bg-white/68 hover:bg-white/80 dark:bg-[#111B2E]/92 dark:hover:bg-[#17233B]/95'
        } ${onPrimary ? 'cursor-pointer' : ''}`}
      >
        <div className="flex items-start gap-3.5">
          {/* App Squircle Icon (Apple Liquid Glass) */}
          <LiquidGlassIcon tone={isUrgent ? 'rose' : 'brand'} size="lg" className="mt-0.5">
            <BellRing className="size-5" aria-hidden="true" />
          </LiquidGlassIcon>

          {/* 3-line iOS Notification Text Block */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[13.5px] font-semibold text-[#1C1C1C] leading-tight truncate">
                {resolvedAppLabel}
              </p>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[12px] font-medium text-[#595959] tabular-nums">
                  {resolvedTime}
                </span>
                {onClose && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClose();
                    }}
                    aria-label="Tutup notifikasi"
                    className="size-6 rounded-full bg-black/6 hover:bg-black/14 text-[#334155] dark:bg-white/10 dark:hover:bg-white/16 dark:text-[#C5D4E8] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-[14px] font-semibold text-[#1C1C1C] leading-snug mt-0.5 line-clamp-1">
              {title}
            </p>
            <p className="text-[13px] text-[#3D3D3D] leading-snug mt-0.5 line-clamp-2">
              {description}
            </p>

            {(primaryLabel || secondaryLabel) && (
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                {primaryLabel && onPrimary && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPrimary();
                    }}
                    className={`h-7 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                      isUrgent
                        ? 'bg-rose-600/12 text-rose-700 hover:bg-rose-600/20 dark:bg-rose-500/20 dark:text-rose-300 dark:hover:bg-rose-500/30'
                        : 'bg-[#0B63CE]/12 text-[#0A58CA] hover:bg-[#0B63CE]/20 dark:bg-[#0D6EFD]/25 dark:text-[#7DD3FC] dark:hover:bg-[#0D6EFD]/35'
                    }`}
                  >
                    {primaryLabel}
                  </button>
                )}
                {secondaryLabel && onSecondary && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSecondary();
                    }}
                    className="h-7 px-3 rounded-full bg-black/6 hover:bg-black/12 text-[#334155] dark:bg-white/10 dark:hover:bg-white/16 dark:text-[#C5D4E8] text-[12px] font-medium cursor-pointer transition-colors"
                  >
                    {secondaryLabel}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Floating notification toast untuk tugas baru yang masuk ke akun / tim user.
 * Polling ringan 30 detik + visibilitychange + event smofbar:mutated.
 */
export function TaskNotificationToast({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const { user } = useAuth();
  const [activeAlert, setActiveAlert] = useState<{
    items: SummaryTaskItem[];
    totalActive: number;
  } | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SECONDS);
  const [paused, setPaused] = useState(false);

  const markAlertSeen = useCallback(
    (items: SummaryTaskItem[]) => {
      if (!user) return;
      const seen = readSeenIds(user.id);
      for (const item of items) seen.add(item.id);
      saveSeenIds(user.id, seen);
    },
    [user]
  );

  const checkIncomingTasks = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api<ApiActivityMySummary>('/api/activities/my-summary');
      const items = res?.items ?? [];
      if (items.length === 0) return;

      const seen = readSeenIds(user.id);
      const unseen = items.filter((item) => !seen.has(item.id));
      if (unseen.length > 0) {
        setActiveAlert({ items: unseen, totalActive: res.active_count });
        setSecondsLeft(AUTO_CLOSE_SECONDS);
        setPaused(false);
      }
    } catch {
      // Abaikan error jaringan sementara saat polling background
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      setActiveAlert(null);
      return;
    }

    const initialTimer = window.setTimeout(() => {
      void checkIncomingTasks();
    }, 1200);

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void checkIncomingTasks();
      }
    }, POLL_INTERVAL_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkIncomingTasks();
      }
    };
    const onMutated = () => {
      void checkIncomingTasks();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('smofbar:mutated', onMutated);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('smofbar:mutated', onMutated);
    };
  }, [user, checkIncomingTasks]);

  useEffect(() => {
    if (!activeAlert || paused) return;
    if (secondsLeft <= 0) {
      markAlertSeen(activeAlert.items);
      setActiveAlert(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [activeAlert, paused, secondsLeft, markAlertSeen]);

  const handleClose = () => {
    if (activeAlert) markAlertSeen(activeAlert.items);
    setActiveAlert(null);
  };

  const handleOpenAktivitas = () => {
    if (activeAlert) markAlertSeen(activeAlert.items);
    setActiveAlert(null);
    onNavigate('15');
  };

  const lead = activeAlert?.items[0] ?? null;
  const hasUrgent = activeAlert?.items.some((i) => i.priority === 'mendesak') ?? false;

  const alertTitle = useMemo(() => {
    if (!activeAlert || !lead) return '';
    if (activeAlert.items.length === 1) {
      return `Tugas baru: ${lead.title}`;
    }
    return `${activeAlert.items.length} tugas baru masuk untuk Anda`;
  }, [activeAlert, lead]);

  const alertDescription = useMemo(() => {
    if (!activeAlert || !lead) return '';
    if (activeAlert.items.length === 1) {
      const from = lead.creator_name || 'Kepala BPS';
      const target = lead.target_team_name ? `Tim ${lead.target_team_name}` : 'Penugasan individu';
      return `Dari ${from} · ${target} · Tenggat ${formatDueDate(lead.due_date)}.`;
    }
    return `Terbaru: "${lead.title}" (+${activeAlert.items.length - 1} lainnya). Segera cek dan selesaikan di halaman Aktivitas.`;
  }, [activeAlert, lead]);

  return (
    <div className="pointer-events-none fixed bottom-5 right-4 sm:right-5 z-[55] w-[calc(100vw-2rem)] sm:w-[400px] max-w-[400px]">
      <AnimatePresence>
        {activeAlert && lead && (
          <motion.div
            key={lead.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
          >
            <TaskAlertBanner
              tone={hasUrgent ? 'urgent' : 'brand'}
              appLabel={hasUrgent ? 'Penugasan Mendesak' : 'SMOFBAR Aktivitas'}
              title={alertTitle}
              description={alertDescription}
              onPrimary={handleOpenAktivitas}
              onClose={handleClose}
              countdownSeconds={secondsLeft}
              stacked
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Tombol lonceng notifikasi di Navbar + dropdown daftar tugas aktif yang masuk.
 */
export function NavbarNotificationBell({
  summary,
  onNavigate,
}: {
  summary: ApiActivityMySummary | null;
  onNavigate: (page: PageId) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const count = summary?.active_count ?? 0;
  const items = summary?.items ?? [];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={count > 0 ? `Notifikasi tugas (${count} aktif)` : 'Notifikasi tugas'}
        title={count > 0 ? `${count} penugasan aktif` : 'Notifikasi tugas'}
        className={`relative size-11 sm:size-9 rounded-full flex items-center justify-center cursor-pointer transition-[background-color,color,box-shadow] duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]/65 dark:focus-visible:ring-[#60A5FA]/70 ${
          open
            ? 'nav-active-pill text-[#0A58CA] dark:text-[#7DD3FC]'
            : 'bg-[#F4F7FB]/85 hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] ring-1 ring-black/6 dark:bg-[#17233B]/80 dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] dark:ring-white/10'
        }`}
      >
        <Bell aria-hidden="true" className="size-4 shrink-0" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-b from-[#FF453A] to-[#FF2D20] text-white text-[10.5px] font-semibold tabular-nums leading-none ring-2 ring-white dark:ring-[#0D1628] shadow-[0_2px_6px_rgba(255,59,48,0.45)]">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
            className="liquid-glass-popover absolute right-0 mt-2.5 w-[340px] max-w-[calc(100vw-2rem)] rounded-[24px] overflow-hidden z-50 origin-top-right"
          >
            <div className="px-4 py-3 border-b border-[#0B63CE]/12 dark:border-white/10 flex items-center justify-between gap-2 bg-white/25 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2">
                <ClipboardList className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                  Notifikasi Tugas
                </span>
              </div>
              <span className="rounded-full bg-[#E8F3FF]/90 dark:bg-[#132945]/90 ring-1 ring-[#0B63CE]/20 dark:ring-[#7DD3FC]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] tabular-nums">
                {count} aktif
              </span>
            </div>

            <div className="max-h-[320px] overflow-y-auto divide-y divide-[#0F172A]/8 dark:divide-white/8">
              {items.length === 0 ? (
                <div className="py-8 px-4 flex flex-col items-center justify-center text-center gap-2.5">
                  <LiquidGlassIcon tone="brand" size="md">
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  </LiquidGlassIcon>
                  <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                    Tidak ada tugas tertunda
                  </p>
                  <p className="text-[12px] text-[#526075] dark:text-[#8EA3C0]">
                    Semua penugasan untuk Anda sudah selesai.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onNavigate('15');
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-[#E8F3FF]/60 dark:hover:bg-[#132945]/70 transition-colors cursor-pointer flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <PriorityBadge priority={item.priority} />
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                        <CalendarDays className="size-3" aria-hidden="true" />
                        {formatDueDate(item.due_date)}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] line-clamp-2 leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11.5px] text-[#526075] dark:text-[#8EA3C0] truncate">
                      {item.creator_name || 'Kepala BPS'}
                      {item.target_team_name ? ` · Tim ${item.target_team_name}` : ''}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="p-3 border-t border-[#0B63CE]/12 dark:border-white/10 bg-white/20 dark:bg-white/[0.02]">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('15');
                }}
                className="btn-brand w-full h-9 min-h-9 px-3 text-[12.5px] cursor-pointer"
              >
                Buka Halaman Aktivitas
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
