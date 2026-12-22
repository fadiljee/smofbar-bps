import React from 'react';
import { cn } from '../../lib/utils';

export type LiquidGlassIconTone = 'brand' | 'mint' | 'dark' | 'teal' | 'rose' | 'neutral';
export type LiquidGlassIconSize = 'sm' | 'md' | 'lg';

interface LiquidGlassIconProps {
  tone?: LiquidGlassIconTone;
  size?: LiquidGlassIconSize;
  className?: string;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<LiquidGlassIconSize, string> = {
  sm: 'size-9 rounded-[11px]',
  md: 'size-10 rounded-[13px]',
  lg: 'size-11 rounded-[14px]',
};

const TONE_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand:
    'bg-gradient-to-br from-[#109684]/90 via-[#0A6E61]/92 to-[#064A41]/96 text-white shadow-[0_8px_18px_-6px_rgba(10,110,97,0.48),inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-1px_1px_rgba(0,0,0,0.22)] ring-1 ring-white/25',
  mint:
    'bg-gradient-to-br from-white/90 via-[#DDF1EC]/85 to-[#BEE6DC]/75 dark:from-[#1A3F3A]/95 dark:via-[#122E2A]/95 dark:to-[#0C211E]/95 text-[#0A6E61] dark:text-[#7EE3D4] shadow-[0_8px_18px_-8px_rgba(10,110,97,0.28),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(10,110,97,0.12)] dark:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(126,227,212,0.22),inset_0_-1px_1px_rgba(0,0,0,0.35)] ring-1 ring-[#0A6E61]/12 dark:ring-[#4DB6AC]/25',
  dark:
    'bg-gradient-to-br from-[#343434]/90 via-[#1C1C1C]/94 to-[#0D0D0D]/98 text-white shadow-[0_8px_18px_-6px_rgba(20,20,20,0.45),inset_0_1px_1px_rgba(255,255,255,0.38),inset_0_-1px_1px_rgba(0,0,0,0.35)] ring-1 ring-white/20',
  teal:
    'bg-gradient-to-br from-[#65CFC3]/90 via-[#38A79B]/92 to-[#1B7B71]/95 text-white shadow-[0_8px_18px_-6px_rgba(27,123,113,0.42),inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-1px_1px_rgba(0,0,0,0.18)] ring-1 ring-white/30',
  rose:
    'bg-gradient-to-br from-rose-400/92 via-rose-500/94 to-rose-700/96 text-white shadow-[0_8px_18px_-6px_rgba(190,18,60,0.45),inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-1px_1px_rgba(0,0,0,0.22)] ring-1 ring-white/25',
  neutral:
    'bg-gradient-to-br from-white/92 via-[#F3F3F3]/85 to-[#E5E5E5]/78 dark:from-[#2A3734]/95 dark:via-[#1F2A27]/95 dark:to-[#161F1D]/95 text-[#1C1C1C] dark:text-[#EEF4F2] shadow-[0_8px_18px_-8px_rgba(20,20,20,0.18),inset_0_1px_1px_rgba(255,255,255,0.96),inset_0_-1px_1px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.14),inset_0_-1px_1px_rgba(0,0,0,0.35)] ring-1 ring-black/8 dark:ring-white/15',
};

export function LiquidGlassIcon({
  tone = 'mint',
  size = 'md',
  className,
  children,
}: LiquidGlassIconProps) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 overflow-hidden backdrop-blur-xl backdrop-saturate-150 transition-transform duration-200',
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/45 via-white/10 to-transparent dark:from-white/15 dark:via-white/5"
      />
      <span className="relative z-10 inline-flex items-center justify-center drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
        {children}
      </span>
    </span>
  );
}
