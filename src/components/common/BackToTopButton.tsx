import React, { useEffect, useState } from 'react';
import { ArrowUp as ArrowUpIcon } from 'lucide-react';

interface BackToTopButtonProps {
  hideOnXl?: boolean;
}

export function BackToTopButton({ hideOnXl = false }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className={`fixed bottom-6 right-5 z-40 size-11 rounded-full bg-[#0F172A]/72 backdrop-blur-xl backdrop-saturate-150 hover:bg-[#0B63CE]/90 text-white shadow-[0_12px_28px_-6px_rgba(8,13,24,0.38),inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-1px_1px_rgba(125,211,252,0.28)] ring-1 ring-white/30 flex items-center justify-center cursor-pointer transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 active:scale-95 ${
        hideOnXl ? 'xl:hidden ' : ''
      }${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUpIcon className="size-4 stroke-[2.2]" aria-hidden="true" />
    </button>
  );
}
