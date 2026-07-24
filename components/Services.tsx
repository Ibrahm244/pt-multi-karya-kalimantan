import { Building, Wrench, Package } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { services } from "@/lib/data";

const icons = [Building, Wrench, Package];

export default function Services() {
  return (
    <section id="layanan" className="relative bg-navy-mid py-20 sm:py-28">
      <div className="absolute inset-0 blueprint-grid-fine pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel sheet="Section 03 / Ruang Lingkup Kerja" title="Layanan Kami" />
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.code} delay={0.07 * i}>
                <div className="h-full flex flex-col bg-navy-deep border border-blueprint-line/30 rounded-sm p-6 hover:border-safety-orange/60 transition-colors">
                  <div className="flex items-center justify-between">
                    <Icon className="text-safety-orange" size={28} strokeWidth={1.75} />
                    <span className="sheet-label text-[10px] text-steel-gray">
                      {s.code}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-paper text-lg mt-5">
                    {s.title}
                  </h3>
                  <p className="text-steel-light text-sm mt-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
