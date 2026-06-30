import AppMockup from './AppMockup'

export default function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <span className="dot" /> Solusi #1 untuk UMKM Indonesia
          </span>

          <h1 className="hero__title">
            Kelola Bisnis UMKM Anda dari{' '}
            <span className="hero__highlight">Satu Aplikasi</span>
          </h1>

          <p className="hero__desc">
            eUMKM membantu Anda mengatur kasir, stok barang, laporan keuangan,
            hingga toko online dalam satu genggaman. Saatnya UMKM Anda naik kelas
            dan go digital tanpa ribet.
          </p>

          <div className="hero__actions">
            <a href="#daftar" className="btn btn-primary">
              Mulai Gratis Sekarang
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#cara-kerja" className="btn btn-ghost">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
              </svg>
              Lihat Cara Kerja
            </a>
          </div>

          <ul className="hero__perks">
            <li>
              <CheckIcon /> Gratis 14 hari
            </li>
            <li>
              <CheckIcon /> Tanpa kartu kredit
            </li>
            <li>
              <CheckIcon /> Setup 5 menit
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <AppMockup />
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#e6fbf7" />
      <path d="M7 12.5l3 3 7-7" stroke="#00c2a8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
