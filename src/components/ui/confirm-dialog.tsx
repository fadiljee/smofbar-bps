import * as React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { OctagonAlert } from 'lucide-react';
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
  const isDestructive = variant === 'destructive';

  return (
    <AlertDialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next && !loading) onCancel();
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="dialog-overlay-anim fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px]" />
        <AlertDialogPrimitive.Content
          onEscapeKeyDown={(e) => {
            if (loading) e.preventDefault();
          }}
          className="dialog-content-anim fixed left-1/2 top-1/2 z-[60] -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-[400px] rounded-2xl border border-[#E6E6E6] bg-white dark:border-[#273532] dark:bg-[#161F1D] px-6 py-7 sm:px-7 shadow-[0_24px_60px_-12px_rgba(20,20,20,0.22)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)] overflow-hidden focus:outline-none"
        >
          <div className="flex flex-col items-center text-center">
            <div
              className={`size-14 rounded-full flex items-center justify-center shrink-0 ${
                isDestructive
                  ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300'
                  : 'bg-[#DDF1EC] text-[#0A6E61] dark:bg-[#133530] dark:text-[#5EEAD4]'
              }`}
            >
              <OctagonAlert aria-hidden="true" className="size-7 stroke-[1.9]" />
            </div>

            <AlertDialogPrimitive.Title className="mt-4 text-[18px] font-semibold text-[#1C1C1C] leading-snug">
              {title}
            </AlertDialogPrimitive.Title>

            <AlertDialogPrimitive.Description className="mt-2 max-w-[320px] text-[13.5px] text-[#595959] leading-relaxed">
              {description}
            </AlertDialogPrimitive.Description>

            <div className="mt-6 grid grid-cols-2 gap-3 w-full">
              <AlertDialogPrimitive.Cancel asChild>
                <Button
                  variant="outline"
                  disabled={loading}
                  onClick={onCancel}
                  className="w-full h-11 rounded-xl border border-zinc-300 dark:border-white/15 ring-0 shadow-none"
                >
                  {cancelLabel}
                </Button>
              </AlertDialogPrimitive.Cancel>
              <Button
                variant={variant}
                disabled={loading}
                onClick={onConfirm}
                className={`w-full h-11 rounded-xl shadow-none ${
                  isDestructive ? 'bg-rose-500 hover:bg-rose-600 text-white' : ''
                }`}
              >
                {loading ? 'Memproses...' : confirmLabel}
              </Button>
            </div>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
