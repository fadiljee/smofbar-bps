import * as React from 'react';
import { cn } from '../../lib/utils';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[84px] w-full rounded-[12px] border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2.5 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] focus-visible:outline-none focus-visible:border-[#0A6E61] focus-visible:ring-4 focus-visible:ring-[#DDF1EC] focus-visible:bg-white disabled:cursor-not-allowed disabled:opacity-50 transition',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';
