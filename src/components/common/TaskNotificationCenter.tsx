import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  BellRing,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePortalPages } from '../../context/PortalContext';
import { api } from '../../lib/api';
import { formatShortDateId } from '../../lib/format';
import { ApiActivityMySummary, PageId } from '../../types';
import { PriorityBadge } from '../ui/badge';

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
    // Cap stored IDs at 200 to keep localStorage bounded.
    const arr = Array.from(ids).slice(-200);
    localStorage.setItem(getSeenStorageKey(userId), JSON.stringify(arr));
  } catch {
    // Storage unavailable in private mode or quota reached.
  }
}

function formatDueDate(iso: string | null): string {
  if (!iso) return 'Tanpa tenggat';
  return formatShortDateId(iso, iso);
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
  paused?: boolean;
  onTogglePause?: () => void;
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
  paused = false,
  onTogglePause,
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
      className={`relative ${stacked ? 'pb-2' : ''} ${className}`}
    >
      <div
        className={`relative rounded-[20px] px-4 py-3.5 border shadow-[0_16px_36px_-12px_rgba(15,23,42,0.22)] transition-colors duration-150 ${
          isUrgent
            ? 'bg-[#FEF2F2] border-[#B91C1C]/30'
            : 'bg-white border-[#DCE5F0]'
        }`}
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`mt-0.5 size-10 rounded-xl flex items-center justify-center shrink-0 text-white ${
              isUrgent ? 'bg-[#B91C1C]' : 'bg-[#0B63CE]'
            }`}
          >
            <BellRing className="size-4.5" aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] font-semibold text-[#526075] leading-tight truncate">
                {resolvedAppLabel}
              </p>
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-[12px] font-medium text-[#526075] tabular-nums">
                  {resolvedTime}
                </span>
                {onTogglePause && (
                  <button
                    type="button"
                    onClick={onTogglePause}
                    aria-pressed={paused}
                    aria-label={paused ? 'Lanjutkan hitung mundur notifikasi' : 'Jeda hitung mundur notifikasi'}
                    className="size-11 sm:size-7 -my-2 sm:my-0 rounded-lg hover:bg-[#EDF3FA] text-[#334155] inline-flex items-center justify-center transition-colors"
                  >
                    {paused ? (
                      <Play className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="size-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup notifikasi"
                    className="size-11 sm:size-7 -my-2 -mr-2 sm:my-0 sm:mr-0 rounded-lg hover:bg-[#EDF3FA] text-[#334155] inline-flex items-center justify-center transition-colors"
                  >
                    <X className="size-4 sm:size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {onPrimary ? (
              <button
                type="button"
                onClick={onPrimary}
                className="text-left w-full mt-1 rounded-md focus-visible:outline-2 focus-visible:outline-[#0A58CA]"
              >
                <p className="text-[14px] font-semibold text-[#0F172A] leading-snug line-clamp-1">
                  {title}
                </p>
                <p className="text-[13px] text-[#334155] leading-snug mt-0.5 line-clamp-2">
                  {description}
                </p>
              </button>
            ) : (
              <>
                <p className="text-[14px] font-semibold text-[#0F172A] leading-snug mt-1 line-clamp-1">
                  {title}
                </p>
                <p className="text-[13px] text-[#334155] leading-snug mt-0.5 line-clamp-2">
                  {description}
                </p>
              </>
            )}

            {(primaryLabel || secondaryLabel) && (
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {primaryLabel && onPrimary && (
                  <button
                    type="button"
                    onClick={onPrimary}
                    className={`min-h-11 sm:min-h-8 px-3.5 rounded-lg text-[12px] font-semibold transition-colors ${
                      isUrgent
                        ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                        : 'bg-[#0B63CE] text-white hover:bg-[#0952AB]'
                    }`}
                  >
                    {primaryLabel}
                  </button>
                )}
                {secondaryLabel && onSecondary && (
                  <button
                    type="button"
                    onClick={onSecondary}
                    className="min-h-11 sm:min-h-8 px-3.5 rounded-lg bg-[#EDF3FA] hover:bg-[#DCE5F0] text-[#0F172A] text-[12px] font-medium transition-colors"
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
 * Polling toast (30s) for newly assigned tasks; syncs shared activitySummary context.
 */
export function TaskNotificationToast({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const { user } = useAuth();
  const { setActivitySummary } = usePortalPages();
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
      setActivitySummary(res);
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
      // Suppress transient background polling errors.
    }
  }, [user, setActivitySummary]);

  useEffect(() => {
    if (!user) {
      setActiveAlert(null);
      return;
    }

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
      return `Dari ${from} · ${target} · Tenggat ${formatDueDate(lead.due_date)}`;
    }
    return `Terbaru: "${lead.title}" (+${activeAlert.items.length - 1} lainnya)`;
  }, [activeAlert, lead]);

  return (
    <div className="pointer-events-none fixed bottom-[max(5rem,calc(env(safe-area-inset-bottom,0px)+4.5rem))] right-4 sm:right-5 z-[55] w-[calc(100vw-2rem)] sm:w-[380px] max-w-[380px]">
      <AnimatePresence>
        {activeAlert && lead && (
          <motion.div
            key={lead.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
          >
            <TaskAlertBanner
              tone={hasUrgent ? 'urgent' : 'brand'}
              appLabel={hasUrgent ? 'Penugasan Mendesak' : 'SMOFBAR Aktivitas'}
              title={alertTitle}
              description={alertDescription}
              primaryLabel="Lihat Aktivitas"
              onPrimary={handleOpenAktivitas}
              onClose={handleClose}
              countdownSeconds={secondsLeft}
              paused={paused}
              onTogglePause={() => setPaused((p) => !p)}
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

export function NavbarNotificationBell({
  summary,
  onNavigate,
}: {
  summary: ApiActivityMySummary | null;
  onNavigate: (page: PageId) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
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
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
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
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={count > 0 ? `Notifikasi tugas (${count} aktif)` : 'Notifikasi tugas'}
        className={`relative size-11 sm:size-9 rounded-full flex items-center justify-center transition-colors duration-150 shrink-0 ${
          open
            ? 'nav-active-pill text-[#0A58CA]'
            : 'bg-[#F4F7FB] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] border border-[#DCE5F0]'
        }`}
      >
        <Bell aria-hidden="true" className="size-4 shrink-0" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#C81E1E] text-white text-[12px] font-semibold tabular-nums leading-none ring-2 ring-white">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-label="Notifikasi tugas"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
            className="liquid-glass-popover fixed inset-x-4 top-[76px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2.5 sm:w-[340px] rounded-[20px] overflow-hidden z-50 origin-top-right"
          >
            <div className="px-4 py-3 border-b border-[#DCE5F0] flex items-center justify-between gap-2 bg-white/80">
              <div className="flex items-center gap-2">
                <ClipboardList className="size-4 text-[#0A58CA]" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#0F172A]">
                  Notifikasi Tugas
                </span>
              </div>
              <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                {count} aktif
              </span>
            </div>

            <div className="max-h-[min(320px,55dvh)] overflow-y-auto divide-y divide-[#DCE5F0]">
              {items.length === 0 ? (
                <div className="py-8 px-4 flex flex-col items-center justify-center text-center gap-2">
                  <span className="size-10 rounded-xl bg-[#E8F3FF] text-[#0A58CA] inline-flex items-center justify-center">
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-[13px] font-semibold text-[#0F172A]">
                    Tidak ada tugas tertunda
                  </p>
                  <p className="text-[12px] text-[#526075]">
                    Semua penugasan untuk Anda sudah selesai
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
                    className="w-full px-4 py-3 text-left hover:bg-[#E8F3FF]/60 transition-colors flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <PriorityBadge priority={item.priority} />
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#526075] tabular-nums">
                        <CalendarDays className="size-3.5" aria-hidden="true" />
                        {formatDueDate(item.due_date)}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#0F172A] line-clamp-2 leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#526075] truncate">
                      {item.creator_name || 'Kepala BPS'}
                      {item.target_team_name ? ` · Tim ${item.target_team_name}` : ''}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="p-3 border-t border-[#DCE5F0] bg-white/80">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('15');
                }}
                className="btn-brand w-full min-h-11 sm:min-h-9 px-3 text-[13px]"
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
