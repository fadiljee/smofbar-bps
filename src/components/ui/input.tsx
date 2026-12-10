import * as React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2 text-[14px] text-[#1C1C1C] placeholder:text-[#9B9B9B] file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:border-[#0F9D8A] focus-visible:ring-4 focus-visible:ring-[#DDF1EC] focus-visible:bg-white disabled:cursor-not-allowed disabled:opacity-50 transition',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
