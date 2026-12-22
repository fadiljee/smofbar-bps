import React, { useEffect } from 'react';
import {
  CheckCircle2 as CheckCircleIcon,
  AlertCircle as ExclamationCircleIcon,
  X as XMarkIcon,
} from 'lucide-react';

interface FloatingToastProps {
  message: string | null;
  variant: 'success' | 'destructive';
  onClose: () => void;
  durationMs?: number;
}

export function FloatingToast({
  message,
  variant,
  onClose,
  durationMs,
}: FloatingToastProps) {
  const timeout = durationMs ?? (variant === 'destructive' ? 5500 : 3800);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, timeout);
    return () => window.clearTimeout(timer);
  }, [message, timeout, onClose]);

  if (!message) return null;

  const isError = variant === 'destructive';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`toast-enter fixed bottom-5 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm rounded-2xl px-4 py-3.5 shadow-[0_18px_40px_-10px_rgba(20,20,20,0.22)] ring-1 flex items-start gap-3 ${
        isError
          ? 'bg-[#FEF2F2] text-[#991B1B] ring-[#FECACA] dark:bg-[#2B1519] dark:text-rose-200 dark:ring-rose-500/35'
          : 'bg-[#1C1C1C] text-white ring-white/10 dark:bg-[#1C2825] dark:ring-white/15'
      }`}
    >
      {isError ? (
        <ExclamationCircleIcon className="size-5 shrink-0 text-[#DC2626] dark:text-rose-400 mt-0.5" aria-hidden="true" />
      ) : (
        <CheckCircleIcon className="size-5 shrink-0 text-[#4DB6AC] mt-0.5" aria-hidden="true" />
      )}
      <p className="text-[13px] font-medium leading-snug flex-1">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className={`rounded-lg p-1 -m-1 transition-colors shrink-0 ${
          isError
            ? 'text-[#991B1B]/70 hover:bg-[#FEE2E2] hover:text-[#991B1B] dark:text-rose-300/80 dark:hover:bg-rose-500/20 dark:hover:text-rose-100'
            : 'text-white/60 hover:bg-white/10 hover:text-white'
        }`}
      >
        <XMarkIcon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
