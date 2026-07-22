'use client';

import { motion } from 'framer-motion';
import { Images, ZoomIn } from 'lucide-react';

type GalleryItem = {
  src: string;
  alt: string;
  span: string;
  label: string;
};

const galleryItems: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Wayang shadow puppet',
    span: 'md:row-span-2',
    label: 'Bayangan Wayang',
  },
  {
    src: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Ancient temple stone',
    span: '',
    label: 'Relief Candi',
  },
  {
    src: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Smoke and mist',
    span: '',
    label: 'Asap Kabut',
  },
  {
    src: 'https://images.pexels.com/photos/3617457/pexels-photo-3617457.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Empty throne chair',
    span: 'md:row-span-2',
    label: 'Kursi Kosong',
  },
  {
    src: 'https://images.pexels.com/photos/2086361/pexels-photo-2086361.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Candle flame dark',
    span: '',
    label: 'Cahaya Merah',
  },
  {
    src: 'https://images.pexels.com/photos/2599538/pexels-photo-2599538.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Ancient stone carving',
    span: '',
    label: 'Ukiran Kuno',
  },
  {
    src: 'https://images.pexels.com/photos/235985/pexels-photo-235985.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Temple architecture',
    span: 'md:col-span-2',
    label: 'Arsitektur Candi',
  },
  {
    src: 'https://images.pexels.com/photos/1239151/pexels-photo-1239151.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Golden crown ornament',
    span: '',
    label: 'Mahkota Emas',
  },
];

export default function Gallery() {
  return (
    <section id="arsip" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 batik-kawung opacity-20 pointer-events-none" />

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
            <Images className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            ARSIP VISUAL
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Fragmen dari ruang yang tak pernah terbuka
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`gallery-item rounded-sm relative group ${item.span}`}
              data-cursor="hover"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              {/* Gold border on hover */}
              <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-all duration-500 rounded-sm" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2">
                  <ZoomIn className="w-3.5 h-3.5 text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity duration-500" strokeWidth={1} />
                  <span className="font-display text-xs tracking-[0.15em] text-gold-bright opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {item.label}
                  </span>
                </div>
              </div>
              {/* Corner ornaments */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-gold/0 group-hover:border-gold/40 transition-all duration-500" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-gold/0 group-hover:border-gold/40 transition-all duration-500" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-gold/0 group-hover:border-gold/40 transition-all duration-500" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-gold/0 group-hover:border-gold/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
