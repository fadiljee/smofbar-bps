import React, { useEffect } from 'react';
import { XMarkIcon as X } from '@heroicons/react/24/outline';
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
}

export function Sheet({
  open,
  onClose,
  side = 'right',
  title,
  description,
  children,
  className,
}: SheetProps) {
  useEffect(() => {
    if (!open || side !== 'left') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, side, onClose]);

  if (side !== 'left') {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        title={title}
        description={description}
        className={className}
      >
        {children}
      </Dialog>
    );
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] flex"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'relative bg-white h-full w-full max-w-[290px] mr-auto shadow-2xl border-r border-slate-200 flex flex-col overflow-hidden',
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || description) && (
          <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
            <div className="space-y-1">
              {title && <h2 className="text-base font-semibold text-slate-950">{title}</h2>}
              {description && <p className="text-sm text-slate-500">{description}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel"
              className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}
