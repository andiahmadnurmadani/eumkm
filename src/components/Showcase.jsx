const points = [
  {
    title: 'Akses di mana saja',
    desc: 'Buka dari HP, tablet, atau laptop. Data tersinkron otomatis di cloud secara real-time.',
  },
  {
    title: 'Pembayaran lengkap',
    desc: 'Dukung tunai, kartu, QRIS, dan e-wallet. Pelanggan bebas memilih cara bayar.',
  },
  {
    title: 'Aman & terenkripsi',
    desc: 'Data bisnis Anda dilindungi enkripsi tingkat bank dan dicadangkan otomatis.',
  },
]

export default function Showcase() {
  return (
    <section className="section showcase">
      <div className="container showcase__inner">
        <div className="showcase__visual reveal">
          <div className="showcase__phone">
            <div className="showcase__phone-notch" />
            <div className="showcase__phone-screen">
              <div className="showcase__app-top">
                <span>eUMKM Kasir</span>
                <span className="showcase__online">● Online</span>
              </div>
              <div className="showcase__cart">
                {['Nasi Goreng Spesial', 'Es Jeruk Segar', 'Ayam Bakar Madu'].map((p, i) => (
                  <div key={p} className="showcase__cart-item">
                    <span>{p}</span>
                    <strong>x{i + 1}</strong>
                  </div>
                ))}
              </div>
              <div className="showcase__total">
                <span>Total Bayar</span>
                <strong>Rp 87.000</strong>
              </div>
              <div className="showcase__pay">Bayar Sekarang</div>
            </div>
          </div>
          <span className="showcase__qr" aria-hidden="true">
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 3h3m3 0v3m-6 0h3" stroke="#11142b" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <small>QRIS</small>
          </span>
        </div>

        <div className="showcase__copy reveal">
          <span className="eyebrow">Kenapa eUMKM?</span>
          <h2 className="section-title">Dibuat khusus untuk pejuang UMKM</h2>
          <p className="section-subtitle">
            Kami paham tantangan menjalankan usaha kecil. eUMKM hadir simpel,
            ringan, dan terjangkau supaya Anda bisa fokus melayani pelanggan.
          </p>

          <ul className="showcase__points">
            {points.map((p) => (
              <li key={p.title}>
                <span className="showcase__check">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5l4 4 10-10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <a href="#daftar" className="btn btn-primary">
            Coba Sekarang, Gratis
          </a>
        </div>
      </div>
    </section>
  )
}
