'use client';

import { useEffect, useState } from 'react';

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 800 && window.scrollY < document.body.scrollHeight - 1200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => document.querySelector('#manifesto')?.scrollIntoView({ behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 lg:hidden glow-btn px-5 py-3 rounded-sm font-display text-xs tracking-[0.15em] text-gold-bright magnetic"
      data-cursor="hover"
    >
      SINGKAP TABIR
    </button>
  );
}
