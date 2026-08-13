'use client';

import { motion } from 'framer-motion';
import { Ghost, Mail, Twitter, Github, Send, ArrowUp } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="kontak" className="relative pt-32 pb-12 overflow-hidden border-t border-gold/10">
      {/* Javanese watermark background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]"
        style={{ fontFamily: 'var(--font-javanese)' }}
      >
        <div className="text-[30vh] leading-none select-none">ꦱꦼꦔ꧀ꦏꦸꦤ꧀ꦲꦶ</div>
      </div>

      {/* Top spotlight glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(139,0,0,0.08), transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="gold-line w-16" />
            <Mail className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl tracking-[0.1em] text-gold-gradient mb-6">
            BUKA KOMUNIKASI
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic max-w-xl mx-auto mb-10">
            Setiap suruh yang masuk akan dibaca. Tidak semua akan dibalas.
          </p>
          <a
            href="mailto:arsip@sengkuni.kabinet"
            className="glow-btn inline-flex items-center gap-3 px-8 py-4 rounded-sm font-display text-sm tracking-[0.15em] text-gold-bright magnetic"
          >
            <Send className="w-4 h-4" strokeWidth={1} />
            KIRIM PESAN RAHASIA
          </a>
        </motion.div>

        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Logo + description */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="relative">
                  <Image
                    src="/Logo.png"
                    alt="Logo"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <div className="font-display text-base tracking-[0.2em] text-gold-bright">
                  KABINET
                </div>
                <div className="font-serif-display text-xl text-foreground/80">
                  Sengkuni
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground/60 leading-relaxed">
              Karya fiksi satir politik terinspirasi dari tokoh Sengkuni dalam Mahabharata. Sebuah kritik sosial bergaya wayang Jawa modern.
            </p>
            <p className="text-xs text-muted-foreground/40 mt-4 italic">
              Bukan dukungan terhadap kelompok atau tokoh nyata.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-xs tracking-[0.25em] text-gold/60 mb-6">
              NAVIGASI
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Manifesto', href: '#manifesto' },
                { label: 'Kabinet', href: '#kabinet' },
                { label: 'Program Kerja', href: '#program' },
                { label: 'Metrik', href: '#kronik' },
                { label: 'Arsip Visual', href: '#arsip' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-link font-body text-sm text-muted-foreground/60 hover:text-gold-bright transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + quote */}
          <div>
            <h4 className="font-display text-xs tracking-[0.25em] text-gold/60 mb-6">
              JEJARING
            </h4>
            <div className="flex items-center gap-3 mb-8">
              {[Twitter, Github, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-sm border border-gold/15 flex items-center justify-center text-gold/60 hover:text-gold-bright hover:border-gold/40 transition-all duration-300 magnetic"
                  data-cursor="hover"
                >
                  <Icon className="w-4 h-4" strokeWidth={1} />
                </a>
              ))}
            </div>
            <div className="glass rounded-sm p-5">
              <p className="font-serif-display text-lg italic text-foreground/70 leading-relaxed">
                "Di balik setiap keputusan, selalu ada tangan yang tak terlihat."
              </p>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="gold-line w-full mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-muted-foreground/40 font-body">
            © {new Date().getFullYear()} Kabinet Sengkuni — Karya Fiksi Satir Politik
          </p>

          {/* Javanese script accent */}
          <div
            className="text-sm text-gold/20"
            style={{ fontFamily: 'var(--font-javanese)' }}
          >
            ꦩꦤ꧀ꦠꦼꦥ꧀ꦲꦺꦴꦫꦏꦼꦠꦼꦩ꧀ꦥ꧀ꦭꦤ꧀
          </div>

          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-gold/50 hover:text-gold-bright transition-colors magnetic"
            data-cursor="hover"
          >
            KEMBALI KE ATAS
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1} />
          </button>
        </div>
      </div>
    </footer>
  );
}
