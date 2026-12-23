import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Dialog } from './dialog';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  side?: 'right' | 'left';
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Sheet({
  open,
  onClose,
  side = 'right',
  title,
  description,
  children,
  footer,
  className,
  bodyClassName,
}: SheetProps) {
  if (side !== 'left') {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        title={title}
        description={description}
        footer={footer}
        className={className}
        bodyClassName={bodyClassName}
      >
        {children}
      </Dialog>
    );
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay-anim fixed inset-0 z-50 bg-[#0F172A]/45" />
        <DialogPrimitive.Content
          className={cn(
            'fixed inset-y-0 left-0 z-50 bg-white h-[100dvh] w-[min(300px,88vw)] shadow-2xl border-r border-[#DCE5F0] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom,0px)] focus:outline-none',
            className
          )}
        >
          <div className="px-4 py-3 border-b border-[#DCE5F0] flex items-center justify-between gap-2 shrink-0">
            <div className="space-y-0.5 min-w-0">
              <DialogPrimitive.Title
                className={cn('text-[15px] font-semibold text-[#0F172A] truncate', !title && 'sr-only')}
              >
                {title || 'Menu navigasi'}
              </DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description className="text-[12px] text-[#526075]">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close
              type="button"
              aria-label="Tutup panel"
              className="rounded-xl min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center text-[#526075] hover:bg-[#E8F3FF] hover:text-[#0A58CA] shrink-0"
            >
              <X aria-hidden="true" className="size-4" />
            </DialogPrimitive.Close>
          </div>
          <div className={cn('flex-1 min-h-0 overflow-y-auto p-4', bodyClassName)}>
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
