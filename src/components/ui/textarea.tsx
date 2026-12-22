import * as React from 'react';
import { cn } from '../../lib/utils';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[84px] w-full rounded-[12px] border border-[#DCE5F0] bg-[#F4F7FB] px-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white dark:border-[#2E4266] dark:bg-[#17233B] dark:text-[#F0F6FC] dark:placeholder:text-[#8EA3C0] dark:focus-visible:border-[#60A5FA] dark:focus-visible:ring-[#60A5FA]/20 dark:focus-visible:bg-[#1A2842] disabled:cursor-not-allowed disabled:opacity-50 transition',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';
