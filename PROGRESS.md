# Progress — Website PT Multi Karya Kalimantan

## Status Terakhir: 24 Juli 2026

### Sudah Selesai

- [x] Layout & semua section (Navbar, Hero, About, Services, Projects, WhyUs, Clients, Contact, Footer)
- [x] Tema blueprint/construction (navy, grid, safety orange)
- [x] Animasi blueprint grid & ScrollWalkingWorker SVG
- [x] Form kontak via WhatsApp (sudah fungsional)
- [x] Mobile responsive & hamburger menu
- [x] SEO metadata dasar di layout.tsx (title, description, keywords, OpenGraph)
- [x] Logo perusahaan (`public/logo.png`) — sudah dipasang di Navbar & Footer
- [x] Cleanup Projects — hapus proyek tanpa foto & placeholder text (19 Juli sore)
- [x] Logo rekanan/klien — 9 dari 11 klien sudah ada logo, 2 pakai teks fallback (19 Juli malam)
- [x] Google Maps embed — koordinat sudah benar (19 Juli malam)
- [x] Foto proyek — 5 foto asli sudah ditambahkan (19 Juli malam)
- [x] Ganti dummy text — semua konten di `lib/data.ts` sudah diganti dengan teks asli (20 Juli)
- [x] Info kontak — phone, email, WhatsApp, alamat sudah terisi di `lib/data.ts` (20 Juli)
- [x] Deskripsi layanan — General Contractor, Fabrication, Supplier diubah (20 Juli malam)
- [x] Kode layanan — SPEC-01/02/03 → MKK-01/02/03 (20 Juli malam)
- [x] Section label — "Sheet" → "Section" di semua komponen (20 Juli malam)
- [x] Favicon — diganti dengan logo perusahaan (20 Juli malam)
- [x] OG Image — placeholder 1200x630 sudah dibuat (20 Juli malam)
- [x] Footer copyright — "© 2026 PT Multi Karya Kalimantan · Developed by IBR DEV" (20 Juli malam)
- [x] SEO tambahan — metadataBase, Twitter cards, canonical URL, robots.txt, sitemap (20 Juli malam)
- [x] Package name — `mjb-website` → `mkk-website` (20 Juli malam)
- [x] Custom 404 page — tema blueprint/construction (24 Juli)
- [x] Deploy ke Vercel — https://pt-multi-karya-kalimantan.vercel.app (24 Juli)
- [x] Git repo — https://github.com/Ibrahm244/pt-multi-karya-kalimantan (24 Juli)

### Belum Selesai


| #   | Item                   | Lokasi        | Keterangan                                                                              |
| --- | ---------------------- | ------------- | --------------------------------------------------------------------------------------- |
| 1   | Verifikasi info kontak | `lib/data.ts` | ✅ Sudah benar, langsung ke nomor WA direktur |
| 2   | Social media links     | `Footer.tsx`  | ✅ Sengaja pakai akun developer, PT MKK belum punya sosmed resmi |


### Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + Framer Motion + Lucide React
- Font: Space Grotesk, Inter, IBM Plex Mono

### Riwayat Diskusi

**1. Foto Proyek** ✅

- Struktur sudah siap (19 Juli 2026)
- `lib/data.ts` — setiap project punya field `image`
- `Projects.tsx` — render `<Image>` dengan fallback gradient
- Folder: `public/projects/` (sudah dibuat)
- File: 5 foto (proyek-1, 2, 4, 5, 6) — proyek-3 sengaja tidak ada
- Format: JPG, PNG, WebP, AVIF
- Update 19 Juli sore: proyek "Fabrikasi Struktur Baja" dihapus (belum ada foto), placeholder text dihapus dari Projects.tsx

**2. Logo Perusahaan** ✅

- Sudah selesai (19 Juli 2026)
- File: `public/logo.png`
- Navbar: `Navbar.tsx:35-39` — `<Image>` 36x36
- Footer: `Footer.tsx:28-33` — `<Image>` 32x32
- Favicon belum diganti (masih default Next.js)

**3. Logo Rekanan/Klien** ✅

- Sudah selesai (19 Juli 2026 malam)
- Folder: `public/clients/` — 9 logo sudah ditambahkan
- `lib/data.ts` — array `clients` diubah dari string ke object `{ name, logo, size? }`
- `Clients.tsx` — komponen `ClientLogo` render `<Image>` dengan fallback teks
- 2 klien belum punya logo (Indo Tekhnik, Borneo Raj Multi) → tampilkan teks
- Ukuran: default, `lg` (Mitra Langgeng, Catur Elang), `xl` (PT RMM, KLN — desktop only)
- Mobile: logo berwarna (opacity 80%), Desktop: grayscale → berwarna saat hover
- Mobile: marquee auto-scroll, Desktop: static wrap

**4. Dummy Text & Kontak** ✅

- Sudah selesai (20 Juli 2026)
- Semua konten di `lib/data.ts` sudah menggunakan teks asli perusahaan
- Info kontak terisi: +62 821-1177-7654, [multikaryakalimantan7@gmail.com](mailto:multikaryakalimantan7@gmail.com), Ruko Sentra Eropa 1 Blok AA4 No. 28, Balikpapan Baru
- Perlu verifikasi dari klien apakah data sudah benar

**5. Deskripsi Layanan & Kode** ✅

- Sudah selesai (20 Juli 2026 malam)
- Deskripsi General Contractor, Fabrication, Supplier diubah menjadi lebih profesional
- Kode layanan: SPEC-01/02/03 → MKK-01/02/03 (branding perusahaan)

**6. Section Label** ✅

- Sudah selesai (20 Juli 2026 malam)
- Teks "Sheet 01-07" → "Section 01-07" di semua komponen
- CSS class `sheet-label` tetap tidak diubah (cukup teks tampilan)

**7. Favicon & OG Image** ✅

- Sudah selesai (20 Juli 2026 malam)
- Favicon: `app/favicon.ico` — konversi dari `public/logo.png` (32x32)
- OG Image: `public/og-image.jpg` — placeholder 1200x630 dengan logo + nama perusahaan

**8. Footer Copyright** ✅

- Sudah selesai (20 Juli 2026 malam)
- Diubah dari "IBR DEV" menjadi "© 2026 PT Multi Karya Kalimantan · Developed by IBR DEV"
- Developer credit tetap dipertahankan

**9. SEO Tambahan** ✅

- Sudah selesai (20 Juli 2026 malam)
- `app/layout.tsx`: metadataBase, Twitter cards, canonical URL, robots config, OG images
- `app/robots.ts`: rules + sitemap reference
- `app/sitemap.ts`: homepage entry
- Domain placeholder: `https://mkk-website.vercel.app` (belum punya domain sendiri)

**10. Package Name** ✅

- Sudah selesai (20 Juli 2026 malam)
- `package.json`: `mjb-website` → `mkk-website`

### Aset yang Sudah Ada


| File             | Lokasi                | Keterangan                              |
| ---------------- | --------------------- | --------------------------------------- |
| Logo perusahaan  | `public/logo.png`     | PNG transparan ✅                        |
| Foto proyek (5)  | `public/projects/`    | proyek-1, 2, 4, 5, 6 ✅                  |
| Logo rekanan (9) | `public/clients/`     | 9/11 sudah ada, 2 pakai teks fallback ✅ |
| Favicon          | `app/favicon.ico`     | Logo perusahaan (32x32) ✅               |
| OG Image         | `public/og-image.jpg` | Placeholder 1200x630 ✅                  |


### Aset yang Masih Dibutuhkan


| File           | Lokasi                | Keterangan                                            |
| -------------- | --------------------- | ----------------------------------------------------- |
| OG Image final | `public/og-image.jpg` | Ganti dengan desain yang lebih proper jika diperlukan |


### Catatan

- Domain placeholder sudah diganti dengan URL Vercel deployment
- `docs/contoh-perusahaan.pdf` sudah dihapus (tidak diperlukan)
- Tidak ada testing framework atau CI/CD
- Footer copyright masih "IBR DEV" (developer branding)

