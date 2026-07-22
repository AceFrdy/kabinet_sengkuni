'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Eye } from 'lucide-react';

const SUBTITLE = 'Di balik setiap keputusan, selalu ada tangan yang tak terlihat.';

export default function Hero() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= SUBTITLE.length) {
        setTyped(SUBTITLE.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
        setDone(true);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  const scrollToManifesto = () => {
    document.querySelector('#manifesto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax scene background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        {/* Red window glow at back */}
        <div
          className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[70%] h-[55%]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(139,0,0,0.35) 0%, rgba(139,0,0,0.15) 40%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />

        {/* Large window frame */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[65%] h-[50%] border border-gold/15">
          <div className="absolute inset-0 grid grid-cols-5 grid-rows-3">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="border border-gold/10" />
            ))}
          </div>
          {/* Red light from window */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(139,0,0,0.25) 0%, rgba(139,0,0,0.08) 100%)',
            }}
          />
        </div>

        {/* Long meeting table */}
        <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[80%] max-w-4xl">
          {/* Table surface */}
          <div
            className="h-32 mx-auto"
            style={{
              background:
                'linear-gradient(180deg, rgba(27,27,27,0.9) 0%, rgba(18,18,18,0.95) 50%, rgba(11,11,11,0.98) 100%)',
              transform: 'perspective(400px) rotateX(55deg)',
              transformOrigin: 'bottom center',
              boxShadow: '0 -20px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* Table reflection sheen */}
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
          </div>

          {/* Empty chairs silhouette along the table */}
          <div className="flex justify-around items-end -mt-20 px-8">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="w-12 h-20 rounded-t-lg"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(27,27,27,0.8) 0%, rgba(11,11,11,0.95) 100%)',
                  boxShadow: '0 0 20px rgba(0,0,0,0.6)',
                  border: '1px solid rgba(176,141,87,0.08)',
                  borderTopWidth: '2px',
                }}
              />
            ))}
          </div>

          {/* Mysterious silhouette at head of table */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2">
            <div
              className="w-24 h-32 rounded-t-full"
              style={{
                background:
                  'radial-gradient(ellipse at top, rgba(20,20,20,0.98) 0%, rgba(11,11,11,1) 60%, transparent 100%)',
                boxShadow:
                  '0 0 40px rgba(139,0,0,0.2), 0 0 80px rgba(0,0,0,0.8)',
                filter: 'blur(1px)',
              }}
            />
            {/* Crimson eye glow */}
            <div
              className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-3 rounded-full"
              style={{
                background: 'radial-gradient(ellipse, rgba(180,30,30,0.6), transparent 70%)',
                filter: 'blur(4px)',
                animation: 'glow-pulse 3s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        {/* Floor reflection */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[20%]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(11,11,11,0.9) 100%)',
          }}
        />
      </motion.div>

      {/* Content overlay */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="gold-line w-24" />
          <Eye className="w-5 h-5 text-gold/60" strokeWidth={1} />
          <div className="gold-line w-24" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: 'blur(15px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.08em] text-gold-gradient text-gold-glow"
        >
          KABINET
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 40, filter: 'blur(15px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="font-serif-display text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-light tracking-[0.04em] text-foreground/90 -mt-2 md:-mt-6"
        >
          Sengkuni
        </motion.h2>

        {/* Subtitle with typing */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="font-serif-display text-lg sm:text-xl md:text-2xl text-foreground/60 italic mt-8 min-h-[2em]"
        >
          <span>{typed}</span>
          {!done && <span className="typing-cursor">&nbsp;</span>}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <MagneticButton onClick={scrollToManifesto} primary>
            Singkap Tabir
          </MagneticButton>
          <MagneticButton onClick={scrollToManifesto}>
            Masuk ke Ruang Sidang
          </MagneticButton>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2 }}
          className="text-xs text-muted-foreground/40 mt-16 max-w-xl mx-auto leading-relaxed"
        >
          Karya fiksi satir politik. Bukan representasi tokoh, partai, atau institusi nyata.
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-display tracking-[0.2em] text-gold/40">GULIRKAN</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-5 h-5 text-gold/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function MagneticButton({
  children,
  onClick,
  primary,
}: {
  children: React.ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    btn.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    btn.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const handleLeave = () => {
    const btn = ref.current;
    if (!btn) return;
    btn.style.transform = 'translate(0, 0)';
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`magnetic glow-btn px-8 py-4 rounded-sm font-display tracking-[0.15em] text-sm transition-all duration-300 ${
        primary
          ? 'text-gold-bright hover:text-white'
          : 'text-foreground/70 hover:text-gold-bright'
      }`}
    >
      {children}
    </button>
  );
}
