export default function AppMockup() {
  return (
    <div className="mockup">
      {/* Floating stat card - top */}
      <div className="mockup__float mockup__float--sales">
        <div className="mockup__float-icon" style={{ background: '#e6fbf7', color: '#00c2a8' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 18l5-6 4 4 7-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <span className="mockup__float-label">Penjualan Hari Ini</span>
          <span className="mockup__float-value">Rp 4.250.000</span>
        </div>
      </div>

      {/* Floating stat card - bottom */}
      <div className="mockup__float mockup__float--order">
        <div className="mockup__float-icon" style={{ background: 'rgba(109,94,252,.12)', color: '#6d5efc' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 2l1.5 3h9L18 2M5 6h14l-1.2 11.2a2 2 0 01-2 1.8H8.2a2 2 0 01-2-1.8L5 6z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <span className="mockup__float-label">Pesanan Baru</span>
          <span className="mockup__float-value">+128 order</span>
        </div>
      </div>

      {/* The dashboard screen */}
      <div className="mockup__screen">
        <div className="mockup__topbar">
          <span className="mockup__avatar">B</span>
          <div className="mockup__hello">
            <small>Selamat datang,</small>
            <strong>Toko Berkah Jaya</strong>
          </div>
          <span className="mockup__bell">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0" stroke="#8a90a8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <div className="mockup__kpis">
          <div className="mockup__kpi">
            <small>Omzet Bulan Ini</small>
            <strong>Rp 86,4 Jt</strong>
            <span className="up">▲ 18%</span>
          </div>
          <div className="mockup__kpi">
            <small>Total Produk</small>
            <strong>342</strong>
            <span className="neutral">24 kategori</span>
          </div>
        </div>

        <div className="mockup__chart">
          <div className="mockup__chart-head">
            <strong>Grafik Penjualan</strong>
            <span>7 hari terakhir</span>
          </div>
          <div className="mockup__bars">
            {[42, 60, 38, 78, 55, 92, 70].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        <div className="mockup__list">
          {[
            { n: 'Kopi Susu Gula Aren', q: '32 terjual', p: 'Rp 640.000' },
            { n: 'Roti Bakar Coklat', q: '21 terjual', p: 'Rp 420.000' },
            { n: 'Es Teh Jumbo', q: '54 terjual', p: 'Rp 270.000' },
          ].map((it) => (
            <div key={it.n} className="mockup__row">
              <span className="mockup__row-dot" />
              <div className="mockup__row-info">
                <strong>{it.n}</strong>
                <small>{it.q}</small>
              </div>
              <span className="mockup__row-price">{it.p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
