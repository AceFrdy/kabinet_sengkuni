'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [dotPos, setDotPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;
    setEnabled(isDesktop);
    if (!isDesktop) return;

    let ringX = 0;
    let ringY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setDotPos({ x: mouseX, y: mouseY });
      setVisible(true);

      const target = e.target as HTMLElement;
      setHovering(
        target.closest('a, button, [data-cursor="hover"], input, textarea') !== null
      );
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      setRingPos({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${dotPos.x - 3}px, ${dotPos.y - 3}px)`,
          opacity: visible ? 1 : 0,
        }}
      />
      <div
        className={`cursor-ring ${hovering ? 'hovering' : ''}`}
        style={{
          transform: `translate(${ringPos.x - 19}px, ${ringPos.y - 19}px)`,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
