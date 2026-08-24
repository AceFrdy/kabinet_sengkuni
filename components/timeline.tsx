'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Crown, Scroll, Newspaper, Tv, Globe, Cpu, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    filter: 'blur(8px)',
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    filter: 'blur(8px)',
  }),
};

export default function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % eras.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + eras.length) % eras.length);
  };

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const activeEra = eras[currentIndex];
  const ActiveIcon = activeEra.icon;

  return (
    <section ref={ref} id="kronik-era" className="relative py-12 md:py-24 overflow-hidden">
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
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

        {/* Desktop Vertical Timeline */}
        <div className="hidden md:block relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold/10 -translate-x-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1/2 top-0 w-px -translate-x-1/2"
          >
            <div className="w-full h-full bg-gradient-to-b from-gold/60 via-crimson/40 to-gold/60" />
          </motion.div>

          <div className="space-y-24">
            {eras.map((era, i) => (
              <TimelineItem key={i} era={era} index={i} />
            ))}
          </div>
        </div>

        {/* Mobile Horizontal Carousel */}
        <div className="block md:hidden relative">
          <div className="flex justify-between items-center mb-4">
            <span className="font-display text-[10px] tracking-[0.2em] text-gold/40">
              KRONIK SEJARAH
            </span>
            <span className="font-display text-xs tracking-[0.1em] text-gold-bright font-bold">
              {String(currentIndex + 1).padStart(2, '0')} / {String(eras.length).padStart(2, '0')}
            </span>
          </div>

          <div className="relative overflow-hidden min-h-[300px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  filter: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -50) {
                    handleNext();
                  } else if (info.offset.x > 50) {
                    handlePrev();
                  }
                }}
                className="w-full cursor-grab active:cursor-grabbing focus:outline-none"
              >
                <div className="glass rounded-sm p-6 group hover:border-gold/30 transition-colors duration-500 min-h-[260px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-sm border border-gold/20 flex items-center justify-center bg-gold/5">
                        <ActiveIcon className="w-5 h-5 text-gold/70" strokeWidth={1} />
                      </div>
                      <span className="font-display text-[10px] tracking-[0.25em] text-gold/50">
                        {activeEra.period}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl tracking-[0.05em] text-gold-gradient mb-3">
                      {activeEra.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-muted-foreground/75 mb-6">
                      {activeEra.desc}
                    </p>
                  </div>
                  <div className="text-center text-[9px] text-muted-foreground/35 font-display tracking-widest mt-auto">
                    ← GESER UNTUK LAINNYA →
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full h-0.5 bg-gold/5 rounded-full overflow-hidden mt-6 mb-8">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / eras.length) * 100}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-gold/60 to-gold-bright"
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-sm border border-gold/10 flex items-center justify-center text-gold/60 hover:text-gold-bright hover:border-gold/30 active:bg-gold/5 transition-all duration-300"
              aria-label="Era Sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <div className="flex gap-2">
              {eras.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    i === currentIndex ? 'w-6 bg-gold-bright' : 'w-1.5 bg-gold/25 hover:bg-gold/40'
                  }`}
                  aria-label={`Pindah ke Era ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-sm border border-gold/10 flex items-center justify-center text-gold/60 hover:text-gold-bright hover:border-gold/30 active:bg-gold/5 transition-all duration-300"
              aria-label="Era Berikutnya"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`relative flex items-center gap-8 ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      }`}
    >
      <div className="absolute left-1/2 -translate-x-1/2 z-10">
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

      <div className={`flex-1 ${isLeft ? 'text-right pr-12' : 'pl-12'}`}>
        <div className="glass rounded-sm p-8 group hover:border-gold/30 hover:shadow-[0_0_30px_rgba(176,141,87,0.06)] transition-all duration-500">
          <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'justify-end' : ''}`}>
            <div className="w-10 h-10 rounded-sm border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-colors">
              <Icon className="w-5 h-5 text-gold/70" strokeWidth={1} />
            </div>
            <span className="font-display text-[10px] tracking-[0.25em] text-gold/50">
              {era.period}
            </span>
          </div>
          <h3 className="font-display text-2xl tracking-[0.05em] text-gold-gradient mb-3">
            {era.title}
          </h3>
          <p className="font-body text-sm leading-relaxed text-muted-foreground/70">
            {era.desc}
          </p>
        </div>
      </div>

      <div className="block flex-1" />
    </motion.div>
  );
}
