'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Ghost } from 'lucide-react';

const navItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Kabinet', href: '#kabinet' },
  { label: 'Program', href: '#program' },
  { label: 'Kronik', href: '#kronik-era' },
  { label: 'Arsip', href: '#arsip' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-dark border-b border-gold/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('#beranda')}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <Ghost
                className="w-8 h-8 text-gold transition-all duration-500 group-hover:text-crimson-bright"
                strokeWidth={1}
              />
              <div className="absolute inset-0 blur-md opacity-40 group-hover:opacity-70 transition-opacity">
                <Ghost className="w-8 h-8 text-gold" strokeWidth={1} />
              </div>
            </div>
            <div className="text-left">
              <div className="font-display text-sm tracking-[0.2em] text-gold-bright leading-none">
                KABINET
              </div>
              <div className="font-serif-display text-lg tracking-wider text-foreground/80 leading-none mt-0.5">
                Sengkuni
              </div>
            </div>
          </button>

          {/* Desktop menu */}
          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNav(item.href)}
                  className="nav-link text-sm font-body tracking-wide text-foreground/70 hover:text-gold-bright transition-colors duration-300"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <button
            onClick={() => handleNav('#beranda')}
            className="hidden lg:flex glow-btn px-5 py-2 text-xs font-display tracking-[0.15em] text-gold-bright rounded-sm items-center gap-2"
          >
            SINGKAP TABIR
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gold-bright z-50"
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 glass-dark lg:hidden flex flex-col items-center justify-center gap-6"
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => handleNav(item.href)}
                className="font-display text-2xl tracking-[0.15em] text-foreground/80 hover:text-gold-bright transition-colors"
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + navItems.length * 0.07 }}
              onClick={() => handleNav('#beranda')}
              className="glow-btn px-8 py-3 text-sm font-display tracking-[0.15em] text-gold-bright rounded-sm mt-4"
            >
              SINGKAP TABIR
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
