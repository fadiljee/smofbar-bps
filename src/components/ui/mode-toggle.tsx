import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../theme/ThemeProvider';

interface ModeToggleProps {
  className?: string;
}

export function ModeToggle({ className }: ModeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
      title={isDark ? 'Mode Terang' : 'Mode Gelap'}
      className={cn(
        'relative size-11 sm:size-9 rounded-full bg-[#F4F7FB] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] flex items-center justify-center cursor-pointer transition-colors shrink-0 ring-1 ring-black/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
        className
      )}
    >
      <Sun
        aria-hidden="true"
        className={`size-4 transition-transform duration-200 ${
          isDark ? 'scale-100 rotate-0 text-amber-300' : 'scale-0 -rotate-90 absolute'
        }`}
      />
      <Moon
        aria-hidden="true"
        className={`size-4 transition-transform duration-200 ${
          isDark ? 'scale-0 rotate-90 absolute' : 'scale-100 rotate-0'
        }`}
      />
    </button>
  );
}
