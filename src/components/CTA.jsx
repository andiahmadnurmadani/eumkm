export default function CTA() {
  return (
    <section className="section cta" id="daftar">
      <div className="container">
        <div className="cta__card reveal">
          <span className="cta__glow" aria-hidden="true" />
          <h2 className="cta__title">Siap bawa UMKM Anda naik kelas?</h2>
          <p className="cta__desc">
            Bergabung dengan 25.000+ pelaku UMKM yang sudah go digital bersama
            eUMKM. Gratis 14 hari, tanpa kartu kredit.
          </p>
          <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Masukkan email Anda"
              aria-label="Email"
              required
            />
            <button type="submit" className="btn btn-light">
              Daftar Gratis
            </button>
          </form>
          <p className="cta__note">Sudah punya akun? <a href="#masuk">Masuk di sini</a></p>
        </div>
      </div>
    </section>
  )
}
