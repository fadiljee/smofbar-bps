import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Search, X } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../../data/portalData';
import { PageId } from '../../types';

interface MobileMenuPopoverProps {
  isOpen: boolean;
  currentPage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
  onOpenSearch?: () => void;
}

export function MobileMenuPopover({
  isOpen,
  currentPage,
  onClose,
  onNavigate,
  onOpenSearch,
}: MobileMenuPopoverProps) {
  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onClose();
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay-anim fixed inset-0 z-50 bg-[#0F172A]/40" />
        <DialogPrimitive.Content
          aria-label="Menu navigasi SMOFBAR"
          className="liquid-glass-popover dialog-content-anim fixed right-4 top-20 z-50 w-[min(340px,calc(100vw-2rem))] max-h-[82dvh] overflow-y-auto rounded-[20px] p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] flex flex-col gap-2 focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-[#DCE5F0] pb-3 mb-1 gap-2">
            <DialogPrimitive.Title className="font-semibold text-[13px] text-[#0F172A]">
              Navigasi SMOFBAR ({ORDERED_PAGE_IDS.length} kanal)
            </DialogPrimitive.Title>
            <DialogPrimitive.Close
              type="button"
              aria-label="Tutup menu navigasi"
              className="bg-[#0B63CE] hover:bg-[#0952AB] text-white font-semibold text-[12px] min-h-11 px-3.5 rounded-xl inline-flex items-center gap-1.5 transition-colors shrink-0"
            >
              <span>Tutup</span>
              <X className="size-3.5 text-white" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          {onOpenSearch && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="sm:hidden w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#7A8CA3] text-[#334155] flex items-center gap-2 text-[13px] font-medium mb-1"
            >
              <Search className="size-4 text-[#0A58CA] shrink-0" aria-hidden="true" />
              <span>Cari halaman atau layanan</span>
            </button>
          )}

          <nav aria-label="Daftar kanal" className="flex flex-col gap-1.5">
            {ORDERED_PAGE_IDS.map((id) => {
              const meta = PAGES_META[id];
              const active = currentPage === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelect(id)}
                  className={`${
                    active
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-white hover:bg-[#E8F3FF] text-[#0F172A] border border-[#DCE5F0]'
                  } rounded-xl min-h-11 px-3.5 py-2 flex items-center justify-between text-left transition-colors`}
                >
                  <span className="font-medium text-[13px]">{meta.title}</span>
                  <span
                    className={`text-[12px] tabular-nums shrink-0 ml-2 ${
                      active ? 'text-white' : 'text-[#526075]'
                    }`}
                  >
                    {meta.code}
                  </span>
                </button>
              );
            })}
          </nav>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
