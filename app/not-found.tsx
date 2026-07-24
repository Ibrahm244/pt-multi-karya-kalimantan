import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-navy-deep px-5">
      {/* Blueprint grid */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />
      <div className="absolute inset-0 blueprint-grid-fine pointer-events-none" />

      {/* Corner crosshairs */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
        preserveAspectRatio="none"
      >
        <line
          x1="24"
          y1="0"
          x2="24"
          y2="100%"
          stroke="var(--color-blueprint-line)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="24"
          x2="100%"
          y2="24"
          stroke="var(--color-blueprint-line)"
          strokeWidth="1"
        />
      </svg>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-safety-orange/8 blur-3xl pointer-events-none" />

      <div className="relative text-center">
        {/* Section label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-safety-orange animate-pulse-soft" />
          <span className="sheet-label text-[11px] sm:text-xs text-caution-yellow uppercase">
            Error 404 / Halaman Tidak Ditemukan
          </span>
        </div>

        {/* 404 number */}
        <h1 className="font-display font-bold text-[8rem] sm:text-[12rem] leading-none text-blueprint-line/30 select-none">
          404
        </h1>

        {/* Message */}
        <div className="mt-4 max-w-md mx-auto">
          <h2 className="font-display font-semibold text-paper text-xl sm:text-2xl mb-3">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-steel-light text-sm sm:text-base leading-relaxed mb-8">
            Sepertinya halaman yang Anda cari sudah dipindahkan atau tidak
            tersedia. Periksa kembali URL atau kembali ke beranda.
          </p>
        </div>

        {/* Back to home button */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-safety-orange hover:bg-safety-orange-dim text-navy-deep font-display font-semibold text-sm sm:text-base px-8 py-3.5 rounded-sm transition-colors"
        >
          Kembali ke Beranda
        </Link>

        {/* Title block */}
        <div className="mt-12 mx-auto w-full max-w-[320px] border border-blueprint-line/50 bg-navy-mid/60 backdrop-blur-sm">
          <div className="grid grid-cols-2 title-block text-[10px] sm:text-[11px] text-steel-light">
            <div className="col-span-2 px-3 py-2 border-b border-blueprint-line/40 text-paper">
              PT MULTI KARYA KALIMANTAN
            </div>
            <div className="px-3 py-2 border-b border-r border-blueprint-line/40">
              STATUS
              <br />
              <span className="text-caution-yellow">ERROR</span>
            </div>
            <div className="px-3 py-2 border-b border-blueprint-line/40">
              KODE
              <br />
              <span className="text-caution-yellow">404</span>
            </div>
            <div className="col-span-2 px-3 py-2">
              KETERANGAN
              <br />
              <span className="text-caution-yellow">
                HALAMAN TIDAK DITEMUKAN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
