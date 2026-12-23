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
    sm: 'rounded-[10px]',
    md: 'rounded-[12px]',
    lg: 'rounded-[14px]',
  },
  circle: {
    sm: 'rounded-full',
    md: 'rounded-full',
    lg: 'rounded-full',
  },
};

const BACKPLATE_RADIUS: Record<LiquidGlassIconSize, string> = {
  sm: 'rounded-[8px]',
  md: 'rounded-[10px]',
  lg: 'rounded-[12px]',
};

const SIZE_VARS: Record<LiquidGlassIconSize, Record<string, string>> = {
  sm: { '--lgi-bp-x': '2px', '--lgi-bp-y': '-2px', '--lgi-bp-rot': '8deg' },
  md: { '--lgi-bp-x': '3px', '--lgi-bp-y': '-2px', '--lgi-bp-rot': '10deg' },
  lg: { '--lgi-bp-x': '4px', '--lgi-bp-y': '-3px', '--lgi-bp-rot': '10deg' },
};

const BACKPLATE_CLASSES: Record<LiquidGlassIconTone, string> = {
  brand: 'bg-[#0B63CE]',
  mint: 'bg-[#0369A1]',
  teal: 'bg-[#0F766E]',
  rose: 'bg-[#B91C1C]',
  dark: 'bg-[#0F172A]',
  neutral: 'bg-[#334155]',
};

export function LiquidGlassIcon({
  tone = 'brand',
  size = 'md',
  shape = 'squircle',
  className,
  children,
}: LiquidGlassIconProps) {
  return (
    <span
      style={SIZE_VARS[size] as React.CSSProperties}
      className={cn(
        'lgi-root',
        SIZE_CLASSES[size],
        RADIUS_CLASSES[shape][size],
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'lgi-backplate',
          shape === 'circle' ? 'rounded-full' : BACKPLATE_RADIUS[size],
          BACKPLATE_CLASSES[tone]
        )}
      />
      <span aria-hidden="true" className="lgi-lens" />
      <span className="lgi-glyph [&>svg]:stroke-[2]">{children}</span>
    </span>
  );
}
