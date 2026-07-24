"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-navy-deep pt-16 md:pt-20"
    >
      {/* Animated blueprint grid layers */}
      <div className="absolute inset-0 blueprint-grid animate-drift pointer-events-none" />
      <div className="absolute inset-0 blueprint-grid-fine animate-drift-fine pointer-events-none" />

      {/* Corner crosshairs, like a drawing sheet frame */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
        preserveAspectRatio="none"
      >
        <line x1="24" y1="0" x2="24" y2="100%" stroke="var(--color-blueprint-line)" strokeWidth="1" className="animate-dash" />
        <line x1="0" y1="24" x2="100%" y2="24" stroke="var(--color-blueprint-line)" strokeWidth="1" className="animate-dash" />
      </svg>

      {/* Radial glow */}
      <div className="absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-safety-orange/10 blur-3xl pointer-events-none" />

      <div className="relative flex-1 mx-auto max-w-7xl w-full px-5 sm:px-8 flex items-center">
        <div className="max-w-3xl py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-safety-orange animate-pulse-soft" />
            <span className="sheet-label text-[11px] sm:text-xs text-caution-yellow uppercase">
              Section 01 / Kontraktor, Fabrikasi &amp; Supplier
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-semibold text-paper text-[2.25rem] leading-[1.08] sm:text-5xl md:text-6xl tracking-tight"
          >
            Solusi{" "}
            <span className="text-safety-orange">Konstruksi, Fabrikasi</span>{" "}
            &amp; Pengadaan Terintegrasi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-6 text-steel-light text-base sm:text-lg leading-relaxed max-w-xl"
          >
            PT Multi Karya Kalimantan menghadirkan layanan konstruksi,
            fabrikasi, dan pengadaan material terpadu — dari infrastruktur
            hingga kebutuhan industri di seluruh Indonesia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href="#proyek"
              className="inline-flex items-center justify-center gap-2 bg-safety-orange hover:bg-safety-orange-dim text-navy-deep font-display font-semibold text-sm sm:text-base px-6 py-3.5 rounded-sm transition-colors"
            >
              Lihat Proyek Kami
              <ArrowRight size={17} />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-2 border border-blueprint-line text-paper hover:border-safety-orange hover:text-safety-orange font-display font-semibold text-sm sm:text-base px-6 py-3.5 rounded-sm transition-colors"
            >
              Hubungi Kami
              <ChevronRight size={17} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Title block, bottom-right, like an architectural drawing sheet */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative mx-auto max-w-7xl w-full px-5 sm:px-8 pb-6 sm:pb-8"
      >
        <div className="ml-auto w-full sm:w-[420px] border border-blueprint-line/50 bg-navy-mid/60 backdrop-blur-sm">
          <div className="grid grid-cols-2 title-block text-[10px] sm:text-[11px] text-steel-light">
            <div className="col-span-2 px-3 py-2 border-b border-blueprint-line/40 text-paper">
              PT MULTI KARYA KALIMANTAN
            </div>
            <div className="px-3 py-2 border-b border-r border-blueprint-line/40">
              NO. PROYEK<br />
              <span className="text-caution-yellow">2025-KAL-001</span>
            </div>
            <div className="px-3 py-2 border-b border-blueprint-line/40">
              SKALA<br />
              <span className="text-caution-yellow">1 : 100</span>
            </div>
            <div className="px-3 py-2 border-r border-blueprint-line/40">
              STATUS<br />
              <span className="text-caution-yellow">SIAP DITUGASKAN</span>
            </div>
            <div className="px-3 py-2">
              REV<br />
              <span className="text-caution-yellow">A</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
