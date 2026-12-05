# SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)

## 1. Ringkasan Proyek

**SMOFBAR** adalah portal kerja internal terpadu (*Smart Office*) untuk **Badan Pusat Statistik (BPS) Kabupaten Bangka Barat** (Kode Satker: `1903`). Portal ini menyatukan akses operasional harian seluruh fungsi dan tim kerja ke dalam satu aplikasi web *Single-Page Application* (SPA) yang cepat, terstruktur, dan responsif.

Cakupan utama portal meliputi:
- Administrasi umum, persuratan dinas (SRIKANDI, SIMORAT), SK KPA, CKP, SPJ, DIPA/POK, E-Monev, dan aplikasi akuntansi/perbendaharaan.
- Manajemen SDM, struktur tim kerja, disiplin pegawai (KJK), penilaian pegawai teladan, evaluasi PPNPN, serta manajemen tenaga ahli daya.
- Operasional fungsi teknis statistik: Statistik Sosial, Statistik Produksi, Statistik Distribusi, Nerwilis (Neraca Wilayah), serta PTI (Pengolahan & TI / IPDS).
- Layanan lintas sektor: Manajemen Lapangan & Mitra, Pembinaan Statistik Sektoral (PSS/EPSS), Reformasi Birokrasi & Monitoring Zona Integritas (ZI), Kehumasan, dan Analisis Evaluasi SMOFBAR.
- Automasi pembaruan berita ekonomi dan kewilayahan Kabupaten Bangka Barat pada halaman Nerwilis melalui GitHub Actions.

---

## 2. Tech Stack & Dependensi

| Kategori | Teknologi | Versi | Keterangan |
| :--- | :--- | :--- | :--- |
| **UI Library** | React & React DOM | `^19.2.0` | Arsitektur komponen fungsional SPA |
| **Bahasa** | TypeScript | `~5.8.2` | Strict type-checking via `tsc -b` |
| **Build Tool** | Vite | `^6.3.0` | Dev server, proxy RSS lokal, dan bundler produksi |
| **Styling** | Tailwind CSS + `@tailwindcss/vite` | `^4.1.0` | Utility-first CSS + custom design tokens |
| **Ikon** | Lucide React | `^1.16.0` | Koleksi ikon vektor ringan |
| **Tipografi** | Geist & Geist Mono (Google Fonts) | Webfont | Font antarmuka utama dan monospasi data/kode |
| **Runtime Script** | Node.js (ESM) | `22.x` | Skrip scraping RSS berita Nerwilis & CI/CD |
| **CI/CD & Cron** | GitHub Actions | - | Sync berita harian & auto-sync repo utama |
| **Hosting** | Vercel | - | Mendukung multi-branch deployment (Prod & Dev) |

---

## 3. Struktur Direktori Proyek

```text
.
├── .github/
│   └── workflows/
│       ├── daily-news-sync.yml        # Cron harian (07:00 WIB) pembaruan berita Nerwilis
│       └── sync-upstream-prod.yml     # Cron tiap 30 menit sync repo utama ke prod/smof & dev/fadil -> main
├── docs/
│   ├── DOCUMENTATION.md               # Dokumentasi teknis tambahan
│   ├── ERD.md                         # Diagram relasi entitas
│   ├── PRD.md                         # Product Requirements Document
│   └── news/
│       └── scrap-news.md              # Catatan sumber portal berita Bangka Barat
├── public/
│   └── data/
│       └── nerwilis-news.json         # Arsip berita Bangka Barat terkurasi (maks. 500 item)
├── scripts/
│   └── fetch-nerwilis-news.mjs        # Skrip Node.js fetcher & filter RSS berita Nerwilis
├── src/
│   ├── components/
│   │   ├── common/                    # LazyRevealSection, VisualAssets (logo, diagram, ilustrasi)
│   │   ├── distribusi/                # Artwork carousel Dokumentasi & Inflasi Distribusi
│   │   ├── layout/                    # Navbar (1 baris responsif) & SubpageLayout
│   │   ├── nerwilis/                  # HarianEkonomiNeracaSection (berita + filter + pagination)
│   │   ├── overlays/                  # MoreMenuOverlay, SearchModalOverlay (Ctrl+K), MobileMenuPopover
│   │   ├── pti/                       # PtiSpreadsheetViewer (embed spreadsheet interaktif)
│   │   └── index.ts                   # Barrel export komponen
│   ├── data/
│   │   ├── distribusiData.ts          # Data slide dokumentasi & inflasi Distribusi
│   │   ├── nerwilisNewsData.ts        # Tipe & helper berita Nerwilis
│   │   ├── portalData.ts              # Metadata halaman, menu navigasi, indeks pencarian, 8 slide Potret
│   │   ├── produksiData.ts            # Data 3 pilar & 35 survei Statistik Produksi
│   │   ├── ptiData.ts                 # Data layanan IT, pengolahan, diseminasi & Tim SIS
│   │   ├── reformasiBirokrasiData.ts  # Data Monitoring ZI 2027, LKE & 6 Pilar (Pemenuhan & Reform)
│   │   └── sektoralData.ts            # Data Agenda 2026 (4 Series), 5 Modul PSS & Arsip Bimtek 2025
│   ├── hooks/
│   │   ├── useAnimatedOverlay.ts      # Transisi buka/tutup modal & popover + shortcut ESC
│   │   ├── useAutoSlide.ts            # Logika auto-rotation carousel
│   │   ├── usePortalNavigation.ts     # State halaman aktif, scroll anchor, dan shortcut Ctrl+K
│   │   └── index.ts
│   ├── pages/
│   │   ├── home/                      # BerandaPage & 7 section (Hero, Bento, Matrix, Evaluasi, Struktur, Potret, Footer)
│   │   ├── legal/                     # PrivacyPolicyPage, TermsConditionsPage, DataDeletionPage
│   │   ├── preview/                   # PetaSitusPage (00), MobileBerandaPage (M1), MobileSubbagianUmumPage (M2)
│   │   ├── subpages/                  # 12 halaman fungsi/unit kerja (02 sampai 13)
│   │   └── index.ts                   # PAGE_REGISTRY pemetaan PageId -> Komponen
│   ├── types/
│   │   ├── smofbar.ts                 # Tipe PageId, PageMeta, NavItem, SearchEntryItem, dll.
│   │   └── index.ts
│   ├── App.tsx                        # Root router berbasis state & overlay global
│   ├── index.css                      # Konfigurasi Tailwind, CSS variables warna, font Geist & animasi
│   └── main.tsx                       # Entry point React
├── AGENTS.md                          # Aturan workflow Git (auto build, commit, PR & merge, pengecualian prod/smof)
├── index.html                         # HTML root & pemuatan Google Fonts (Geist & Geist Mono)
├── package.json                       # Manifest paket & npm scripts
├── tsconfig.json                      # Konfigurasi TypeScript
└── vite.config.ts                     # Konfigurasi Vite + dev proxy /api/google-news-rss
```

---

## 4. Daftar Halaman & Fitur Portal

Seluruh halaman didaftarkan melalui `PAGE_REGISTRY` di `src/pages/index.ts` dan dikelola lewat tipe `PageId`.

### A. Halaman Utama & Peta Situs
| Kode | Halaman | File | Ringkasan Isi |
| :---: | :--- | :--- | :--- |
| `00` | **Peta Situs** | `src/pages/preview/PetaSitusPage.tsx` | Panduan alur presentasi & peta navigasi seluruh halaman |
| `01` | **Beranda SMOFBAR** | `src/pages/home/BerandaPage.tsx` | Hero split, Direktori Bento 12 kanal, Matriks Kegiatan/Beban Kerja/To-Do, Evaluasi Pengembangan, Struktur Tim Kerja, Carousel 8 Potret Statistik Daerah, dan Footer Media Sosial |

### B. Halaman Fungsi & Unit Kerja (`02` - `13`)
| Kode | Halaman | File | Ringkasan Fitur |
| :---: | :--- | :--- | :--- |
| `02` | **Subbagian Umum** | `src/pages/subpages/SubbagianUmumPage.tsx` | Persuratan (SRIKANDI, SIMORAT 2025, Template Surat, SK KPA), CKP (Upload CKP), card **Materi Umum Administrasi** (Pedoman Administrasi, Template SPJ, File Lainnya), DIPA/POK & E-Monev, ATK/SEKAR/BOS/KiPApp/Drive Umum, **Akuntansi & Perbendaharaan** (E-Calk LK, SAKTI, GAJI PEGAWAI, SIMPONI), Rekap SPJ, dan Kelengkapan Apel |
| `03` | **Manajemen SDM** | `src/pages/subpages/ManajemenSdmPage.tsx` | Akses Cepat (Database Pegawai, Database Mitra, Form Evaluasi PPNPN), card **Manajemen Tenaga Ahli Daya** (DB Tenaga Ahli Daya, Laporan Harian, Evaluasi Kinerja, Dokumen Perjanjian Kinerja), Embed Struktur Tim Kerja 2025, Monitoring Administrasi SDM, Disiplin Pegawai (KJK), Pegawai Teladan Triwulanan, dan Direktori Database Pegawai |
| `04` | **Statistik Sosial** | `src/pages/subpages/StatistikSosialPage.tsx` | Layanan & tautan Sakernas, Susenas, Podes, Kinerja Sosial, dan Sensus Penduduk (SP2020) |
| `05` | **Statistik Produksi** | `src/pages/subpages/StatistikProduksiPage.tsx` | Mega Menu interaktif 3 pilar (Sumber Daya Hayati, Mineral & Konstruksi, Industri) dengan pencarian langsung mencakup 35 survei |
| `06` | **Statistik Distribusi** | `src/pages/subpages/StatistikDistribusiPage.tsx` | Jadwal Piket BRS, RAX-AL, 4 Survei Harga (SHP, SHPed, SHK, SHPB), VHTS, Sampel & Anggaran, serta carousel Dokumentasi & Inflasi |
| `07` | **Nerwilis (Neraca Wilayah)** | `src/pages/subpages/NerwilisPage.tsx` | Kanal utama & operasional Nerwilis, grafik Target & Realisasi (Tarel), dan **Harian Ekonomi & Berita Bangka Barat** dengan filter kategori serta pagination bernomor |
| `08` | **PTI (Pengolahan & TI)** | `src/pages/subpages/PtiPage.tsx` | Layanan IT, Diseminasi & Pelayanan (PST/DDA/KCDA), Pengolahan Survei & Peta, Tim SIS, serta `PtiSpreadsheetViewer` interaktif |
| `09` | **Manajemen Lapangan & Mitra** | `src/pages/subpages/LapanganMitraPage.tsx` | Embed MITBAR 2026, KEPKA 2026, dan penilaian kinerja mitra lapangan |
| `10` | **Pembinaan Statistik Sektoral** | `src/pages/subpages/PembinaanSektoralPage.tsx` | Agenda 2026 (4 Series), 5 Modul PSS, Arsip Bimtek 2025, tautan Zoom/Daftar Hadir/Sertifikat, dan Romantik Satu Data |
| `11` | **Reformasi Birokrasi & Monitoring ZI** | `src/pages/subpages/ReformasiBirokrasiPage.tsx` | Monitoring ZI 2027, LKE, Bukti Dukung 6 Pilar (Pemenuhan & Reform), PresiZi, dan ZIAPP |
| `12` | **Humas** | `src/pages/subpages/TimHumasPage.tsx` | Portal kehumasan, dokumentasi, SIPALINK, dan kanal media sosial resmi |
| `13` | **Analisis Evaluasi SMOFBAR** | `src/pages/subpages/AnalisisEvaluasiPage.tsx` | Hasil angket kepuasan 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur), grafik embed, dan tautan formulir evaluasi |

### C. Simulasi Mobile & Legal
- **Simulasi Mobile 390px:** `M1` (`MobileBerandaPage.tsx`) dan `M2` (`MobileSubbagianUmumPage.tsx`) menggunakan `MobilePreviewShell.tsx`.
- **Halaman Legal:** `privacy` (`PrivacyPolicyPage.tsx`), `terms` (`TermsConditionsPage.tsx`), dan `data-deletion` (`DataDeletionPage.tsx`).

---

## 5. Komponen Inti, Hooks & Sistem Navigasi

- **Navigasi Global (`Navbar.tsx`):** Header sticky 1 baris (`h-[66px]`), identitas brand konsisten di semua halaman, 5 menu utama (`Beranda`, `Subbagian Umum`, `Manajemen SDM`, `Statistik Sosial`, `Statistik Produksi`), tombol dropdown `Lainnya` dengan penghitung dinamis `{MORE_PAGE_IDS.length}`, tombol pencarian cepat (`Ctrl+K`), dan pemicu menu mobile.
- **Pencarian Instan (`SearchModalOverlay.tsx`):** Dapat dibuka lewat tombol `Cari...` atau pintasan keyboard `Ctrl+K` / `Cmd+K`, mengindeks seluruh halaman dan anchor section di Beranda.
- **Layout Subpage (`SubpageLayout.tsx`):** Menyediakan header hero seragam, efek `LazyRevealSection` bertahap, serta footer dengan tombol navigasi halaman sebelumnya/berikutnya dan *scroll-to-top*.
- **Custom Hooks (`src/hooks/`):**
  - `usePortalNavigation`: mengelola state halaman aktif, smooth scroll ke anchor, status overlay, dan listener keyboard (`Ctrl+K` / `Escape`).
  - `useAnimatedOverlay`: menangani animasi mount/unmount modal dan popover.
  - `useAutoSlide`: rotasi otomatis slide carousel dengan kontrol manual.

---

## 6. Sistem Desain & Tipografi

- **Palet Warna:** Menggunakan palet institusional BPS berbasis teal tua (`#0c343d`, `#134f5c`), aksen emas (`#facc15`), permukaan terang lembut (`#f7f9f8`, `#ffffff`, `#eef3f1`), aksen sage (`#e7f0e4`), dan teks gelap kontras tinggi (`#0e1d21`, `#3d5258`, `#546a70`).
- **Tipografi:** Menggunakan **Geist** untuk teks UI/heading (`--font-sans`) dan **Geist Mono** untuk label kode, badge angka, serta metadata (`--font-mono`), dengan skala fluid `clamp()` untuk heading utama.
- **Aksesibilitas:** Mendukung *skip link* (`Lewati ke konten utama`), fokus keyboard `:focus-visible`, target sentuh mobile minimal `44px`, atribut `aria-current`/`aria-expanded`/`aria-hidden`, serta `prefers-reduced-motion: reduce`.

---

## 7. Automasi Berita Nerwilis (RSS Scraper & Cron)

Halaman **Nerwilis (`07`)** dilengkapi panel berita terkurasi (`HarianEkonomiNeracaSection.tsx`) yang mengambil data dari `public/data/nerwilis-news.json`.

- **Skrip Scraper:** `scripts/fetch-nerwilis-news.mjs` (dapat dijalankan manual via `npm run sync:news`).
- **Sumber Berita:** Google News RSS terjangkar wilayah Bangka Barat (Mentok/Muntok, Parittiga, Simpang Teritip, Jebus, Kelapa, Tempilang, Tanjungkalian, Tanjungular), portal regional/nasional (Bangkapos, Pos Belitung, RRI Sungailiat, Babelpos, ANTARA, Metro TV News, Jawa Pos, Liputan6, VOI, GNFI, iNews), serta RSS langsung Mongabay Bangka Belitung.
- **Filter & Retensi:**
  - Filter ketat agar berita di luar cakupan Kabupaten Bangka Barat tidak masuk.
  - Deduplikasi berdasarkan URL/judul dan pengurutan terbaru.
  - *Rolling cap* maksimal **500 berita** agar ukuran file tetap ringan dan tidak menumpuk tanpa batas.
  - Hanya menulis ulang & commit jika daftar item benar-benar berubah.
- **Tampilan UI:** Pencarian, filter kategori, dan **pagination bernomor** (9 berita per halaman).
- **Jadwal Otomatis:** `.github/workflows/daily-news-sync.yml` berjalan setiap hari pukul **07:00 WIB** (`0 0 * * *` UTC) plus dukungan pemicu manual (`workflow_dispatch`).

---

## 8. Workflow Git, Sinkronisasi Repo Utama & Deployment

Repository fork (`fadiljee/smofbar-bps`) terhubung dengan repository utama (`jmyyyr14/Smofbar-bpsbabar`) dengan pembagian branch sebagai berikut:

| Branch | Peran | Target Deploy Vercel |
| :--- | :--- | :--- |
| `dev/fadil` | Branch kerja pengembangan fitur milik Fadil + sinkronisasi selektif dari repo utama | Preview / Dev |
| `main` | Branch default fork hasil merge dari `dev/fadil` (juga tempat menjalankan jadwal GitHub Actions) | Dev / Staging Fork |
| `prod/smof` | Mirror murni dari `jmyyyr14/Smofbar-bpsbabar:main` (**tidak pernah** di-PR atau di-merge ke `main`) | Production |

### Automasi Sinkronisasi (`.github/workflows/sync-upstream-prod.yml`)
Berjalan otomatis setiap **30 menit** (`*/30 * * * *`) dan dapat dipicu manual:
1. **Job `sync-prod-smof`:** Memeriksa SHA terbaru `jmyyyr14/Smofbar-bpsbabar:main` dan menyinkronkannya langsung ke `prod/smof` hanya jika ada commit baru.
2. **Job `sync-dev-fadil-and-main`:** Menarik perubahan file non-milik dari repo utama ke `dev/fadil`, memverifikasi `npm ci && npm run build`, lalu otomatis commit ke `dev/fadil` dan merge ke `main`.
   - **File terproteksi (tidak pernah ditimpa):** font Geist (`index.html`, `src/index.css`), layout `Navbar.tsx`, 6 halaman fitur milik Fadil (`SubbagianUmumPage`, `ManajemenSdmPage`, `StatistikSosialPage`, `NerwilisPage` beserta komponen/data/scraper berita, `PembinaanSektoralPage`, `ReformasiBirokrasiPage`), `portalData.ts`, `AGENTS.md`, `vite.config.ts`, `package*.json`, dan `.github/`.

---

## 9. Menjalankan Proyek Secara Lokal

### Prasyarat
- **Node.js** versi 20 atau 22+
- **npm** versi 10+

### Perintah Utama
```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan (Vite HMR + proxy RSS)
npm run dev

# 3. Verifikasi tipe TypeScript & build produksi
npm run build

# 4. Pratinjau hasil build produksi secara lokal
npm run preview

# 5. Sinkronisasi manual data berita Nerwilis
npm run sync:news

# 6. Jalankan linter
npm run lint
```
