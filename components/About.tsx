"use client";

import { useRef } from "react";
import { HardHat, ShieldCheck, Globe, Building2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import ScrollWalkingWorker from "./ScrollWalkingWorker";
import { stats } from "@/lib/data";

const points = [
  {
    icon: Building2,
    title: "General Contractor & Fabrikasi",
    desc: "Layanan konstruksi, fabrikasi, dan pengadaan terpadu untuk berbagai sektor industri dan infrastruktur.",
  },
  {
    icon: Globe,
    title: "Cakupan Seluruh Indonesia",
    desc: "Mitra terpercaya bagi instansi, perusahaan swasta, dan lembaga pemerintah di berbagai proyek strategis.",
  },
  {
    icon: ShieldCheck,
    title: "Keselamatan & Kualitas",
    desc: "Komitmen terhadap kualitas kerja, keselamatan, dan kepuasan pelanggan di setiap tahap pelaksanaan.",
  },
  {
    icon: HardHat,
    title: "Tim Profesional & Berpengalaman",
    desc: "Didukung tim kompeten, sarana memadai, dan sistem manajemen yang solid serta berorientasi hasil.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="tentang" className="relative bg-navy-deep py-20 sm:py-28 overflow-hidden">
      <ScrollWalkingWorker sectionRef={sectionRef} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel sheet="Section 02 / Profil Perusahaan" title="Tentang Kami" />
              <p className="text-steel-light text-base leading-relaxed">
                PT Multi Karya Kalimantan merupakan perusahaan yang bergerak di
                bidang General Contractor, Fabrication, dan Supplier, dengan
                cakupan layanan di berbagai sektor industri, konstruksi, dan
                infrastruktur di seluruh Indonesia. Kami berkomitmen
                menghadirkan solusi yang efektif, berkualitas, dan tepat waktu
                melalui inovasi, pengalaman, serta kerja tim yang solid.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-safety-orange pl-3">
                  <div className="font-display font-semibold text-2xl sm:text-3xl text-paper">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-sm text-steel-light mt-1 leading-snug">
                    {s.label}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-5">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.05 * i}>
                <div className="h-full bg-navy-mid/60 border border-blueprint-line/30 rounded-sm p-5 sm:p-6 hover:border-safety-orange/60 transition-colors">
                  <p.icon className="text-safety-orange" size={26} strokeWidth={1.75} />
                  <h3 className="font-display font-semibold text-paper text-lg mt-4">
                    {p.title}
                  </h3>
                  <p className="text-steel-light text-sm mt-2 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
