import React from 'react';
import { motion } from 'motion/react';
import { BpsLogoBadge } from '../common/VisualAssets';
import { withBasePath } from '../../lib/routes';
import { cn } from '../../lib/utils';

interface AuthSkyLayoutProps {
  headerAction?: React.ReactNode;
  cardClassName?: string;
  children: React.ReactNode;
}

export function AuthSkyLayout({
  headerAction,
  cardClassName,
  children,
}: AuthSkyLayoutProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip flex flex-col justify-between bg-gradient-to-b from-[#A7D4F6] via-[#CBE6FB] to-[#EEF7FE]">
      <img
        src={withBasePath('/images/auth-sky-bg.webp')}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover object-center select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute left-1/2 top-[54%] size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/55" />
        <div className="absolute left-1/2 top-[54%] size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/55" />
        <div className="absolute left-1/2 top-[54%] size-[1040px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/35" />
      </div>

      <header className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pt-[max(1.25rem,env(safe-area-inset-top,0px))] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BpsLogoBadge className="h-8 w-auto shrink-0" />
          <span className="font-display font-semibold text-[15px] text-[#0F172A] tracking-tight">
            SMOFBAR
          </span>
        </div>
        {headerAction}
      </header>

      <main
        id="main-content"
        className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 sm:py-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'auth-sky-card w-full max-w-[420px] rounded-[28px] px-6 py-7 sm:px-8 sm:py-9',
            cardClassName
          )}
        >
          {children}
        </motion.div>
      </main>

      <footer className="relative z-10 py-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-center text-[12px] font-medium text-[#334155]">
        BPS Kabupaten Bangka Barat · Portal Smart Office (SMOFBAR)
      </footer>
    </div>
  );
}
