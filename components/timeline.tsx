'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Crown, Scroll, Newspaper, Tv, Globe, Cpu, Clock } from 'lucide-react';

type Era = {
  period: string;
  title: string;
  desc: string;
  icon: typeof Crown;
};

const eras: Era[] = [
  {
    period: 'Abad IX — XIV',
    title: 'Era Kerajaan',
    desc: 'Intrik istana lahir di balik dinding batu candi. Sengkuni adalah penasihat yang berbisik ke telinga raja, menggerakkan keputusan tanpa pernah menyentuh singgasana.',
    icon: Crown,
  },
  {
    period: 'Abad XV — XVIII',
    title: 'Era Penjajahan',
    desc: 'Politik etis menjadi alat. Setiap janji perbaikan membawa ikatan baru. Divide et impera adalah warisan Sengkuni yang diperhalus dengan tinta kolonial.',
    icon: Scroll,
  },
  {
    period: 'Abad XIX — XX',
    title: 'Era Media Cetak',
    desc: 'Koran menjadi panggung baru. Narasi dicetak ribuan kali sehari. Kebenaran adalah apa yang mesin cetak pilih untuk beredar di pagi hari.',
    icon: Newspaper,
  },
  {
    period: '1960 — 2000',
    title: 'Era Televisi',
    desc: 'Layar mempersembahkan wajah yang dipilih. Setiap senyum disutradarai, setiap air mata dijadwalkan. Demokrasi tampak hidup di layar kaca.',
    icon: Tv,
  },
  {
    period: '2000 — 2020',
    title: 'Era Internet',
    desc: 'Setiap orang memiliki panggung. Setiap kebohongan memiliki audiens. Sengkuni tidak perlu lagi berbisik — ia bisa mengetik dari ruang mana pun.',
    icon: Globe,
  },
  {
    period: '2020 — Kini',
    title: 'Era Algoritma',
    desc: 'Manipulasi kini otomatis. Algoritma memutuskan apa yang kamu lihat, kapan kamu marah, dan kapan kamu lupa. Sengkuni telah menjadi kode.',
    icon: Cpu,
  },
];

export default function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={ref} id="kronik-era" className="relative py-32 md:py-48 overflow-hidden">
      {/* Javanese watermark */}
      <div
        className="absolute top-1/2 left-4 -translate-y-1/2 text-7xl javanese-watermark pointer-events-none hidden md:block"
        style={{ fontFamily: 'var(--font-javanese)' }}
      >
        ꦧꦧ꧀ꦢꦸꦤꦶꦪ
      </div>
      <div
        className="absolute top-1/3 right-4 text-6xl javanese-watermark pointer-events-none hidden md:block"
        style={{ fontFamily: 'var(--font-javanese)' }}
      >
        ꦗꦩꦤ꧀ꦤ
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="gold-line w-16" />
            <Clock className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            KRONIK
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Dari istana batu hingga kode algoritma
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line track */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/10 -translate-x-1/2" />
          {/* Animated fill line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 md:left-1/2 top-0 w-px -translate-x-1/2"
          >
            <div className="w-full h-full bg-gradient-to-b from-gold/60 via-crimson/40 to-gold/60" />
          </motion.div>

          <div className="space-y-16 md:space-y-24">
            {eras.map((era, i) => (
              <TimelineItem key={i} era={era} index={i} />
            ))}
          </div>
        </div>

        {/* End marker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mt-16"
        >
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-gold/40" style={{ animation: 'timeline-glow 3s ease-in-out infinite' }} />
            <div className="absolute inset-0 w-4 h-4 rounded-full bg-gold/20 blur-md" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TimelineItem({ era, index }: { era: Era; index: number }) {
  const Icon = era.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8 }}
      className={`relative flex items-center gap-8 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Node dot on the line */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative"
        >
          <div className="w-3 h-3 rounded-full bg-gold-bright" style={{ animation: 'timeline-glow 3s ease-in-out infinite' }} />
          <div className="absolute inset-0 w-3 h-3 rounded-full bg-gold/30 blur-md" />
        </motion.div>
      </div>

      {/* Content card */}
      <div className={`flex-1 pl-12 md:pl-0 ${isLeft ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
        <div className="glass rounded-sm p-6 md:p-8 group hover:border-gold/30 transition-colors duration-500">
          <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'md:justify-end' : ''}`}>
            <div className="w-10 h-10 rounded-sm border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
              <Icon className="w-5 h-5 text-gold/70" strokeWidth={1} />
            </div>
            <span className="font-display text-[10px] tracking-[0.25em] text-gold/50">
              {era.period}
            </span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl tracking-[0.05em] text-gold-gradient mb-3">
            {era.title}
          </h3>
          <p className="font-body text-sm md:text-base leading-relaxed text-muted-foreground/70">
            {era.desc}
          </p>
        </div>
      </div>

      {/* Spacer for the other side on desktop */}
      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}
