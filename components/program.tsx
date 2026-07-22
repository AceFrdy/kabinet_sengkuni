'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PenLine,
  Smile,
  Shuffle,
  Theater,
  Handshake,
  EyeOff,
  ChevronRight,
} from 'lucide-react';

type Program = {
  id: string;
  phase: string;
  title: string;
  desc: string;
  icon: typeof PenLine;
  tactic: string;
};

const programs: Program[] = [
  {
    id: 'p1',
    phase: 'FASE I',
    title: 'Fabrikasi Narasi',
    desc: 'Menciptakan cerita yang diulang hingga terdengar seperti kebenaran. Repetisi adalah ibu dari keyakinan.',
    icon: PenLine,
    tactic: 'Repetisi mantra retoris',
  },
  {
    id: 'p2',
    phase: 'FASE II',
    title: 'Retorika Manis',
    desc: 'Menjanjikan segalanya kepada semua orang. Janji yang dirancang untuk dilupakan setelah panggung selesai.',
    icon: Smile,
    tactic: 'Janji tanpa kerangka waktu',
  },
  {
    id: 'p3',
    phase: 'FASE III',
    title: 'Operasi Pengalihan Isu',
    desc: 'Saat satu skandal membesar, ciptakan skandal lain yang lebih sensasional. Satu api mengubur api lain.',
    icon: Shuffle,
    tactic: 'Crisis manufacturing',
  },
  {
    id: 'p4',
    phase: 'FASE IV',
    title: 'Panggung Demokrasi',
    desc: 'Pemilihan yang tampak bebas, namun pilihan telah dirancang jauh sebelum rakyat memasuki bilik.',
    icon: Theater,
    tactic: 'Illusi partisipasi',
  },
  {
    id: 'p5',
    phase: 'FASE V',
    title: 'Koalisi Semu',
    desc: 'Persekutuan yang dibangun bukan untuk menang, melainkan untuk memastikan tidak ada satupun yang benar-benar kalah.',
    icon: Handshake,
    tactic: 'Kartel politik terselubung',
  },
  {
    id: 'p6',
    phase: 'FASE VI',
    title: 'Politik Bayangan',
    desc: 'Kekuasaan sejati tidak terlihat. Mereka yang memegang kendali tidak pernah muncul di layar televisi.',
    icon: EyeOff,
    tactic: 'Pemerintahan tak terlihat',
  },
];

export default function Program() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="program"
      onMouseMove={handleMouseMove}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Puppet master hand at top */}
      <PuppetStrings mouse={mouse} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="gold-line w-16" />
            <Theater className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            PROGRAM KERJA
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Enam fase permainan wayang
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
          {/* Left: program list */}
          <div className="space-y-2">
            {programs.map((p, i) => {
              const Icon = p.icon;
              const isActive = i === active;
              return (
                <motion.button
                  key={p.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`w-full text-left p-4 rounded-sm border transition-all duration-400 flex items-center gap-4 group ${
                    isActive
                      ? 'border-gold/40 bg-secondary/30'
                      : 'border-transparent hover:border-gold/15 hover:bg-secondary/10'
                  }`}
                  style={
                    isActive
                      ? { boxShadow: '0 0 20px rgba(176,141,87,0.1)' }
                      : {}
                  }
                >
                  <div
                    className={`w-10 h-10 rounded-sm flex items-center justify-center border transition-all ${
                      isActive
                        ? 'border-gold/50 text-gold-bright'
                        : 'border-gold/15 text-muted-foreground/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`font-display text-[10px] tracking-[0.2em] ${
                        isActive ? 'text-gold/70' : 'text-muted-foreground/40'
                      }`}
                    >
                      {p.phase}
                    </div>
                    <div
                      className={`font-serif-display text-lg transition-colors ${
                        isActive ? 'text-foreground' : 'text-muted-foreground/60'
                      }`}
                    >
                      {p.title}
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 transition-all ${
                      isActive
                        ? 'text-gold-bright translate-x-0 opacity-100'
                        : '-translate-x-2 opacity-0'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right: active program detail */}
          <div className="relative min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30, filter: 'blur(15px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
                className="glass rounded-sm p-8 md:p-12 w-full relative overflow-hidden"
              >
                {/* Large phase number */}
                <div className="absolute -top-8 -right-4 font-display text-[12rem] leading-none text-gold/[0.04] select-none">
                  {String(active + 1).padStart(2, '0')}
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-sm border border-gold/30 flex items-center justify-center">
                      {(() => {
                        const Icon = programs[active].icon;
                        return <Icon className="w-6 h-6 text-gold-bright" strokeWidth={1} />;
                      })()}
                    </div>
                    <span className="font-display text-xs tracking-[0.25em] text-gold/60">
                      {programs[active].phase}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl md:text-5xl tracking-[0.05em] text-gold-gradient mb-6">
                    {programs[active].title}
                  </h3>

                  <p className="font-serif-display text-xl md:text-2xl leading-relaxed text-foreground/80 italic mb-8">
                    {programs[active].desc}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-px bg-crimson/40" />
                    <span className="font-display text-xs tracking-[0.2em] text-crimson/70">
      TAKTIK: {programs[active].tactic.toUpperCase()}
                    </span>
                  </div>

                  {/* Progress dots */}
                  <div className="flex items-center gap-2 mt-10">
                    {programs.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 rounded-full transition-all duration-400 ${
                          i === active ? 'w-12 bg-gold' : 'w-4 bg-gold/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Puppet strings SVG following mouse */
function PuppetStrings({ mouse }: { mouse: { x: number; y: number } }) {
  const strings = [
    { x: 20, delay: 0 },
    { x: 35, delay: 0.1 },
    { x: 50, delay: 0.2 },
    { x: 65, delay: 0.15 },
    { x: 80, delay: 0.05 },
  ];

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30">
      {strings.map((s, i) => (
        <line
          key={i}
          x1={`${s.x}%`}
          y1="0"
          x2={mouse.x}
          y2={mouse.y}
          stroke="rgba(176,141,87,0.3)"
          strokeWidth="0.5"
          strokeDasharray="3,4"
          style={{
            transition: 'x2 0.3s ease-out, y2 0.3s ease-out',
            animation: `glow-pulse 3s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </svg>
  );
}
