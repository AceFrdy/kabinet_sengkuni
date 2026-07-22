'use client';

import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { BarChart3, PieChart as PieIcon, TrendingUp, Gauge } from 'lucide-react';

const manipulationData = [
  { name: 'Manipulasi Narasi', value: 72, fill: '#b08d57' },
  { name: 'Janji Politik', value: 94, fill: '#8B0000' },
  { name: 'Opini Publik', value: 63, fill: '#d4af6a' },
  { name: 'Pengalihan Isu', value: 81, fill: '#8b6d3f' },
  { name: 'Koalisi Semu', value: 88, fill: '#a0522d' },
];

const pieData = [
  { name: 'Retorika', value: 35, fill: '#b08d57' },
  { name: 'Manipulasi', value: 28, fill: '#8B0000' },
  { name: 'Pencitraan', value: 22, fill: '#8b6d3f' },
  { name: 'Pengalihan', value: 15, fill: '#a0522d' },
];

const timelineData = [
  { year: 'Era I', event: 'Manipulasi Lisan', value: 30 },
  { year: 'Era II', event: 'Media Cetak', value: 50 },
  { year: 'Era III', event: 'Televisi', value: 70 },
  { year: 'Era IV', event: 'Internet', value: 85 },
  { year: 'Era V', event: 'Algoritma', value: 98 },
];

export default function DataViz() {
  return (
    <section id="kronik" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 batik-parang opacity-20 pointer-events-none" />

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
            <Gauge className="w-5 h-5 text-gold/50" strokeWidth={1} />
            <div className="gold-line w-16" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.1em] text-gold-gradient">
            METRIK KABINET
          </h2>
          <p className="font-serif-display text-lg md:text-xl text-muted-foreground/60 italic mt-4">
            Statistik fiktif dari arsip intelijen
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Bar chart card */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="glass rounded-sm p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-5 h-5 text-gold/60" strokeWidth={1} />
              <h3 className="font-display text-sm tracking-[0.2em] text-gold/70">
                INDEKS MANIPULASI
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={manipulationData} layout="vertical" margin={{ left: 20 }}>
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="rgba(176,141,87,0.2)"
                  tick={{ fill: 'rgba(176,141,87,0.4)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="rgba(176,141,87,0.3)"
                  tick={{ fill: 'rgba(200,200,200,0.5)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={110}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(176,141,87,0.05)' }}
                  contentStyle={{
                    background: 'rgba(11,11,11,0.95)',
                    border: '1px solid rgba(176,141,87,0.3)',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: '#b08d57' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} animationDuration={1500}>
                  {manipulationData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie chart card */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="glass rounded-sm p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <PieIcon className="w-5 h-5 text-gold/60" strokeWidth={1} />
              <h3 className="font-display text-sm tracking-[0.2em] text-gold/70">
                DISTRIBUSI TAKTIK
              </h3>
            </div>
            <div className="flex items-center gap-6 flex-wrap">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} stroke="rgba(11,11,11,0.8)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(11,11,11,0.95)',
                      border: '1px solid rgba(176,141,87,0.3)',
                      borderRadius: '4px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3 w-full sm:w-auto">
                {pieData.map((d, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-sm" style={{ background: d.fill }} />
                    <span className="font-body text-sm text-muted-foreground/70">{d.name}</span>
                    <span className="font-display text-sm text-gold-bright ml-auto">{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline + stats row */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
          {/* Evolution timeline */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="glass rounded-sm p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-5 h-5 text-gold/60" strokeWidth={1} />
              <h3 className="font-display text-sm tracking-[0.2em] text-gold/70">
                EVOLUSI MANIPULASI
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={timelineData}>
                <XAxis
                  dataKey="year"
                  stroke="rgba(176,141,87,0.2)"
                  tick={{ fill: 'rgba(176,141,87,0.5)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  stroke="rgba(176,141,87,0.2)"
                  tick={{ fill: 'rgba(176,141,87,0.3)', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(176,141,87,0.05)' }}
                  contentStyle={{
                    background: 'rgba(11,11,11,0.95)',
                    border: '1px solid rgba(176,141,87,0.3)',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={1500}>
                  {timelineData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={`rgba(176,141,87,${0.3 + (i / timelineData.length) * 0.6})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-between mt-2 text-[10px] font-display tracking-wider text-muted-foreground/40">
              {timelineData.map((d) => (
                <span key={d.year}>{d.event}</span>
              ))}
            </div>
          </motion.div>

          {/* Big stat numbers */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '94%', label: 'Janji Politik', sub: 'Tidak terealisasi' },
              { num: '72%', label: 'Narasi Terfabricasi', sub: 'Beredar harian' },
              { num: '63%', label: 'Opini Dikendalikan', sub: 'Sumber terbatas' },
              { num: '88%', label: 'Koalisi Semu', sub: 'Tanpa substansi' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass rounded-sm p-5 flex flex-col justify-between"
              >
                <div className="font-display text-3xl md:text-4xl text-gold-gradient text-gold-glow">
                  {s.num}
                </div>
                <div className="mt-3">
                  <div className="font-body text-sm text-foreground/70">{s.label}</div>
                  <div className="text-[10px] text-muted-foreground/40 mt-0.5">{s.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground/30 mt-12 italic max-w-xl mx-auto">
          Seluruh data bersifat fiktif untuk tujuan kritik seni. Tidak merepresentasikan statistik nyata.
        </p>
      </div>
    </section>
  );
}
