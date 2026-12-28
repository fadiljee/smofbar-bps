import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, CircleArrowLeft, RotateCcw } from 'lucide-react';
import { withBasePath } from '../../lib/routes';
import { cn } from '../../lib/utils';
import { ErrorMonsterMascot } from './ErrorMonsterMascot';
import { BpsLogoBadge } from './VisualAssets';

export interface ErrorStatePageProps {
  code: '404' | '500';
  title: string;
  description: string;
  detailMessage?: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  onBrandClick?: () => void;
  headerActionLabel?: string;
  onHeaderAction?: () => void;
  fullScreenOverlay?: boolean;
}

export function ErrorStatePage({
  code,
  title,
  description,
  detailMessage,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  onBrandClick,
  headerActionLabel,
  onHeaderAction,
  fullScreenOverlay = false,
}: ErrorStatePageProps) {
  const prefersReduced = useReducedMotion();
  const isServerError = code === '500';

  return (
    <div
      className={cn(
        'relative min-h-[100dvh] w-full overflow-x-clip flex flex-col justify-between bg-gradient-to-b from-[#7EB8EA] via-[#BCE0FA] to-[#ECF3FC]',
        fullScreenOverlay && 'fixed inset-0 z-50 overflow-y-auto'
      )}
    >
      <img
        src={withBasePath('/images/auth-sky-bg.webp')}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover object-top opacity-92 select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#EDF3FC] via-[#EDF3FC]/92 via-32% to-transparent select-none"
      />

      <header className="relative z-20 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pt-[max(1.25rem,env(safe-area-inset-top,0px))] flex items-center justify-between gap-4">
        {onBrandClick ? (
          <button
            type="button"
            onClick={onBrandClick}
            className="inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 px-3.5 py-1.5 shadow-xs hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] cursor-pointer"
          >
            <BpsLogoBadge className="h-7 w-auto" />
            <span className="font-display font-bold text-[14px] tracking-tight text-[#0F172A]">
              SMOFBAR
            </span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 px-3.5 py-1.5 shadow-xs">
            <BpsLogoBadge className="h-7 w-auto" />
            <span className="font-display font-bold text-[14px] tracking-tight text-[#0F172A]">
              SMOFBAR
            </span>
          </div>
        )}

        {headerActionLabel && onHeaderAction && (
          <button
            type="button"
            onClick={onHeaderAction}
            className="btn-white min-h-11 sm:min-h-10 px-4 text-[13px]"
          >
            {headerActionLabel}
          </button>
        )}
      </header>

      <main
        id="main-content"
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 text-center"
      >
        <div className="relative flex items-end justify-center w-full max-w-[780px] mx-auto select-none pt-4 sm:pt-6">
          <span className="sr-only">Error {code}</span>
          <span
            aria-hidden="true"
            className="font-display font-black leading-[0.82] tracking-[-0.04em] text-[clamp(8.5rem,28vw,22rem)] bg-gradient-to-b from-white via-white/95 to-white/70 bg-clip-text text-transparent drop-shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
          >
            {code}
          </span>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-[-14px] sm:bottom-[-20px] left-1/2 -translate-x-1/2 z-20"
          >
            <ErrorMonsterMascot className="w-[190px] sm:w-[265px] md:w-[305px] h-auto drop-shadow-[0_14px_26px_rgba(15,23,42,0.14)]" />
          </motion.div>
        </div>

        <div className="relative z-20 mt-8 sm:mt-10 max-w-2xl mx-auto space-y-2.5 text-center">
          <h1 className="font-display font-bold text-[#141E36] text-[clamp(1.65rem,3vw+0.8rem,2.65rem)] leading-[1.15] tracking-[-0.025em]">
            {title}
          </h1>
          <p className="max-w-lg mx-auto text-[14px] sm:text-[15.5px] text-[#526075] leading-relaxed">
            {description}
          </p>
          {detailMessage && (
            <p className="mt-2 inline-block max-w-full truncate rounded-xl bg-white/80 border border-[#DCE5F0] px-3.5 py-1.5 text-[12px] font-mono text-[#526075]">
              {detailMessage}
            </p>
          )}
        </div>

        <div className="relative z-20 mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          {isServerError ? (
            <>
              <button
                type="button"
                onClick={onPrimaryAction}
                className="btn-brand min-h-12 px-6 text-[14px]"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                <span>{primaryActionLabel}</span>
              </button>
              {secondaryActionLabel && onSecondaryAction && (
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="btn-white min-h-12 px-6 text-[14px]"
                >
                  <ArrowLeft aria-hidden="true" className="size-4 text-[#0A58CA]" />
                  <span>{secondaryActionLabel}</span>
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="btn-white min-h-12 px-6 text-[14px]"
            >
              <CircleArrowLeft aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>{primaryActionLabel}</span>
            </button>
          )}
        </div>
      </main>

      <footer className="relative z-20 py-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-center text-[12px] font-medium text-[#526075]">
        BPS Kabupaten Bangka Barat · Portal Smart Office (SMOFBAR)
      </footer>
    </div>
  );
}
