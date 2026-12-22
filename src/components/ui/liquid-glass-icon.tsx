import React from 'react';
import { cn } from '../../lib/utils';

export type LiquidGlassIconTone = 'brand' | 'mint' | 'dark' | 'teal' | 'rose' | 'neutral';
export type LiquidGlassIconSize = 'sm' | 'md' | 'lg';
export type LiquidGlassIconShape = 'squircle' | 'circle';

interface LiquidGlassIconProps {
  tone?: LiquidGlassIconTone;
  size?: LiquidGlassIconSize;
  shape?: LiquidGlassIconShape;
  className?: string;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<LiquidGlassIconSize, string> = {
  sm: 'size-9',
  md: 'size-10',
  lg: 'size-11',
};

const RADIUS_CLASSES: Record<LiquidGlassIconShape, Record<LiquidGlassIconSize, string>> = {
  squircle: {
    sm: 'rounded-[11px]',
    md: 'rounded-[13px]',
    lg: 'rounded-[14px]',
  },
  circle: {
    sm: 'rounded-full',
    md: 'rounded-full',
    lg: 'rounded-full',
  },
};

const BACKPLATE_RADIUS: Record<LiquidGlassIconSize, string> = {
  sm: 'rounded-[9px]',
  md: 'rounded-[11px]',
  lg: 'rounded-[12px]',
};

const BACKPLATE_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand: 'bg-gradient-to-br from-[#2B95FF] via-[#0E74F4] to-[#0852C4]',
  mint: 'bg-gradient-to-br from-[#38A8FF] via-[#137DF6] to-[#0B5AD4]',
  teal: 'bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#0369A1]',
  rose: 'bg-gradient-to-br from-rose-400 via-rose-500 to-rose-700',
  dark: 'bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A]',
  neutral: 'bg-gradient-to-br from-[#60A5FA] via-[#3B82F6] to-[#1D4ED8]',
};

const LENS_TINT_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand:
    'from-white/62 via-white/26 to-[#DBEAFE]/48 dark:from-white/22 dark:via-white/10 dark:to-[#38BDF8]/18',
  mint:
    'from-white/66 via-white/28 to-[#E0F2FE]/52 dark:from-white/22 dark:via-white/10 dark:to-[#60A5FA]/20',
  teal:
    'from-white/62 via-white/26 to-[#BAE6FD]/48 dark:from-white/22 dark:via-white/10 dark:to-[#38BDF8]/22',
  rose:
    'from-white/62 via-white/24 to-rose-100/48 dark:from-white/22 dark:via-white/10 dark:to-rose-400/20',
  dark:
    'from-white/52 via-white/20 to-slate-200/38 dark:from-white/20 dark:via-white/8 dark:to-slate-400/18',
  neutral:
    'from-white/68 via-white/30 to-[#EFF6FF]/52 dark:from-white/22 dark:via-white/10 dark:to-[#93C5FD]/18',
};

const ICON_SHADOW_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand: 'drop-shadow-[0_1.5px_3px_rgba(8,66,160,0.52)]',
  mint: 'drop-shadow-[0_1.5px_3px_rgba(11,90,212,0.5)]',
  teal: 'drop-shadow-[0_1.5px_3px_rgba(3,105,161,0.52)]',
  rose: 'drop-shadow-[0_1.5px_3px_rgba(159,18,57,0.52)]',
  dark: 'drop-shadow-[0_1.5px_3px_rgba(15,23,42,0.6)]',
  neutral: 'drop-shadow-[0_1.5px_3px_rgba(29,78,216,0.48)]',
};

export function LiquidGlassIcon({
  tone = 'mint',
  size = 'md',
  shape = 'squircle',
  className,
  children,
}: LiquidGlassIconProps) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 overflow-visible isolate select-none',
        SIZE_CLASSES[size],
        className
      )}
    >
      {/* Layer 1: vibrant tilted backplate peeking behind top-right edge */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-[2px] -z-10 translate-x-[3px] -translate-y-[2.5px] rotate-[12deg] shadow-[0_8px_18px_-6px_rgba(14,116,244,0.45)] transition-transform duration-200 group-hover:rotate-[16deg] group-hover:translate-x-[3.5px] group-hover:-translate-y-[3px]',
          BACKPLATE_RADIUS[size],
          BACKPLATE_CLASSES[tone]
        )}
      />

      {/* Layer 2: frosted translucent front lens */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-0 bg-gradient-to-br backdrop-blur-md backdrop-saturate-150 ring-1 ring-white/85 dark:ring-white/32 shadow-[0_8px_18px_-6px_rgba(14,116,244,0.3),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1.5px_2px_rgba(14,116,244,0.22)] dark:shadow-[0_8px_18px_-6px_rgba(0,0,0,0.55),inset_0_1.5px_2px_rgba(255,255,255,0.35),inset_0_-1.5px_2px_rgba(56,189,248,0.25)]',
          RADIUS_CLASSES[shape][size],
          LENS_TINT_CLASSES[tone]
        )}
      />

      {/* Layer 3: crisp white foreground icon */}
      <span
        className={cn(
          'relative z-10 inline-flex items-center justify-center text-white [&>svg]:stroke-[2.2]',
          ICON_SHADOW_CLASSES[tone]
        )}
      >
        {children}
      </span>
    </span>
  );
}
