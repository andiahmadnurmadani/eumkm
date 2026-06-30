import Logo from './Logo'

const cols = [
  {
    title: 'Produk',
    links: ['Kasir Digital', 'Manajemen Stok', 'Toko Online', 'Laporan Keuangan', 'Multi Cabang'],
  },
  {
    title: 'Perusahaan',
    links: ['Tentang Kami', 'Karir', 'Blog', 'Mitra', 'Kontak'],
  },
  {
    title: 'Bantuan',
    links: ['Pusat Bantuan', 'Cara Memulai', 'Status Layanan', 'Syarat & Ketentuan', 'Kebijakan Privasi'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo light />
          <p>
            Aplikasi digital all-in-one yang membantu UMKM Indonesia mengelola
            dan mengembangkan bisnis dengan mudah.
          </p>
          <div className="footer__social">
            {['IG', 'FB', 'X', 'in'].map((s) => (
              <a key={s} href="#" aria-label={s} className="footer__social-link">
                {s}
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div className="footer__col" key={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} eUMKM. Seluruh hak cipta dilindungi.</span>
          <span>Dibuat dengan ❤️ untuk UMKM Indonesia</span>
        </div>
      </div>
    </footer>
  )
}
