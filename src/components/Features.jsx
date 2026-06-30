const features = [
  {
    title: 'Kasir Digital (POS)',
    desc: 'Catat transaksi penjualan dengan cepat, cetak struk, dan terima pembayaran tunai maupun QRIS.',
    color: '#6d5efc',
    bg: 'rgba(109,94,252,.1)',
    icon: (
      <path d="M5 7h14l-1 13H6L5 7zM9 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Manajemen Stok',
    desc: 'Pantau stok barang secara real-time, dapatkan notifikasi saat stok menipis, dan kelola supplier.',
    color: '#00c2a8',
    bg: '#e6fbf7',
    icon: (
      <path d="M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4 9-4V7M12 11v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Laporan Keuangan',
    desc: 'Lihat laba rugi, arus kas, dan laporan penjualan otomatis. Ekspor ke Excel atau PDF kapan saja.',
    color: '#ffb547',
    bg: 'rgba(255,181,71,.16)',
    icon: (
      <path d="M5 21V9m7 12V3m7 18v-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    ),
  },
  {
    title: 'Toko Online',
    desc: 'Buat etalase online instan, bagikan link ke pelanggan, dan terima pesanan langsung dari WhatsApp.',
    color: '#ef5da8',
    bg: 'rgba(239,93,168,.12)',
    icon: (
      <path d="M3 9h18M3 9l1.5-5h15L21 9M5 9v10a2 2 0 002 2h10a2 2 0 002-2V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Data Pelanggan',
    desc: 'Simpan data pelanggan, riwayat belanja, dan jalankan program poin loyalti untuk pelanggan setia.',
    color: '#3b82f6',
    bg: 'rgba(59,130,246,.12)',
    icon: (
      <path d="M16 21v-2a4 4 0 00-8 0v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Multi Cabang',
    desc: 'Kelola beberapa outlet sekaligus dari satu dashboard. Pantau performa tiap cabang dengan mudah.',
    color: '#10b981',
    bg: 'rgba(16,185,129,.12)',
    icon: (
      <path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
]

export default function Features() {
  return (
    <section className="section features" id="fitur">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Fitur Unggulan</span>
          <h2 className="section-title">Semua yang UMKM butuhkan, jadi satu</h2>
          <p className="section-subtitle">
            Tidak perlu berlangganan banyak aplikasi. eUMKM menyatukan seluruh
            kebutuhan operasional bisnis Anda dalam satu platform.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <article
              className="feature-card reveal"
              key={f.title}
              style={{ transitionDelay: `${(i % 3) * 90}ms` }}
            >
              <span className="feature-card__icon" style={{ background: f.bg, color: f.color }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  {f.icon}
                </svg>
              </span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
