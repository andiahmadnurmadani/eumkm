# eUMKM

Landing page modern untuk **eUMKM** — aplikasi digital all-in-one yang membantu UMKM Indonesia mengelola dan mengembangkan bisnisnya: kasir digital (POS), manajemen stok, laporan keuangan, toko online, dan multi cabang.

Dibangun dengan **React + Vite**.

## Fitur Landing Page

- Hero dengan mockup dashboard interaktif (SVG/CSS murni)
- Section fitur unggulan, cara kerja, showcase aplikasi kasir, statistik
- Paket harga, testimoni, dan call-to-action
- Desain responsif (desktop, tablet, mobile) dengan animasi reveal saat scroll

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka URL yang muncul (biasanya `http://localhost:5173`).

## Build Produksi

```bash
npm run build
npm run preview
```

## Struktur

```
src/
├── App.jsx              # Susunan halaman + reveal animation
├── App.css / index.css  # Design system
└── components/          # Navbar, Hero, Features, Pricing, dll
```
