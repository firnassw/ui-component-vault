# UI Component Vault

Katalog komponen React + TypeScript + Tailwind CSS hasil bedah desain
(hero, bento grid, navbar, pricing, footer, dan lainnya). Setiap komponen
adalah satu file yang mandiri (`self-contained`), responsif, memakai ikon
`lucide-react`, dan memakai teks/data placeholder bersih — tanpa aset
privat situs aslinya.

Dashboard katalog di `src/App.tsx` membaca satu sumber data tunggal:
`registry.json` di root proyek. Tambah komponen baru, dashboard dan
tabel di bawah ikut ter-update otomatis.

## Cara menjalankan

```bash
npm install
npm run dev     # dev server di http://localhost:5173
npm run build   # build produksi ke dist/
```

Kebutuhan: Node.js 20+ dan npm.

## Struktur folder

```text
ui-component-vault/
├── registry.json            # Single source of truth: daftar semua komponen
├── index.html
├── src/
│   ├── App.tsx              # Dashboard katalog (search, filter, grid, detail)
│   ├── main.tsx
│   └── index.css            # Tailwind CSS v4
├── components/
│   ├── hero/
│   │   └── hero-simple.tsx
│   ├── navbar/
│   │   └── navbar-simple.tsx
│   └── catalog/
│       ├── ecommerce-catalog.tsx
│       ├── ecommerce-navbar.tsx
│       ├── ecommerce-hero.tsx
│       ├── ecommerce-filter-sidebar.tsx
│       ├── ecommerce-product-card.tsx
│       └── ecommerce-sort-toolbar.tsx
├── public/
│   ├── registry.json        # Dibangkitkan otomatis dari registry.json root
│   └── llms.txt             # Dibangkitkan otomatis — pengantar untuk AI
├── scripts/
│   └── build-ai-index.mjs   # Generator public/registry.json + public/llms.txt
└── README.md
```

## Daftar komponen

| Nama | Kategori | Path | Palet | Font | Ditambahkan |
| --- | --- | --- | --- | --- | --- |
| Hero Simple | Hero | `components/hero/hero-simple.tsx` | `#111827`, `#ffffff`, `#4b5563`, `#2563eb` | Inter / system-ui | 2026-12-01 |
| Navbar Simple | Navbar | `components/navbar/navbar-simple.tsx` | `#111827`, `#ffffff`, `#6b7280`, `#2563eb` | Inter / system-ui | 2026-12-01 |
| Ecommerce Catalog | Catalog | `components/catalog/ecommerce-catalog.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Ecommerce Navbar | Catalog | `components/catalog/ecommerce-navbar.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Ecommerce Hero | Catalog | `components/catalog/ecommerce-hero.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Ecommerce Filter Sidebar | Catalog | `components/catalog/ecommerce-filter-sidebar.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Ecommerce Product Card | Catalog | `components/catalog/ecommerce-product-card.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Ecommerce Sort Toolbar | Catalog | `components/catalog/ecommerce-sort-toolbar.tsx` | `#E6E5E1`, `#090809`, `#C84A30`, `#8A8780` | Inter / system-ui | 2026-12-01 |
| Portfolio Navbar | Portfolio | `components/portfolio/portfolio-navbar.tsx` | `#F3F0E7`, `#121212`, `#55524B`, `#3A1FFF` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Hero | Portfolio | `components/portfolio/portfolio-hero.tsx` | `#F3F0E7`, `#3A1FFF`, `#121212`, `#C2390F` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Intro | Portfolio | `components/portfolio/portfolio-intro.tsx` | `#F3F0E7`, `#121212`, `#55524B`, `#3A1FFF` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Featured | Portfolio | `components/portfolio/portfolio-featured.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#C2390F` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Work Grid | Portfolio | `components/portfolio/portfolio-work-grid.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#8D897E` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Project Detail | Portfolio | `components/portfolio/portfolio-project-detail.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#8D897E` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Process | Portfolio | `components/portfolio/portfolio-process.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#FF5B2E` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Outro | Portfolio | `components/portfolio/portfolio-outro.tsx` | `#F3F0E7`, `#121212`, `#FF5B2E`, `#3A1FFF` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Footer | Portfolio | `components/portfolio/portfolio-footer.tsx` | `#121212`, `#F3F0E7`, `#FF5B2E`, `#8D897E` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio Contact Form | Portfolio | `components/portfolio/portfolio-contact-form.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#FF5B2E` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Portfolio About | Portfolio | `components/portfolio/portfolio-about.tsx` | `#F3F0E7`, `#121212`, `#3A1FFF`, `#E8E3D6` | Bricolage Grotesque / JetBrains Mono | 2026-12-01 |
| Agats Hero | Hero | `components/agats/agats-hero.tsx` | `#0F7A55`, `#F3F0EA`, `#FF9EC4`, `#1D2B25` | Anton / Archivo | 2026-12-01 |
| Agats Services Accordion | Accordion | `components/agats/agats-services-accordion.tsx` | `#F3F0EA`, `#1D2B25`, `#0F7A55`, `#9AA59F` | Anton / Archivo | 2026-12-01 |
| Agats Featured Work | Portfolio | `components/agats/agats-featured-work.tsx` | `#F3F0EA`, `#1D2B25`, `#0F7A55`, `#9AA59F` | Anton / Archivo | 2026-12-01 |

> Tabel ini mencerminkan `registry.json`. Saat menambah komponen, perbarui
> tabel ini dengan satu baris yang sama dengan entri registry-nya.

## Cara menambah komponen baru (3 langkah)

1. **Tambah file komponen** di `components/<kategori>/<nama-komponen>.tsx`
   — satu file React + TypeScript + Tailwind, mandiri, responsif,
   ikon `lucide-react`, teks/data placeholder bersih.
2. **Tambah satu entri di `registry.json`** dengan field yang sama seperti
   contoh yang ada:
   `id`, `name`, `category`, `description`, `path`, `palette` (array hex),
   `font`, `added` (format `YYYY-MM-DD`).
   Sertakan juga field `aiPrompt`: prompt siap tempel (Bahasa Inggris,
   120–180 kata) untuk membuat ulang komponen ini lewat v0 / ChatGPT /
   Claude / Cursor — panel detail menampilkannya di bagian "Prompt AI"
   beserta tombol salin.
   Jika komponennya ingin tampil sebagai preview live di dashboard,
   daftarkan juga di peta preview dan sumber kode di `src/App.tsx`
   (bagian `PREVIEW` dan `SOURCE`).
3. **Tambah satu baris di tabel di atas** dan jalankan `npm run build`
   untuk memastikan tidak ada error kompilasi. Dashboard (search, filter
   kategori, statistik, dan panel detail) ikut ter-update otomatis dari
   `registry.json` — tidak perlu mengedit layout dashboard.

## Memakai vault dengan AI

Vault ini bisa dipakai AI lain saat membangun web — cukup kirim link
https://ui-component-vault.vercel.app/ ke AI (v0 / ChatGPT / Claude /
Cursor). Cara kerjanya:

1. AI membaca katalog komponen di
   https://ui-component-vault.vercel.app/registry.json — semua field
   registry asli, ditambah `sourceUrl` (link raw GitHub tiap file) dan
   `source` (isi lengkap file `.tsx`). Ringkasannya ada di
   https://ui-component-vault.vercel.app/llms.txt.
2. AI memilih komponen yang paling cocok untuk tujuan web berdasarkan
   kategori dan deskripsi, mengambil kodenya, lalu menyesuaikan warna
   dan brand dengan proyek tersebut.
3. Di footer dashboard ada tombol **"Salin instruksi untuk AI"** yang
   menyalin teks instruksi siap tempel beserta link ke katalog.

Catatan perawatan: tiap tambah komponen baru, jalankan
`npm run build:ai-index` agar `public/registry.json` dan
`public/llms.txt` ikut ter-update — atau cukup jalankan `npm run build`,
karena langkah itu sudah dirangkai otomatis sebelum `tsc`/`vite`.

## Catatan desain

Gaya dashboard mengikuti selera minimalis, modern, dan editorial:
hierarki jelas, tipografi rapi, spacing konsisten, palet restrained,
tanpa gradien, glow, atau dekorasi berlebihan.

Preview kartu grid memakai bingkai scale-to-fit: komponen dirender pada
lebar desain 1280px lalu diperkecil dengan transform agar muat di kartu,
jadi tidak ada teks yang terpotong di tengah huruf. Preview di halaman
detail tampil selebar layar tanpa skala dan tetap interaktif.

## Logo

Simbol "Pintu Terbuka" (konsep D): panel solid + pintu brankas yang mengayun
terbuka, satu komponen (kotak lime `#D9F24F`) mengintip dari dalam. File master
ada di `brand/` — simbol warna/hitam/putih/ukuran kecil, lockup horizontal &
stacked, favicon, dan `brand-guidelines.md` (aturan pakai, ruang kosong,
ukuran minimum). Favicon situs memakai `vault-favicon.svg`.
