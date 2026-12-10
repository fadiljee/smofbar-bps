import React from 'react';

interface LazyRevealSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  skeletonHeight?: number;
  skeletonVariant?: 'bento' | 'matrix' | 'sage' | 'potret' | 'cards' | 'inline-card';
  loadDelayMs?: number;
  compact?: boolean;
}

/**
 * Wrapper section tanpa artificial skeleton delay agar perpindahan halaman
 * mulus tanpa layout shift (CLS) atau kedipan palsu.
 */
export function LazyRevealSection({
  children,
  id,
  className = '',
}: LazyRevealSectionProps) {
  return (
    <div id={id} className={`w-full ${className}`}>
      {children}
    </div>
  );
}
