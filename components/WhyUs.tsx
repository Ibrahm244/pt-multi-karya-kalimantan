import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { whyUs } from "@/lib/data";

export default function WhyUs() {
  return (
    <section className="relative bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel sheet="Section 05 / Alasan Memilih Kami" title="Kenapa Memilih Kami" light />
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-steel-gray/25 border border-steel-gray/25">
          {whyUs.map((w, i) => (
            <Reveal key={w.code} delay={0.06 * i}>
              <div className="h-full bg-paper p-6 sm:p-7">
                <span className="font-display text-safety-orange-dim text-sm font-semibold">
                  {w.code}
                </span>
                <h3 className="font-display font-semibold text-ink text-lg mt-3">
                  {w.title}
                </h3>
                <p className="text-ink/70 text-sm mt-2 leading-relaxed">
                  {w.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
