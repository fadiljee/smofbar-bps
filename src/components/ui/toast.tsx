import React, { useEffect, useRef } from 'react';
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
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => onCloseRef.current(), timeout);
    return () => window.clearTimeout(timer);
  }, [message, timeout]);

  if (!message) return null;

  const isError = variant === 'destructive';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`toast-enter fixed bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-50 rounded-2xl px-4 py-3.5 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.22)] ring-1 flex items-start gap-3 ${
        isError
          ? 'bg-[#FDE8E8] text-[#B91C1C] ring-[#B91C1C]/25'
          : 'bg-[#0F172A] text-white ring-white/12'
      }`}
    >
      {isError ? (
        <ExclamationCircleIcon className="size-5 shrink-0 text-[#B91C1C] mt-0.5" aria-hidden="true" />
      ) : (
        <CheckCircleIcon className="size-5 shrink-0 text-[#7DD3FC] mt-0.5" aria-hidden="true" />
      )}
      <p className="text-[13px] font-medium leading-snug flex-1">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className={`rounded-lg size-11 sm:size-8 -my-1.5 -mr-2 inline-flex items-center justify-center transition-colors shrink-0 ${
          isError
            ? 'text-[#B91C1C] hover:bg-[#FECACA]'
            : 'text-white/80 hover:bg-white/15 hover:text-white'
        }`}
      >
        <XMarkIcon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
