import * as React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-[12px] border border-[#DCE5F0] bg-[#F4F7FB] px-3.5 py-2 text-[14px] text-[#0F172A] placeholder:text-[#526075] file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white dark:border-[#2E4266] dark:bg-[#17233B] dark:text-[#F0F6FC] dark:placeholder:text-[#8EA3C0] dark:focus-visible:border-[#60A5FA] dark:focus-visible:ring-[#60A5FA]/20 dark:focus-visible:bg-[#1A2842] disabled:cursor-not-allowed disabled:opacity-50 transition',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
