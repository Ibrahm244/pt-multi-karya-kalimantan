# Website PT Multi Karya Kalimantan

Company profile website — Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

## Struktur Folder

```
app/
  layout.tsx        -> font, metadata SEO (title, description, OpenGraph, Twitter)
  page.tsx          -> menyusun semua section jadi satu halaman
  globals.css       -> warna, font, animasi blueprint grid
  not-found.tsx     -> custom 404 page
  robots.ts         -> robots.txt untuk SEO
  sitemap.ts        -> sitemap untuk SEO
  favicon.ico       -> favicon perusahaan
components/
  Navbar.tsx        -> navigasi + menu hamburger mobile
  Hero.tsx          -> section pembuka (headline + animasi blueprint)
  About.tsx         -> Tentang Kami + statistik
  Services.tsx      -> Layanan Kami (grid kartu)
  Projects.tsx      -> Proyek / Portofolio (grid galeri)
  WhyUs.tsx         -> Kenapa Memilih Kami
  Clients.tsx       -> Logo strip klien & mitra
  Contact.tsx       -> Form kontak via WhatsApp + info + Google Maps
  Footer.tsx        -> Footer
  Reveal.tsx        -> wrapper animasi fade-in saat scroll
  SectionLabel.tsx  -> judul section bergaya "lembar gambar teknik"
lib/
  data.ts           -> semua teks & data (layanan, proyek, klien, kontak)
public/
  logo.png          -> logo perusahaan
  og-image.jpg      -> Open Graph image
  projects/         -> foto proyek (proyek-1, 2, 4, 5, 6)
  clients/          -> logo klien (9 logo)
```

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + Framer Motion + Lucide React
- Font: Space Grotesk, Inter, IBM Plex Mono

## Deploy

Paling mudah pakai [Vercel](https://vercel.com): hubungkan repo GitHub, deploy otomatis.

## Catatan Desain

Tema visual mengambil bahasa gambar teknik/blueprint konstruksi: grid garis biru
yang bergerak pelan di background, dan setiap section diberi label seperti
lembar gambar kerja ("Section 01", "Section 02", dst) lengkap dengan "title block"
di hero — sesuai identitas perusahaan sebagai kontraktor. Warna navy melambangkan
kertas blueprint, oranye sebagai warna keselamatan/safety yang umum di dunia
konstruksi.
