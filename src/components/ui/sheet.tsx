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
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
        <DialogPrimitive.Content
          className={cn(
            'fixed inset-y-0 left-0 z-50 bg-white h-full w-full max-w-[290px] shadow-2xl border-r border-[#E6E6E6] flex flex-col overflow-hidden focus:outline-none',
            className
          )}
        >
          {(title || description) ? (
            <div className="px-6 py-5 border-b border-[#E6E6E6] flex items-start justify-between gap-3 shrink-0">
              <div className="space-y-1">
                {title ? (
                  <DialogPrimitive.Title className="text-base font-semibold text-[#1C1C1C]">
                    {title}
                  </DialogPrimitive.Title>
                ) : (
                  <DialogPrimitive.Title className="sr-only">Panel</DialogPrimitive.Title>
                )}
                {description && (
                  <DialogPrimitive.Description className="text-sm text-[#6B6B6B]">
                    {description}
                  </DialogPrimitive.Description>
                )}
              </div>
              <DialogPrimitive.Close
                type="button"
                aria-label="Tutup panel"
                className="rounded-md p-1.5 text-[#525252] hover:bg-[#F5F5F5] hover:text-[#1C1C1C] cursor-pointer"
              >
                <X aria-hidden="true" className="size-4" />
              </DialogPrimitive.Close>
            </div>
          ) : (
            <DialogPrimitive.Title className="sr-only">Panel</DialogPrimitive.Title>
          )}
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
