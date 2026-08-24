'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function QuoteSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1.2, 0.5]);

  return (
    <section ref={ref} className="relative py-12 md:py-12 overflow-hidden">
      {/* Crimson glow behind quote */}
      <motion.div
        style={{ scale: glowScale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139,0,0,0.15) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

      {/* Gold particle line accents */}
      <div className="absolute left-1/4 top-1/4 w-px h-32 bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
      <div className="absolute right-1/4 bottom-1/4 w-px h-32 bg-gradient-to-b from-transparent via-gold/20 to-transparent" />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Ornament top */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="gold-line w-20" />
          <span className="font-display text-xs tracking-[0.3em] text-gold/40">KALAM</span>
          <div className="gold-line w-20" />
        </div>

        <motion.blockquote
          initial={{ filter: 'blur(20px)' }}
          whileInView={{ filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <p className="font-serif-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] text-foreground/90">
            <span className="text-crimson-glow text-crimson-bright italic">"Dalam dunia politik,</span>{' '}
            musuh terbesar bukan kebohongan...
          </p>
          <p className="font-serif-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] text-gold-gradient text-gold-glow mt-6 italic">
            melainkan kebenaran yang terlambat."
          </p>
        </motion.blockquote>

        {/* Attribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mt-16"
        >
          <div className="w-12 h-px bg-gold/40" />
          <span className="font-display text-xs tracking-[0.3em] text-gold/50">
            ARSIP KABINET — PASAL VII
          </span>
          <div className="w-12 h-px bg-gold/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
