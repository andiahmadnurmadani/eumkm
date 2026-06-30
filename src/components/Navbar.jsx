import { useEffect, useState } from 'react'
import Logo from './Logo'

const links = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Harga', href: '#harga' },
  { label: 'Testimoni', href: '#testimoni' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#beranda" className="navbar__brand" aria-label="eUMKM beranda">
          <Logo />
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#daftar" className="navbar__links-cta" onClick={() => setOpen(false)}>
            Coba Gratis
          </a>
        </nav>

        <div className="navbar__actions">
          <a href="#masuk" className="navbar__login">
            Masuk
          </a>
          <a href="#daftar" className="btn btn-primary navbar__cta">
            Coba Gratis
          </a>
          <button
            className="navbar__burger"
            aria-label="Buka menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? 'open' : ''} />
            <span className={open ? 'open' : ''} />
            <span className={open ? 'open' : ''} />
          </button>
        </div>
      </div>
    </header>
  )
}
