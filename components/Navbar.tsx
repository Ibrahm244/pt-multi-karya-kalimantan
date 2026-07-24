"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { nav } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-navy-deep/95 backdrop-blur border-b border-blueprint-line/30"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#beranda" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/logo.png"
            alt="PT Multi Karya Kalimantan"
            width={36}
            height={36}
            className="rounded-sm"
          />
          <span className="font-display font-semibold text-paper text-[15px] sm:text-base leading-tight tracking-tight">
            PT MULTI KARYA
            <br className="sm:hidden" /> KALIMANTAN
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm text-steel-light">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-safety-orange transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#kontak"
          className="hidden md:inline-flex items-center gap-2 bg-safety-orange hover:bg-safety-orange-dim text-navy-deep font-display font-semibold text-sm px-5 py-2.5 rounded-sm transition-colors"
        >
          Hubungi Kami
        </a>

        <button
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center w-10 h-10 text-paper border border-blueprint-line/50 rounded-sm"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="bg-navy-mid border-t border-blueprint-line/30 px-5 py-4 flex flex-col gap-1 font-body text-base">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-paper border-b border-blueprint-line/20 last:border-none"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="block text-center bg-safety-orange text-navy-deep font-display font-semibold px-5 py-3 rounded-sm"
            >
              Hubungi Kami
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
