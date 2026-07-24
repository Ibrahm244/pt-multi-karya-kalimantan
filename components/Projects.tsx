import { MapPin } from "lucide-react";
import Image from "next/image";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="proyek" className="relative bg-navy-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel sheet="Section 04 / Portofolio" title="Proyek Kami" />
          </div>
        </Reveal>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={0.06 * i}>
              <div className="group relative overflow-hidden rounded-sm border border-blueprint-line/30">
                <div className="relative h-56 sm:h-60 w-full bg-gradient-to-br from-[#17395c] to-[#0a1628]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
                  <span className="absolute top-3 left-3 sheet-label text-[10px] uppercase bg-navy-deep/70 border border-blueprint-line/40 text-caution-yellow px-2 py-1 rounded-sm z-10">
                    {p.tag}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display font-semibold text-paper text-lg leading-snug">
                    {p.name}
                  </h3>
                  <p className="text-steel-light text-sm mt-1">
                    {p.client}
                  </p>
                  <p className="flex items-center gap-1.5 text-steel-light/80 text-xs mt-2">
                    <MapPin size={13} className="text-safety-orange" />
                    {p.location}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
