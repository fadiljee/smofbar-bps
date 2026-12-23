import React from 'react';
import { cn } from '../../lib/utils';

export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn('eyebrow', className)}>{children}</p>;
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn('text-left', className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          'font-display font-medium text-[#0F172A] dark:text-[#F0F6FC] mt-2',
          titleClassName
        )}
        style={{ fontSize: 'var(--fs-section)' }}
      >
        {title}
      </h2>
      {description ? (
        <p
          className="font-jakarta text-[#526075] dark:text-[#8EA3C0] mt-3 leading-relaxed max-w-xl"
          style={{ fontSize: 'var(--fs-lead)' }}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
