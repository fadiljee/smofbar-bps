import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export const DialogRoot = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'dialog-overlay-anim fixed inset-0 z-50 bg-[#0F172A]/45',
      className
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

export const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        'dialog-content-anim fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-2xl max-h-[88dvh] bg-white rounded-[20px] shadow-2xl border border-[#DCE5F0] overflow-hidden flex flex-col focus:outline-none',
        className
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

export const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-base font-semibold text-[#0F172A] leading-snug', className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

export const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-[13px] text-[#526075]', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
  bodyClassName,
}: DialogProps) {
  return (
    <DialogRoot open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className={className}>
        {(title || description) ? (
          <div className="px-4 sm:px-6 py-4 border-b border-[#DCE5F0] flex items-start justify-between gap-3 shrink-0">
            <div className="space-y-0.5 min-w-0">
              {title ? (
                <DialogTitle>{title}</DialogTitle>
              ) : (
                <DialogTitle className="sr-only">Dialog</DialogTitle>
              )}
              {description && <DialogDescription>{description}</DialogDescription>}
            </div>
            <DialogClose
              type="button"
              aria-label="Tutup dialog"
              className="rounded-xl min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 inline-flex items-center justify-center text-[#526075] hover:bg-[#E8F3FF] hover:text-[#0A58CA] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]"
            >
              <X aria-hidden="true" className="size-4" />
            </DialogClose>
          </div>
        ) : (
          <DialogTitle className="sr-only">Dialog</DialogTitle>
        )}
        <div className={cn('flex-1 min-h-0 overflow-y-auto p-4 sm:p-6', bodyClassName)}>
          {children}
        </div>
        {footer && (
          <div className="shrink-0 border-t border-[#DCE5F0] bg-white px-4 sm:px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] flex flex-wrap items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </DialogContent>
    </DialogRoot>
  );
}
