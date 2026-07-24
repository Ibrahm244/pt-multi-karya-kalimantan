import Image from "next/image";
import Reveal from "./Reveal";
import { clients } from "@/lib/data";

function ClientLogo({ client }: { client: (typeof clients)[number] }) {
  if (!client.logo) {
    return (
      <span className="font-display font-semibold text-steel-light/80 hover:text-paper transition-colors text-base sm:text-lg whitespace-nowrap">
        {client.name}
      </span>
    );
  }

  const isLg = client.size === "lg";
  const isXl = client.size === "xl";

  return (
    <div className={`relative shrink-0 opacity-80 sm:grayscale sm:opacity-60 sm:hover:grayscale-0 sm:hover:opacity-100 transition-all duration-300 ${isXl ? "h-16 w-44 sm:h-24 sm:w-64" : isLg ? "h-16 w-44 sm:h-20 sm:w-56" : "h-12 w-36 sm:h-16 sm:w-48"}`}>
      <Image
        src={client.logo}
        alt={client.name}
        fill
        className="object-contain"
        sizes={isXl ? "(max-width: 640px) 176px, 256px" : isLg ? "(max-width: 640px) 176px, 224px" : "(max-width: 640px) 144px, 192px"}
      />
    </div>
  );
}

export default function Clients() {
  const loop = [...clients, ...clients];

  return (
    <section className="bg-navy-mid border-y border-blueprint-line/30 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="sheet-label text-[11px] text-steel-light uppercase text-center sm:text-left mb-6">
            Section 06 / Mitra &amp; Rekanan
          </p>
        </Reveal>

        {/* Mobile: auto-scrolling strip */}
        <div className="sm:hidden overflow-hidden">
          <div className="flex w-max gap-10 items-center" style={{ animation: "marquee 18s linear infinite" }}>
            {loop.map((c, i) => (
              <ClientLogo key={i} client={c} />
            ))}
          </div>
        </div>

        {/* Desktop/tablet: static wrap */}
        <div className="hidden sm:flex flex-wrap items-center gap-x-12 gap-y-6">
          {clients.map((c) => (
            <ClientLogo key={c.name} client={c} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
