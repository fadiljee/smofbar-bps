import React, { useEffect, useId, useRef } from 'react';
import { ExclamationTriangleIcon as AlertTriangle } from '@heroicons/react/24/outline';
import { Button } from './button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'destructive' | 'default';
  loading?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  variant = 'destructive',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    if (open) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: loading ? 'none' : 'closerequest' } as Record<string, string>)}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={(e) => {
        if (loading) e.preventDefault();
      }}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        if (!loading) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[420px] rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl overflow-hidden"
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3.5">
          <div
            className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
              variant === 'destructive'
                ? 'bg-red-100 text-red-600'
                : 'bg-slate-100 text-slate-900'
            }`}
          >
            <AlertTriangle aria-hidden="true" className="size-5" />
          </div>
          <div className="space-y-1.5">
            <h1 id={titleId} className="text-base font-semibold text-slate-950 leading-snug">
              {title}
            </h1>
            <p id={descId} className="text-sm text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="outline" autoFocus disabled={loading} onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant} disabled={loading} onClick={onConfirm}>
            {loading ? 'Memproses...' : confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
