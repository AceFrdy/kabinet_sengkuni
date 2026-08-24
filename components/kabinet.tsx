'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Eye,
  Radio,
  HandCoins,
  Fingerprint,
  Lock,
  Activity,
  AlertTriangle,
} from 'lucide-react';

type Minister = {
  code: string;
  title: string;
  desc: string;
  manipulation: number;
  status: string;
  icon: typeof Flame;
  span: string;
  detail: string;
  imageSrc?: string;
  tearOpacity?: number;
  tearTop?: string;
  tearLeft?: string;
  tearWidth?: string;
  tearHeight?: string;
  tearRotate?: string;
  objectPosition?: string;
  // --- Torn paper eye strip position ---
  eyeStripTop?: string;    // e.g. '30%' — vertical position of the eye censor strip
  eyeStripRotate?: string; // e.g. '-1deg' — slight tilt of the strip
  eyeStripLabel?: string;  // e.g. 'CLASSIFIED'
};

const ministers: Minister[] = [
  {
    code: 'M-A-001',
    title: 'Menteri Adu Domba',
    desc: 'Mengelola konflik publik, menyalakan api dari dua sisi yang sama-sama tak menyadari siapa yang menyalakan korek.',
    manipulation: 88,
    status: 'AKTIF',
    icon: Flame,
    span: 'md:col-span-2 md:row-span-2',
    detail: 'Spesialisasi: fragmentasi opini, perang proxy media sosial, polarisasi terkontrol. Doktrin: "Bagi dan kuasai."',
    imageSrc: '/images/AS.jpeg',
    objectPosition: 'center 32%',
    // 🔧 Posisi sobekan — tepat di area mata (% dari tinggi wrapper)
    eyeStripTop: '36%',
    eyeStripRotate: '-1.5deg',
    eyeStripLabel: 'CLASSIFIED',
  },
  {
    code: 'M-B-002',
    title: 'Menteri Bayangan',
    desc: 'Mengatur keputusan dari balik layar tanpa pernah muncul di panggung publik.',
    manipulation: 95,
    status: 'RAHASIA',
    icon: Eye,
    span: 'md:col-span-2',
    detail: 'Spesialisasi: veto tak terlihat, veto diam, penunjukan dari belakang. Tak ada jejak digital yang tersisa.',
    imageSrc: '/images/FRD.jpeg',
    objectPosition: 'center 35%',
    eyeStripTop: '40%',
    eyeStripRotate: '1.2deg',
    eyeStripLabel: 'TOP SECRET',
  },
  {
    code: 'M-N-003',
    title: 'Menteri Narasi',
    desc: 'Mengendalikan opini publik melalui pembingkaian cerita yang terus berputar.',
    manipulation: 72,
    status: 'AKTIF',
    icon: Radio,
    span: '',
    detail: 'Spesialisasi: framing berita, agenda setting, repetisi mantra retoris. Kebenaran adalah apa yang diulang.',
    imageSrc: '/images/LS.jpeg',
    eyeStripTop: '34%',
    eyeStripRotate: '-1.8deg',
    eyeStripLabel: 'REDACTED',
  },
  {
    code: 'M-K-004',
    title: 'Menteri Kepentingan',
    desc: 'Mengatur arah kebijakan sesuai kepentingan elit yang tak pernah disebut namanya.',
    manipulation: 81,
    status: 'AKTIF',
    icon: HandCoins,
    span: '',
    detail: 'Spesialisasi: rewrite legislasi, lobbi gelap, transaksi non-formal. Pasal demi pasal dijual tanwa lelang.',
    imageSrc: '/images/FA.jpeg',
    eyeStripTop: '33%',
    eyeStripRotate: '1.5deg',
    eyeStripLabel: 'TERBATAS',
  },
  {
    code: 'M-D-005',
    title: 'Menteri Pengalihan',
    desc: 'Menciptakan isu baru untuk mengubur skandal lama. Panggung yang tak pernah kosong.',
    manipulation: 77,
    status: 'SIAGA',
    icon: AlertTriangle,
    span: 'md:col-span-2',
    detail: 'Spesialisasi: distract & redirect, crisis manufacturing, smoke screen nasional. Satu skandal mengubur skandal lain.',
    imageSrc: '/images/AS.jpeg',
    objectPosition: 'center 32%',
    eyeStripTop: '38%',
    eyeStripRotate: '-0.8deg',
    eyeStripLabel: 'RAHASIA',
  },
  {
    code: 'M-P-006',
    title: 'Menteri Pencitraan',
    desc: 'Membangun citra publik dari tokoh yang sebenarnya tidak memiliki substansi.',
    manipulation: 69,
    status: 'AKTIF',
    icon: Fingerprint,
    span: '',
    detail: 'Spesialisasi: brand politik, photo-op strategis, narasi kepahlawanan fiktif. Wajah adalah segalanya.',
    imageSrc: '/images/FRD.jpeg',
    eyeStripTop: '39%',
    eyeStripRotate: '2deg',
    eyeStripLabel: 'CONFIDENTIAL',
  },
];

export default function Kabinet() {
  return (
    <section id="kabinet" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 holo-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="gold-line w-16" />
            <Lock className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            KABINET
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Dossier rahasia — akses terbatas
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[minmax(220px,auto)]">
          {ministers.map((m, i) => (
            <DossierCard key={m.code} minister={m} index={i} />
          ))}
        </div>
      </div>

      {/* Hidden SVG for thin torn paper clip paths & paper fiber displacement filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <defs>
          {/* Micro-fractal noise filter for realistic raw torn paper fibers */}
          <filter id="torn-displace" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04 0.12" numOctaves="4" result="noise" seed="9" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Paper fiber gradient */}
          <linearGradient id="thin-paper-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="40%" stopColor="#F5EFE4" />
            <stop offset="80%" stopColor="#E6DDD0" />
            <stop offset="100%" stopColor="#D9CDC0" />
          </linearGradient>

          {/* ===== PHOTO CLIP PATH 1 ===== */}
          <clipPath id="photo-torn-clip-1" clipPathUnits="objectBoundingBox">
            <path d="M -0.05,0.42 C 0.15,0.36 0.35,0.28 0.55,0.30 C 0.75,0.32 0.90,0.37 1.05,0.40 L 1.05,1.05 L -0.05,1.05 Z" />
          </clipPath>

          {/* ===== PHOTO CLIP PATH 2 ===== */}
          <clipPath id="photo-torn-clip-2" clipPathUnits="objectBoundingBox">
            <path d="M -0.05,0.38 C 0.18,0.31 0.40,0.35 0.60,0.29 C 0.78,0.31 0.92,0.36 1.05,0.34 L 1.05,1.05 L -0.05,1.05 Z" />
          </clipPath>

          {/* ===== PHOTO CLIP PATH 3 ===== */}
          <clipPath id="photo-torn-clip-3" clipPathUnits="objectBoundingBox">
            <path d="M -0.05,0.44 C 0.16,0.35 0.38,0.32 0.58,0.34 C 0.76,0.28 0.90,0.33 1.05,0.38 L 1.05,1.05 L -0.05,1.05 Z" />
          </clipPath>

          {/* ===== MICRO-FINE PAPER FIBER EDGE RIMS (viewBox 0 0 100 100) ===== */}
          <g id="thin-paper-rim-1">
            <path
              d="M -5,42 C 15,36 35,28 55,30 C 75,32 90,37 105,40 L 105,40.3 C 90,37.3 75,32.3 55,30.3 C 35,28.3 15,36.3 -5,42.3 Z"
              fill="url(#thin-paper-grad)"
            />
            <path
              d="M -5,41.95 C 15,35.95 35,27.95 55,29.95 C 75,31.95 90,36.95 105,39.95"
              stroke="#FFFFFF"
              strokeWidth="0.3"
              fill="none"
              opacity="0.8"
            />
          </g>

          <g id="thin-paper-rim-2">
            <path
              d="M -5,38 C 18,31 40,35 60,29 C 78,31 92,36 105,34 L 105,34.3 C 92,36.3 78,31.3 60,29.3 C 40,35.3 18,31.3 -5,38.3 Z"
              fill="url(#thin-paper-grad)"
            />
            <path
              d="M -5,37.95 C 18,30.95 40,34.95 60,28.95 C 78,30.95 92,35.95 105,33.95"
              stroke="#FFFFFF"
              strokeWidth="0.3"
              fill="none"
              opacity="0.8"
            />
          </g>

          <g id="thin-paper-rim-3">
            <path
              d="M -5,44 C 16,35 38,32 58,34 C 76,28 90,33 105,38 L 105,38.3 C 90,33.3 76,28.3 58,34.3 C 38,32.3 16,35.3 -5,44.3 Z"
              fill="url(#thin-paper-grad)"
            />
            <path
              d="M -5,43.95 C 16,34.95 38,31.95 58,33.95 C 76,27.95 90,32.95 105,37.95"
              stroke="#FFFFFF"
              strokeWidth="0.3"
              fill="none"
              opacity="0.8"
            />
          </g>
        </defs>
      </svg>
    </section>
  );
}

function DossierCard({ minister, index }: { minister: Minister; index: number }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = minister.icon;

  const handleMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  };

  // Slight initial rotation like a photo pinned to an evidence board
  const initRot = ((index * 2.1) % 5.2) - 2.6;
  const hoverRot = initRot + (index % 2 === 0 ? 1 : -1);
  const variantIndex = (index % 3) + 1;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMove}
      className={`dossier-card hologram rounded-sm p-6 flex flex-col justify-between relative group ${minister.span}`}
      style={
        {
          '--mx': '50%',
          '--my': '50%',
        } as React.CSSProperties
      }
    >
      {minister.imageSrc ? (
        <div
          className="torn-paper-wrapper absolute inset-3.5 z-0 pointer-events-none select-none"
          style={{
            '--init-rot': `${initRot}deg`,
            '--hover-rot': `${hoverRot}deg`,
          } as React.CSSProperties}
        >
          {/* Single unified filtered container so photo clip path & paper rim displace together seamlessly */}
          <div className="absolute inset-0 overflow-hidden" style={{ filter: 'url(#torn-displace)' }}>
            {/* ── PHOTO LAYER: clipped to show ONLY below the thin organic tear line ── */}
            <div
              className="torn-photo-bottom absolute inset-0 overflow-hidden"
              style={{
                clipPath: `url(#photo-torn-clip-${variantIndex})`,
              }}
            >
              <img
                src={minister.imageSrc}
                alt={minister.title}
                className="torn-paper-img absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: minister.objectPosition || 'center 20%' }}
              />
              {/* Dark cinematic vignette overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/80 pointer-events-none z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(176,141,87,0.12),_transparent_70%)] pointer-events-none z-10" />
            </div>

            {/* ── THIN WHITE/CREAM TORN PAPER FIBER RIM OVERLAY ── */}
            <svg
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ filter: 'drop-shadow(0px 5px 8px rgba(0,0,0,0.85))' }}
            >
              <use href={`#thin-paper-rim-${variantIndex}`} />
            </svg>
          </div>

          {/* Classification stamp badge */}
          <div className="absolute bottom-3 right-3 z-30 opacity-75">
            <span className="torn-eye-text">{minister.eyeStripLabel ?? 'CLASSIFIED'}</span>
          </div>
        </div>
      ) : null}

      {/* Hologram radial follow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at var(--mx) var(--my), rgba(176,141,87,0.08), transparent 50%)',
        }}
      />

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none opacity-20">
        <div
          className="absolute inset-x-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(176,141,87,0.6), transparent)',
            animation: 'scan-line 4s linear infinite',
            animationDelay: `${index * 0.5}s`,
          }}
        />
      </div>

      {/* Top: code + status */}
      <div className="relative z-10 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Fingerprint className="w-4 h-4 text-gold/40" strokeWidth={1} />
          <span className="font-display text-[10px] tracking-[0.2em] text-gold/50">
            {minister.code}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              minister.status === 'AKTIF'
                ? 'bg-crimson-bright animate-glow-pulse'
                : minister.status === 'RAHASIA'
                ? 'bg-gold animate-glow-pulse'
                : 'bg-bronze'
            }`}
          />
          <span className="font-display text-[9px] tracking-[0.2em] text-muted-foreground/60">
            {minister.status}
          </span>
        </div>
      </div>

      {/* Middle: icon + title */}
      <div className="relative z-10 flex-1 flex flex-col justify-end gap-3 py-4">
        {minister.imageSrc ? (
          <div className="space-y-3 rounded-sm border border-white/10 bg-black/25 p-4 backdrop-blur-[2px]">
            <h3 className="font-display text-xl md:text-2xl tracking-[0.05em] text-white leading-tight">
              {minister.title}
            </h3>
            <p className="font-body text-sm text-white/80 leading-relaxed">
              {minister.desc}
            </p>
          </div>
        ) : (
          <>
            <div className="relative">
              <Icon className="w-8 h-8 text-gold/60" strokeWidth={1} />
              <div className="absolute inset-0 blur-md opacity-50">
                <Icon className="w-8 h-8 text-crimson/40" strokeWidth={1} />
              </div>
            </div>
            <h3 className="font-display text-xl md:text-2xl tracking-[0.05em] text-foreground/90 leading-tight">
              {minister.title}
            </h3>
            <p className="font-body text-sm text-muted-foreground/70 leading-relaxed">
              {minister.desc}
            </p>
          </>
        )}
      </div>

      {/* Bottom: manipulation meter */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-display tracking-[0.15em] text-muted-foreground/50">
            <Activity className="w-3 h-3" strokeWidth={1} />
            MANIPULASI
          </span>
          <span className="font-display text-sm text-crimson-bright">
            {minister.manipulation}%
          </span>
        </div>
        <div className="h-1 bg-secondary/50 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${minister.manipulation}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{
              background:
                'linear-gradient(90deg, rgba(176,141,87,0.6), rgba(139,0,0,0.8))',
            }}
          />
        </div>
      </div>

      {/* Hover detail overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 z-20 glass-dark rounded-sm p-6 flex flex-col justify-center"
      >
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-crimson/60" strokeWidth={1} />
          <span className="font-display text-[10px] tracking-[0.2em] text-crimson/70">
            INFORMASI TERBATAS
          </span>
        </div>
        <p className="font-serif-display text-lg text-foreground/85 leading-relaxed italic">
          {minister.detail}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <div className="w-8 h-px bg-gold/40" />
          <span className="text-[10px] font-display tracking-[0.15em] text-gold/50">
            {minister.code}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
