import React, { useMemo } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { usePortalPages } from '../../context/PortalContext';
import { MORE_MENU_ITEMS, PAGES_META } from '../../data/portalData';
import { NavItem, PageId } from '../../types';

interface MoreMenuOverlayProps {
  isOpen: boolean;
  currentPage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

const SLUG_TO_PAGE_ID: Record<string, PageId> = {
  'subbagian-umum': '02',
  'manajemen-sdm': '03',
  'statistik-sosial': '04',
  'statistik-produksi': '05',
  'statistik-distribusi': '06',
  nerwilis: '07',
  pti: '08',
  'manajemen-lapangan-dan-mitra': '09',
  'pembinaan-sektoral': '10',
  'reformasi-birokrasi': '11',
  humas: '12',
  inovasi: '13',
  'analisis-evaluasi': '14',
};

export function MoreMenuOverlay({
  isOpen,
  currentPage,
  onClose,
  onNavigate,
}: MoreMenuOverlayProps) {
  const { pages: portalPages } = usePortalPages();

  const { items, showEvalButton } = useMemo<{ items: NavItem[]; showEvalButton: boolean }>(() => {
    if (portalPages.length === 0) {
      return { items: MORE_MENU_ITEMS, showEvalButton: true };
    }
    const inovasiInPrimary = portalPages.some((p) => p.slug === 'inovasi' && !p.in_more_menu);
    const evalInPrimary = portalPages.some((p) => p.slug === 'analisis-evaluasi' && !p.in_more_menu);

    const dynamic = portalPages
      .filter((p) => p.in_more_menu && p.slug !== 'analisis-evaluasi' && Boolean(SLUG_TO_PAGE_ID[p.slug]))
      .toSorted((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((p) => {
        const id = SLUG_TO_PAGE_ID[p.slug];
        return { id, label: p.title || PAGES_META[id]?.shortTitle || p.slug, code: id };
      });
    if (!inovasiInPrimary && !dynamic.some((i) => i.id === '13')) {
      dynamic.push({ id: '13', label: 'Inovasi', code: '13' });
    }
    return {
      items: dynamic,
      showEvalButton: !evalInPrimary,
    };
  }, [portalPages]);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onClose();
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay-anim fixed inset-0 z-50 bg-[#0F172A]/30" />
        <DialogPrimitive.Content
          aria-label="Menu lainnya"
          className="liquid-glass-popover dialog-content-anim fixed right-4 top-20 z-50 sm:right-8 lg:right-[72px] w-[min(360px,calc(100vw-2rem))] max-h-[82dvh] overflow-y-auto rounded-[20px] p-4 flex flex-col gap-2 focus:outline-none"
        >
          <div className="border-b border-[#DCE5F0] w-full pb-3 mb-1 flex items-center justify-between gap-2">
            <DialogPrimitive.Title className="font-semibold text-[#0F172A] text-[13px]">
              Menu lainnya ({items.length + (showEvalButton ? 1 : 0)} kanal)
            </DialogPrimitive.Title>
            <DialogPrimitive.Close
              type="button"
              aria-label="Tutup menu lainnya"
              className="bg-[#EDF3FA] hover:bg-[#DCE5F0] text-[#0F172A] rounded-xl min-h-11 sm:min-h-8 px-3 inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors"
            >
              <span>Tutup</span>
              <X className="size-3.5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <div className="flex flex-col gap-1.5">
            {items.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelect(item.id)}
                  className={`${
                    active
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-white hover:bg-[#E8F3FF] text-[#0F172A] border border-[#DCE5F0]'
                  } rounded-xl w-full min-h-11 sm:min-h-10 px-3 py-2 flex items-center justify-between text-left transition-colors`}
                >
                  <span className="font-medium text-[13px] truncate">{item.label}</span>
                  <span
                    className={`text-[12px] tabular-nums shrink-0 ml-2 ${
                      active ? 'text-white' : 'text-[#526075]'
                    }`}
                  >
                    {item.code}
                  </span>
                </button>
              );
            })}

            {showEvalButton && (
              <button
                type="button"
                aria-current={currentPage === '14' ? 'page' : undefined}
                onClick={() => handleSelect('14')}
                className={`${
                  currentPage === '14'
                    ? 'bg-[#0B63CE] text-white'
                    : 'bg-[#E8F3FF] hover:bg-[#D6E9FF] text-[#0A58CA] border border-[#93C5FD]'
                } rounded-xl w-full min-h-11 sm:min-h-10 px-3 py-2 mt-1 flex items-center justify-between text-left transition-colors`}
              >
                <span className="font-semibold text-[13px]">
                  Analisis Evaluasi SMOFBAR
                </span>
                <span className="text-[12px] font-semibold tabular-nums shrink-0 ml-2">
                  14
                </span>
              </button>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
