const stats = [
  { value: '25.000+', label: 'UMKM bergabung' },
  { value: 'Rp 1,2 T', label: 'Transaksi diproses' },
  { value: '4,9/5', label: 'Rating pengguna' },
  { value: '98%', label: 'Pelanggan puas' },
]

export default function Stats() {
  return (
    <section className="stats reveal">
      <div className="container">
        <div className="stats__card">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
