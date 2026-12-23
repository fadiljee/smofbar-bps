import * as React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-[12px] border border-[#7A8CA3] bg-[#F4F7FB] px-3.5 py-2 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white disabled:cursor-not-allowed disabled:opacity-50 transition-[background-color,border-color,box-shadow]',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
