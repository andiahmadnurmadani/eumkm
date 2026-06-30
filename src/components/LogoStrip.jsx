const brands = ['WarungKopi', 'BatikNusantara', 'FreshMart', 'KueLezat', 'TokoSerbaAda', 'GerobakSeru']

export default function LogoStrip() {
  return (
    <section className="logostrip">
      <div className="container">
        <p className="logostrip__caption">
          Dipercaya oleh <strong>25.000+</strong> pelaku UMKM di seluruh Indonesia
        </p>
        <div className="logostrip__row">
          {brands.map((b) => (
            <span key={b} className="logostrip__item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 21V9l9-6 9 6v12h-6v-7H9v7H3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
