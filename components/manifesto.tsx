'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrollText, Quote } from 'lucide-react';

const decorativeDots = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    cx: 150 + Math.round(Math.cos(angle) * 200),
    cy: 215 + Math.round(Math.sin(angle) * 185),
  };
});

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);

  return (
    <section ref={ref} id="manifesto" className="relative py-32 md:py-48 overflow-hidden">
      {/* Javanese letter background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]"
        style={{ fontFamily: 'var(--font-javanese)' }}
      >
        <div className="text-[35vh] leading-none select-none">ꦩꦤꦶꦥꦼꦱ꧀ꦠꦱ꧀</div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="gold-line w-16" />
            <ScrollText className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            MANIFESTO KABINET
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Tertulis di balik tabir kerajaan
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: narrative */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <Quote className="w-8 h-8 text-crimson/50 flex-shrink-0 mt-1" strokeWidth={1} />
              <p className="font-serif-display text-2xl md:text-3xl leading-relaxed text-foreground/85 italic">
                Sengkuni bukanlah nama. Ia adalah metode — seni mengaburkan batas antara kebenaran dan kepentingan, antara rakyat dan panggung.
              </p>
            </div>

            <div className="gold-line w-full" />

            <p className="font-body text-base md:text-lg leading-[1.8] text-muted-foreground/80">
              Dalam epik Mahabharata, Sengkuni berdiri sebagai arsitek di balik kehancuran — bukan dengan pedang, melainkan dengan bisikan. Ia mengajarkan bahwa kekuasaan sejati tidak terletak pada singgasana, tetapi pada tangan yang mengendalikan wayang di atas panggung.
            </p>

            <p className="font-body text-base md:text-lg leading-[1.8] text-muted-foreground/70">
              Kabinet ini adalah metafora. Setiap menteri adalah wajah dari sebuah pola yang berulang sepanjang sejarah — di mana narasi yang dipabrikasi lebih berkuasa daripada fakta, di mana koalisi dibangun untuk dihancurkan, dan di mana rakyat menjadi penonton dalam drama yang naskahnya tidak pernah mereka baca.
            </p>

            <p className="font-body text-base md:text-lg leading-[1.8] text-muted-foreground/70">
              Ini bukan dukungan. Ini bukan kampanye. Ini adalah cermin — diukir dari kayu wayang, diterangi oleh cahaya merah dari jendela ruang sidang yang tak pernah benar-benar kosong.
            </p>

            <div className="flex items-center gap-3 pt-4">
              <div className="w-12 h-px bg-gold/40" />
              <span className="font-display text-xs tracking-[0.3em] text-gold/60">
                PASAL I — DASAR BERPIKIR
              </span>
            </div>
          </motion.div>

          {/* Right: wayang illustration with glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            <motion.div style={{ y: imgY }} className="relative">
              {/* Crimson glow */}
              <motion.div
                style={{ scale: glowScale }}
                className="absolute inset-0 rounded-full"
              >
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(139,0,0,0.3) 0%, rgba(139,0,0,0.1) 40%, transparent 70%)',
                    filter: 'blur(40px)',
                  }}
                />
              </motion.div>

              {/* Wayang figure */}
              <div className="relative gunungan-shadow">
                <svg
                  viewBox="0 0 300 450"
                  className="w-64 md:w-80 h-auto relative z-10"
                  style={{ filter: 'drop-shadow(0 0 25px rgba(139,0,0,0.4))' }}
                >
                  {/* Gunungan base */}
                  <defs>
                    <linearGradient id="wayang-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1B1B1B" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#121212" stopOpacity="0.98" />
                      <stop offset="100%" stopColor="#0B0B0B" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="wayang-gold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#d4af6a" stopOpacity="0.7" />
                      <stop offset="50%" stopColor="#b08d57" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#8b6d3f" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>

                  {/* Mountain/gunungan shape */}
                  <path
                    d="M150 30 Q 90 60 60 140 Q 40 200 50 280 Q 60 360 150 400 Q 240 360 250 280 Q 260 200 240 140 Q 210 60 150 30 Z"
                    fill="url(#wayang-grad)"
                    stroke="url(#wayang-gold)"
                    strokeWidth="1.5"
                  />

                  {/* Face — sinister Sengkuni */}
                  <ellipse cx="150" cy="160" rx="35" ry="45" fill="#0B0B0B" stroke="url(#wayang-gold)" strokeWidth="1" />
                  {/* Eyes — glowing red */}
                  <circle cx="137" cy="155" r="3" fill="#8B0000" opacity="0.8">
                    <animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="163" cy="155" r="3" fill="#8B0000" opacity="0.8">
                    <animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite" />
                  </circle>
                  {/* Mustache — curved sinister */}
                  <path d="M130 180 Q 140 185 150 180 Q 160 185 170 180" fill="none" stroke="url(#wayang-gold)" strokeWidth="2" />
                  {/* Nose */}
                  <path d="M150 165 L 145 175 L 155 175 Z" fill="none" stroke="url(#wayang-gold)" strokeWidth="0.8" />

                  {/* Body ornate */}
                  <path d="M120 210 L 180 210 L 175 280 L 125 280 Z" fill="#0B0B0B" stroke="url(#wayang-gold)" strokeWidth="1" />
                  {/* Ornament lines */}
                  <line x1="150" y1="210" x2="150" y2="280" stroke="url(#wayang-gold)" strokeWidth="0.5" />
                  <path d="M130 230 Q 150 240 170 230" fill="none" stroke="url(#wayang-gold)" strokeWidth="0.5" />
                  <path d="M130 250 Q 150 260 170 250" fill="none" stroke="url(#wayang-gold)" strokeWidth="0.5" />

                  {/* Hands holding — puppet master */}
                  <path d="M120 210 Q 90 240 80 290" fill="none" stroke="url(#wayang-gold)" strokeWidth="1.5" />
                  <path d="M180 210 Q 210 240 220 290" fill="none" stroke="url(#wayang-gold)" strokeWidth="1.5" />
                  {/* Puppet strings from hands */}
                  <line x1="80" y1="290" x2="70" y2="340" stroke="#b08d57" strokeWidth="0.5" opacity="0.4" strokeDasharray="2,3" />
                  <line x1="220" y1="290" x2="230" y2="340" stroke="#b08d57" strokeWidth="0.5" opacity="0.4" strokeDasharray="2,3" />

                  {/* Lower body */}
                  <path d="M125 280 L 175 280 L 165 380 L 135 380 Z" fill="#0B0B0B" stroke="url(#wayang-gold)" strokeWidth="1" />
                  {/* Batik pattern lines */}
                  <line x1="150" y1="280" x2="150" y2="380" stroke="url(#wayang-gold)" strokeWidth="0.3" />
                  <path d="M140 310 Q 150 318 160 310" fill="none" stroke="url(#wayang-gold)" strokeWidth="0.4" />
                  <path d="M140 340 Q 150 348 160 340" fill="none" stroke="url(#wayang-gold)" strokeWidth="0.4" />

                  {/* Crown ornament */}
                  <path d="M135 115 L 145 100 L 150 110 L 155 100 L 165 115" fill="none" stroke="url(#wayang-gold)" strokeWidth="1.5" />
                  <circle cx="150" cy="105" r="2" fill="#b08d57" />

                  {/* Decorative border dots */}
                  {decorativeDots.map((dot, i) => (
                    <circle key={i} cx={dot.cx} cy={dot.cy} r="1.5" fill="#b08d57" opacity="0.3" />
                  ))}
                </svg>
              </div>

              {/* Floating labels */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -left-8 top-1/4 glass px-3 py-1.5 text-[10px] font-display tracking-[0.15em] text-gold/70 rounded-sm hidden md:block"
              >
                KODE: S-001
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="absolute -right-12 bottom-1/4 glass px-3 py-1.5 text-[10px] font-display tracking-[0.15em] text-crimson/70 rounded-sm hidden md:block"
              >
                STATUS: AKTIF
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
