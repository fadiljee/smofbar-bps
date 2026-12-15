import * as React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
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
  return (
    <AlertDialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next && !loading) onCancel();
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px]" />
        <AlertDialogPrimitive.Content
          onEscapeKeyDown={(e) => {
            if (loading) e.preventDefault();
          }}
          className="fixed left-1/2 top-1/2 z-[60] -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-[420px] rounded-2xl border border-[#E6E6E6] bg-white p-6 shadow-2xl overflow-hidden focus:outline-none"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3.5">
              <div
                className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
                  variant === 'destructive'
                    ? 'bg-red-100 text-red-600'
                    : 'bg-[#DDF1EC] text-[#0A6E61]'
                }`}
              >
                <AlertTriangle aria-hidden="true" className="size-5" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <AlertDialogPrimitive.Title className="text-base font-semibold text-[#1C1C1C] leading-snug">
                  {title}
                </AlertDialogPrimitive.Title>
                <AlertDialogPrimitive.Description className="text-sm text-[#525252] leading-relaxed">
                  {description}
                </AlertDialogPrimitive.Description>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <AlertDialogPrimitive.Cancel asChild>
                <Button variant="outline" disabled={loading} onClick={onCancel}>
                  {cancelLabel}
                </Button>
              </AlertDialogPrimitive.Cancel>
              <Button variant={variant} disabled={loading} onClick={onConfirm}>
                {loading ? 'Memproses...' : confirmLabel}
              </Button>
            </div>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
