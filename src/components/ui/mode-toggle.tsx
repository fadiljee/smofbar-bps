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
        'relative size-11 sm:size-9 rounded-full bg-[#F5F5F5] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61] flex items-center justify-center cursor-pointer transition-colors shrink-0 ring-1 ring-black/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]',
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
