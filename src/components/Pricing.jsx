const plans = [
  {
    name: 'Gratis',
    price: 'Rp 0',
    period: '/selamanya',
    desc: 'Cocok untuk yang baru memulai usaha.',
    features: ['1 outlet', 'Kasir digital', 'Hingga 50 produk', 'Laporan dasar', 'Support komunitas'],
    cta: 'Mulai Gratis',
    featured: false,
  },
  {
    name: 'Pro',
    price: 'Rp 99rb',
    period: '/bulan',
    desc: 'Untuk UMKM yang siap berkembang pesat.',
    features: [
      'Hingga 3 outlet',
      'Produk tanpa batas',
      'Toko online + QRIS',
      'Laporan keuangan lengkap',
      'Program loyalti pelanggan',
      'Support prioritas 24/7',
    ],
    cta: 'Pilih Pro',
    featured: true,
  },
  {
    name: 'Bisnis',
    price: 'Rp 249rb',
    period: '/bulan',
    desc: 'Solusi lengkap untuk multi cabang.',
    features: ['Outlet tanpa batas', 'Semua fitur Pro', 'Manajemen tim & staf', 'API & integrasi', 'Akun manajer khusus'],
    cta: 'Hubungi Sales',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section className="section pricing" id="harga">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Harga</span>
          <h2 className="section-title">Paket yang pas untuk setiap usaha</h2>
          <p className="section-subtitle">
            Mulai gratis, upgrade kapan saja. Tanpa biaya tersembunyi dan bisa
            dibatalkan kapan pun.
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((p, i) => (
            <article
              key={p.name}
              className={`price-card reveal ${p.featured ? 'price-card--featured' : ''}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {p.featured && <span className="price-card__badge">Paling Populer</span>}
              <h3 className="price-card__name">{p.name}</h3>
              <p className="price-card__desc">{p.desc}</p>
              <div className="price-card__price">
                <strong>{p.price}</strong>
                <span>{p.period}</span>
              </div>
              <ul className="price-card__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="11" fill={p.featured ? 'rgba(255,255,255,.22)' : '#e6fbf7'} />
                      <path d="M7 12.5l3 3 7-7" stroke={p.featured ? '#fff' : '#00c2a8'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#daftar"
                className={`btn ${p.featured ? 'btn-light' : 'btn-ghost'} price-card__cta`}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
