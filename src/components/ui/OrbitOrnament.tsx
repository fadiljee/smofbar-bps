import React from 'react';
import { cn } from '../../lib/utils';

export interface OrbitOrnamentProps {
  className?: string;
  animated?: boolean;
}

export function OrbitOrnament({
  className,
  animated = false,
}: OrbitOrnamentProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none',
        animated && 'animate-orbit-slow',
        className
      )}
    >
      <ellipse
        cx="200"
        cy="200"
        rx="186"
        ry="108"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(-18 200 200)"
      />
      <path
        d="M332 118 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"
        fill="currentColor"
      />
      <circle cx="72" cy="264" r="3" fill="currentColor" />
    </svg>
  );
}
