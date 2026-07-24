# Website CV Multi Jasa Barokah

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
  layout.tsx      -> font, metadata SEO (title, description)
  page.tsx         -> menyusun semua section jadi satu halaman
  globals.css       -> warna, font, animasi blueprint grid
components/
  Navbar.tsx        -> navigasi + menu hamburger mobile
  Hero.tsx          -> section pembuka (headline + animasi blueprint)
  About.tsx          -> Tentang Kami + statistik
  Services.tsx        -> Layanan Kami (grid kartu)
  Projects.tsx         -> Proyek / Portofolio (grid galeri)
  WhyUs.tsx             -> Kenapa Memilih Kami
  Clients.tsx            -> Logo strip klien & mitra
  Contact.tsx             -> Form kontak + info + placeholder peta
  Footer.tsx               -> Footer
  Reveal.tsx                -> wrapper animasi fade-in saat scroll
  SectionLabel.tsx            -> judul section bergaya "lembar gambar teknik"
lib/
  data.ts -> semua teks & data dummy (layanan, proyek, klien, dll) — edit di sini
```

## Yang Perlu Diganti

1. **Teks & data dummy** — semua ada di `lib/data.ts`, tinggal ubah isinya.
2. **Foto proyek asli** — di `components/Projects.tsx`, ganti placeholder pola garis
   dengan `<Image src="/foto-proyek.jpg" ... />` dari `next/image` setelah foto
   diletakkan di folder `public/`.
3. **Info kontak** — alamat, telepon, email ada langsung di `components/Contact.tsx`.
4. **Peta lokasi** — ganti placeholder di `Contact.tsx` dengan embed Google Maps
   (`<iframe src="URL_EMBED_MAPS" ... />`).
5. **Form kontak** — saat ini hanya menampilkan pesan sukses di layar (belum
   terhubung ke email/database). Sambungkan `handleSubmit` di `Contact.tsx` ke
   API atau layanan seperti Formspree/Resend sesuai kebutuhan.
6. **Nomor WhatsApp / sosial media** — link kosong (`href="#"`) di `Footer.tsx`,
   isi dengan link asli.

## Deploy

Paling mudah pakai [Vercel](https://vercel.com): hubungkan repo GitHub, deploy otomatis.

## Catatan Desain

Tema visual mengambil bahasa gambar teknik/blueprint konstruksi: grid garis biru
yang bergerak pelan di background, dan setiap section diberi label seperti
lembar gambar kerja ("Sheet 01", "Sheet 02", dst) lengkap dengan "title block"
di hero — sesuai identitas perusahaan sebagai kontraktor. Warna navy melambangkan
kertas blueprint, oranye sebagai warna keselamatan/safety yang umum di dunia
konstruksi.
