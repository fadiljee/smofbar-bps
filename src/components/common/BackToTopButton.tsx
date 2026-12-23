import React, { useEffect, useState } from 'react';
import { ArrowUp as ArrowUpIcon } from 'lucide-react';

interface BackToTopButtonProps {
  hideOnXl?: boolean;
}

export function BackToTopButton({ hideOnXl = false }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      setVisible(window.scrollY > 420);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Kembali ke atas"
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] right-5 z-40 size-11 rounded-full bg-[#0F172A] hover:bg-[#0B63CE] text-white shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)] ring-1 ring-white/20 flex items-center justify-center transition-[background-color,transform,opacity] duration-150 active:scale-95 ${
        hideOnXl ? 'xl:hidden ' : ''
      }${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <ArrowUpIcon className="size-4" aria-hidden="true" />
    </button>
  );
}
