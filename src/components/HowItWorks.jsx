const steps = [
  {
    no: '01',
    title: 'Daftar & Buat Akun',
    desc: 'Cukup dengan nomor WhatsApp atau email. Buat akun toko Anda gratis dalam hitungan menit.',
  },
  {
    no: '02',
    title: 'Atur Produk & Toko',
    desc: 'Tambahkan produk, harga, dan stok. Sesuaikan profil toko dan metode pembayaran Anda.',
  },
  {
    no: '03',
    title: 'Mulai Berjualan',
    desc: 'Layani pelanggan via kasir digital atau toko online. Transaksi tercatat otomatis dan rapi.',
  },
  {
    no: '04',
    title: 'Pantau & Berkembang',
    desc: 'Analisa laporan penjualan dan ambil keputusan tepat untuk mengembangkan bisnis Anda.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section howitworks" id="cara-kerja">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Cara Kerja</span>
          <h2 className="section-title">Mulai dalam 4 langkah mudah</h2>
          <p className="section-subtitle">
            Tanpa perlu keahlian teknis. eUMKM dirancang agar siapa pun bisa
            langsung menggunakannya.
          </p>
        </div>

        <div className="steps">
          {steps.map((s, i) => (
            <div
              className="step reveal"
              key={s.no}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="step__no">{s.no}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {i < steps.length - 1 && <span className="step__connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
