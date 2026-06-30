const items = [
  {
    quote:
      'Sejak pakai eUMKM, laporan keuangan warung saya jadi rapi. Saya tahu persis untung tiap hari tanpa pusing hitung manual.',
    name: 'Siti Rahayu',
    role: 'Pemilik Warung Makan, Bandung',
    initial: 'S',
    color: '#6d5efc',
  },
  {
    quote:
      'Fitur toko online-nya membantu banget. Pelanggan tinggal klik link, pesanan langsung masuk ke HP. Omzet naik 40%!',
    name: 'Budi Santoso',
    role: 'Owner Kedai Kopi, Yogyakarta',
    initial: 'B',
    color: '#00c2a8',
  },
  {
    quote:
      'Kelola 3 cabang toko kelontong dari satu HP. Stok kepantau, kasir gampang dipakai karyawan. Recommended buat UMKM!',
    name: 'Dewi Lestari',
    role: 'Pengusaha Retail, Surabaya',
    initial: 'D',
    color: '#ffb547',
  },
]

export default function Testimonials() {
  return (
    <section className="section testimonials" id="testimoni">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Testimoni</span>
          <h2 className="section-title">Cerita sukses pengguna eUMKM</h2>
          <p className="section-subtitle">
            Ribuan pelaku usaha sudah merasakan kemudahan mengelola bisnis
            bersama kami.
          </p>
        </div>

        <div className="testimonials__grid">
          {items.map((t, i) => (
            <figure
              className="testi-card reveal"
              key={t.name}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="testi-card__stars" aria-label="5 dari 5 bintang">
                {'★★★★★'}
              </div>
              <blockquote>"{t.quote}"</blockquote>
              <figcaption className="testi-card__person">
                <span className="testi-card__avatar" style={{ background: t.color }}>
                  {t.initial}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
