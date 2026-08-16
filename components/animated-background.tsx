'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (isMobile) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      twinkle: number;
    };

    const count = Math.min(45, Math.floor((w * h) / 35000));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -Math.random() * 0.3 - 0.05,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let rafId: number;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.02;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const flicker = (Math.sin(p.twinkle) + 1) * 0.5;
        const op = p.opacity * (0.5 + flicker * 0.5);
        const isGold = p.size > 1.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isGold
          ? `rgba(212, 175, 106, ${op})`
          : `rgba(180, 140, 90, ${op * 0.6})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(render);
    };
    render();

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden hidden md:block">
      {/* Base stone texture */}
      <div className="absolute inset-0 bg-[#0B0B0B]" />

      {/* Candi relief radial gradients */}
      <div className="absolute inset-0 candi-texture" />

      {/* Batik kawung pattern */}
      <div className="absolute inset-0 batik-kawung opacity-60" />

      {/* Batik parang diagonal */}
      <div className="absolute inset-0 batik-parang opacity-40" />

      {/* Smoke layers */}
      <div
        className="smoke-layer"
        style={{
          width: '500px',
          height: '500px',
          top: '10%',
          left: '5%',
          background: 'radial-gradient(circle, rgba(139,0,0,0.08), transparent 70%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="smoke-layer"
        style={{
          width: '600px',
          height: '600px',
          top: '40%',
          right: '0%',
          background: 'radial-gradient(circle, rgba(176,141,87,0.05), transparent 70%)',
          animationDelay: '5s',
        }}
      />
      <div
        className="smoke-layer"
        style={{
          width: '400px',
          height: '400px',
          bottom: '10%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(139,0,0,0.06), transparent 70%)',
          animationDelay: '10s',
        }}
      />

      {/* Top spotlight */}
      <div className="spotlight" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Floating dust particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Javanese letter watermarks */}
      <div className="absolute inset-0 flex items-center justify-center javanese-watermark select-none">
        <div className="text-[40vh] leading-none" style={{ fontFamily: 'var(--font-javanese)' }}>
          ꦱꦼꦔ꧀ꦏꦸꦤ꧀ꦲꦶ
        </div>
      </div>
      <div className="absolute top-[20%] left-[8%] javanese-watermark text-7xl" style={{ fontFamily: 'var(--font-javanese)' }}>
        ꦩꦤꦶꦥꦸꦭꦱꦶ
      </div>
      <div className="absolute bottom-[15%] right-[10%] javanese-watermark text-6xl" style={{ fontFamily: 'var(--font-javanese)' }}>
        ꦢꦺꦩꦺꦴꦏꦿꦱꦶ
      </div>
    </div>
  );
}
