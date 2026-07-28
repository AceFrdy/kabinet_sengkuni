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
    tearOpacity: 1,
    tearTop: '10%',
    tearLeft: '-120%',
    tearWidth: '40%',
    tearHeight: '12%',
    tearRotate: '0deg',
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '10%',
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
    objectPosition: 'center 15%',
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '36%',
    eyeStripRotate: '1deg',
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
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '10%',
    eyeStripRotate: '-2deg',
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
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '10%',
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
    objectPosition: 'center 15%',
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '33%',
    eyeStripRotate: '-0.5deg',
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
    // 🔧 Edit posisi strip mata di sini:
    eyeStripTop: '10%',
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
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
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

      {/* Hidden SVG for torn paper displacement map filter and clip paths */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <defs>
          <filter id="torn-paper-edge" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" result="noise" seed={1} />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          <clipPath id="clip-torn-1" clipPathUnits="objectBoundingBox">
            <path d="M 0.05,0.05 C 0.25,0.03 0.75,0.06 0.95,0.04 C 0.97,0.25 0.94,0.75 0.96,0.95 C 0.75,0.97 0.25,0.94 0.04,0.96 C 0.03,0.75 0.06,0.25 0.05,0.05 Z" />
          </clipPath>
          <clipPath id="clip-torn-2" clipPathUnits="objectBoundingBox">
            <path d="M 0.04,0.06 C 0.35,0.04 0.65,0.05 0.96,0.03 C 0.94,0.35 0.97,0.65 0.95,0.97 C 0.65,0.95 0.35,0.96 0.03,0.94 C 0.05,0.65 0.04,0.35 0.04,0.06 Z" />
          </clipPath>
          <clipPath id="clip-torn-3" clipPathUnits="objectBoundingBox">
            <path d="M 0.06,0.04 C 0.3,0.05 0.7,0.03 0.94,0.05 C 0.96,0.3 0.95,0.7 0.97,0.94 C 0.7,0.96 0.3,0.95 0.05,0.97 C 0.04,0.7 0.03,0.3 0.06,0.04 Z" />
          </clipPath>
          <clipPath id="clip-torn-horizontal" clipPathUnits="objectBoundingBox">
            <path d="M -0.1,0.2 C 0.25,0.05 0.75,0.35 1.1,0.2 L 1.1,0.8 C 0.75,0.65 0.25,0.95 -0.1,0.8 Z" />
          </clipPath>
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

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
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
          className={`torn-paper-wrapper absolute inset-3.5 z-0 ${
            index % 6 === 1 || index % 6 === 5 ? 'has-fold-tr' : index % 6 === 4 ? 'has-fold-bl' : ''
          }`}
          style={
            {
              '--init-rot': `${((index * 2.3) % 5) - 2.5}deg`,
              '--hover-rot': `${(((index * 2.3) % 5) - 2.5) + (index % 2 === 0 ? 1 : -1)}deg`,
              '--clip-id': `url(#clip-torn-${(index % 3) + 1})`,
            } as React.CSSProperties
          }
        >
          <div className="torn-paper-frame w-full h-full relative">
            <div className="torn-paper-photo-container">
              <img
                src={minister.imageSrc}
                alt={minister.title}
                className="torn-paper-img"
                style={{ objectPosition: minister.objectPosition || 'center' }}
              />
              {/* Cinematic overlays inside the photo container to keep it dark and readable */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/80 pointer-events-none z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(176,141,87,0.2),_transparent_55%)] pointer-events-none z-10" />
            </div>

            {/* Torn paper eye censor strip — OUTSIDE multiply context so it stays visible */}
            <div
              className="torn-eye-strip"
              style={{
                top: `calc(${minister.eyeStripTop ?? '30%'} + 14px)`,
                transform: `rotate(${minister.eyeStripRotate ?? '0deg'})`,
              }}
            >
              <span className="torn-eye-text">
                {minister.eyeStripLabel ?? 'CLASSIFIED'}
              </span>
            </div>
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
