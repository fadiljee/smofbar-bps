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

const SIZE_VARS: Record<LiquidGlassIconSize, Record<string, string>> = {
  sm: {
    '--lgi-bp-x': '3px',
    '--lgi-bp-y': '-2.5px',
    '--lgi-bp-rot': '12deg',
  },
  md: {
    '--lgi-bp-x': '4px',
    '--lgi-bp-y': '-3.5px',
    '--lgi-bp-rot': '13deg',
  },
  lg: {
    '--lgi-bp-x': '4.5px',
    '--lgi-bp-y': '-4px',
    '--lgi-bp-rot': '14deg',
  },
};

const TONE_VARS: Record<LiquidGlassIconTone, Record<string, string>> = {
  brand: {
    '--lgi-core-strong': 'rgba(11, 99, 206, 0.86)',
    '--lgi-core-mid': 'rgba(34, 148, 242, 0.56)',
    '--lgi-glow': 'rgba(11, 99, 206, 0.52)',
    '--lgi-shadow': 'rgba(11, 99, 206, 0.32)',
    '--lgi-rim-bottom': 'rgba(11, 99, 206, 0.28)',
  },
  mint: {
    '--lgi-core-strong': 'rgba(14, 116, 244, 0.82)',
    '--lgi-core-mid': 'rgba(56, 168, 255, 0.52)',
    '--lgi-glow': 'rgba(14, 116, 244, 0.48)',
    '--lgi-shadow': 'rgba(14, 116, 244, 0.28)',
    '--lgi-rim-bottom': 'rgba(14, 116, 244, 0.24)',
  },
  teal: {
    '--lgi-core-strong': 'rgba(2, 132, 199, 0.84)',
    '--lgi-core-mid': 'rgba(56, 189, 248, 0.52)',
    '--lgi-glow': 'rgba(2, 132, 199, 0.48)',
    '--lgi-shadow': 'rgba(2, 132, 199, 0.28)',
    '--lgi-rim-bottom': 'rgba(14, 165, 233, 0.26)',
  },
  rose: {
    '--lgi-core-strong': 'rgba(225, 29, 72, 0.84)',
    '--lgi-core-mid': 'rgba(251, 113, 133, 0.52)',
    '--lgi-glow': 'rgba(225, 29, 72, 0.46)',
    '--lgi-shadow': 'rgba(225, 29, 72, 0.28)',
    '--lgi-rim-bottom': 'rgba(244, 63, 94, 0.26)',
  },
  dark: {
    '--lgi-core-strong': 'rgba(30, 41, 59, 0.86)',
    '--lgi-core-mid': 'rgba(71, 85, 105, 0.52)',
    '--lgi-glow': 'rgba(15, 23, 42, 0.52)',
    '--lgi-shadow': 'rgba(15, 23, 42, 0.34)',
    '--lgi-rim-bottom': 'rgba(51, 65, 85, 0.3)',
  },
  neutral: {
    '--lgi-core-strong': 'rgba(37, 99, 235, 0.78)',
    '--lgi-core-mid': 'rgba(96, 165, 250, 0.48)',
    '--lgi-glow': 'rgba(37, 99, 235, 0.42)',
    '--lgi-shadow': 'rgba(37, 99, 235, 0.24)',
    '--lgi-rim-bottom': 'rgba(59, 130, 246, 0.22)',
  },
};

const BACKPLATE_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand: 'bg-gradient-to-br from-[#2B95FF] via-[#0E74F4] to-[#084FB0]',
  mint: 'bg-gradient-to-br from-[#38A8FF] via-[#137DF6] to-[#0B5AD4]',
  teal: 'bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#0369A1]',
  rose: 'bg-gradient-to-br from-rose-400 via-rose-500 to-rose-700',
  dark: 'bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A]',
  neutral: 'bg-gradient-to-br from-[#60A5FA] via-[#3B82F6] to-[#1D4ED8]',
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
  const rootStyle = {
    ...SIZE_VARS[size],
    ...TONE_VARS[tone],
  } as React.CSSProperties;

  return (
    <span
      style={rootStyle}
      className={cn(
        'lgi-root',
        SIZE_CLASSES[size],
        RADIUS_CLASSES[shape][size],
        className
      )}
    >
      {/* Layer 1: vibrant tilted backplate peeking behind top-right edge */}
      <span
        aria-hidden="true"
        className={cn(
          'lgi-backplate',
          shape === 'circle' ? 'rounded-full' : BACKPLATE_RADIUS[size],
          BACKPLATE_CLASSES[tone]
        )}
      />

      {/* Layer 2: frosted translucent lens with optical blue refraction core */}
      <span aria-hidden="true" className="lgi-lens" />

      {/* Layer 3: crisp white foreground icon floating in 3D space */}
      <span
        className={cn(
          'lgi-glyph [&>svg]:stroke-[2.25]',
          ICON_SHADOW_CLASSES[tone]
        )}
      >
        {children}
      </span>
    </span>
  );
}
