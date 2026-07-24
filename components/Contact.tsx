"use client";

import { useRef } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { company } from "@/lib/data";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const nama = (form.elements.namedItem("nama") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const pesan = (form.elements.namedItem("pesan") as HTMLTextAreaElement).value;

    const text = `Halo, saya ${nama} (${email}).\n\n${pesan}`;
    const url = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  return (
    <section id="kontak" className="relative bg-navy-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel sheet="Section 07 / Hubungi Kami" title="Mulai Diskusikan Proyek Anda" />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-5 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-2" delay={0.05}>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-safety-orange shrink-0" size={22} />
                <div>
                  <h3 className="font-display font-semibold text-paper">Alamat</h3>
                  <p className="text-steel-light text-sm mt-1 leading-relaxed">
                    {company.address}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-safety-orange shrink-0" size={22} />
                <div>
                  <h3 className="font-display font-semibold text-paper">Telepon</h3>
                  <p className="text-steel-light text-sm mt-1">
                    {company.phone}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="text-safety-orange shrink-0" size={22} />
                <div>
                  <h3 className="font-display font-semibold text-paper">Email</h3>
                  <p className="text-steel-light text-sm mt-1">
                    {company.email}
                  </p>
                </div>
              </div>

              <div className="relative h-44 sm:h-52 rounded-sm border border-blueprint-line/30 overflow-hidden mt-2">
                <iframe
                  title="Lokasi PT Multi Karya Kalimantan"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.672!2d116.863602!3d-1.242654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTQnMzMuNiJTIDExNsKwNTEnNDkuMCJF!5e0!3m2!1sid!2sid!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-navy-mid/60 border border-blueprint-line/30 rounded-sm p-6 sm:p-8 space-y-5"
            >
              <div>
                <label htmlFor="nama" className="block text-sm text-steel-light mb-1.5">
                  Nama
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  required
                  placeholder="Nama lengkap Anda"
                  className="w-full bg-navy-deep border border-blueprint-line/40 rounded-sm px-4 py-3 text-paper text-sm placeholder:text-steel-gray focus:outline-none focus:border-safety-orange transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-steel-light mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nama@perusahaan.com"
                  className="w-full bg-navy-deep border border-blueprint-line/40 rounded-sm px-4 py-3 text-paper text-sm placeholder:text-steel-gray focus:outline-none focus:border-safety-orange transition-colors"
                />
              </div>
              <div>
                <label htmlFor="pesan" className="block text-sm text-steel-light mb-1.5">
                  Pesan
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  required
                  rows={4}
                  placeholder="Ceritakan kebutuhan proyek Anda"
                  className="w-full bg-navy-deep border border-blueprint-line/40 rounded-sm px-4 py-3 text-paper text-sm placeholder:text-steel-gray focus:outline-none focus:border-safety-orange transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-safety-orange hover:bg-safety-orange-dim text-navy-deep font-display font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                Kirim via WhatsApp
                <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
