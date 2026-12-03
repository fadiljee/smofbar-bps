# Dokumentasi Sistem: SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)

## 1. Ikhtisar Proyek
Aplikasi web React JS (**Vite + React 19 + TypeScript + Tailwind CSS v4**) yang mengimplementasikan secara presisi desain prototipe Figma **SMOFBAR — BPS Bangka Barat** (`fileKey: zCgAM39DiVr1VOdFQ0IEDb`).

## 2. Struktur Direktori
```text
Smofbar/
├── public/                 # Aset publik & ikon
├── src/
│   ├── assets/             # Ilustrasi SVG & visual beresolusi tinggi (Hero, Bagan Struktur, Potret Statistik, Kartu Matriks)
│   ├── components/
│   │   ├── Navbar.tsx              # Navigasi utama + Trigger More (10) + Trigger Search (CTRL+K) + Mobile Header
│   │   ├── MoreMenuOverlay.tsx     # Popover Menu More (10 Subpage + Evaluasi + Peta Situs)
│   │   ├── SearchModalOverlay.tsx  # Modal Pencarian Instan (20 Entri + Filter Real-time)
│   │   ├── MobileMenuDrawer.tsx    # Popover Menu Mobile (320px) & Mode Pratinjau Mobile (390px)
│   │   ├── SubpageLayout.tsx       # Wrapper standar halaman 02-16 lengkap dengan Hero & Presentation Stepper Footer
│   │   └── VisualAssets.tsx        # Komponen visual SVG berketajaman tinggi sesuai tema Figma SMOFBAR
│   ├── data/
│   │   └── portalData.ts           # Basis data lengkap 16 halaman, 82 log POTD, 20 entri pencarian, dan tautan resmi
│   ├── pages/
│   │   ├── PetaSitus00.tsx         # 00 / Panduan Alur Presentasi & Peta Situs Interaktif (16 Halaman)
│   │   ├── Beranda01.tsx           # 01 / Beranda - SMOFBAR (Hero Split, Bento 15 Kanal, 4 Matriks, Struktur, 8 Potret)
│   │   ├── SubbagianUmum02.tsx     # 02 / Subbagian Umum (13 Seksi, 51 Tautan)
│   │   ├── ManajemenSdm03.tsx      # 03 / Manajemen SDM (5 Panel Embed & Pegawai Teladan)
│   │   ├── StatistikSosial04.tsx   # 04 / Statistik Sosial (Sakernas, Susenas, Podes, SP2020)
│   │   ├── StatistikProduksi05.tsx # 05 / Statistik Produksi (AppSheet, SITOPI, KSA, DPP/DUTL)
│   │   ├── StatistikDistribusi06.tsx # 06 / Statistik Distribusi (14 Tautan Entri, Inflasi, Video SHPed)
│   │   ├── Nerwilis07.tsx          # 07 / Nerwilis (23 Tautan, Kutipan Cak Nun, Chart Tarel & News)
│   │   ├── Pti08.tsx               # 08 / PTI - Pengolahan & TI (29 Tautan: BBDA, 10 Web BPS, DDA, Halo IPDS)
│   │   ├── LapanganMitra09.tsx     # 09 / Manajemen Lapangan & Mitra (MITBAR 2026, KEPKA 2026)
│   │   ├── PembinaanSektoral10.tsx # 10 / Pembinaan Sektoral & EPSS 2023
│   │   ├── ReformasiBirokrasi11.tsx # 11 / Reformasi Birokrasi & 6 Pilar ZI
│   │   ├── Inovasi12.tsx           # 12 / Inovasi - Sedan Antik
│   │   ├── PotdHub13.tsx           # 13 / POTD - Arsip Photo of The Day Hub
│   │   ├── PotdMaret14.tsx         # 14 / POTD - Maret 2024 (30 Log Kegiatan)
│   │   ├── PotdFebruari15.tsx      # 15 / POTD - Februari 2024 (52 Log Kegiatan)
│   │   ├── AnalisisEvaluasi16.tsx  # 16 / Analisis Evaluasi SMOFBAR (5 Variabel & 2 Grafik)
│   │   └── LegalPages.tsx          # Halaman Kebijakan Privasi, Syarat & Ketentuan, dan Hapus Data
│   ├── App.tsx             # State router utama, keyboard shortcuts (CTRL+K, ESC), & integrasi halaman
│   ├── main.tsx            # Entry point React 19
│   └── index.css           # Konfigurasi Tailwind CSS v4 & variabel warna Figma
├── PRD.md                  # Product Requirements Document
├── ERD.md                  # Entity Relationship Diagram
└── DOCUMENTATION.md        # Dokumentasi teknis & panduan penggunaan
```

## 3. Cara Menjalankan Aplikasi
1. **Instalasi Dependensi**:
   ```bash
   npm install
   ```
2. **Menjalankan Server Pengembangan (Development)**:
   ```bash
   npm run dev
   ```
3. **Build untuk Produksi**:
   ```bash
   npm run build
   ```

## 4. Fitur Interaktif Utama
- **Presentation Stepper (`00` - `16`)**: Setiap halaman memiliki bilah navigasi presentasi di bagian bawah untuk berpindah maju/mundur secara berurutan dari Halaman `00` (Peta Situs) hingga `16` (Analisis Evaluasi).
- **Hero Office Showcase & Struktur Tim Kerja Switcher**: Di halaman Beranda, pengguna dapat mengganti slide antara *01 Identitas SMOFBAR* dan *02 Gedung Kantor BPS*, serta *Bagan 01: Struktur Utama TA 2024* dan *Bagan 02: Susunan Anggota Tim Kerja*.
- **Carousel 8 Slide Potret Statistik Bangka Barat**: Dilengkapi kontrol nomor slide `1`–`8`, tombol `<` / `Berikutnya >`, serta tombol `Jeda / Putar` otomatis.
- **Pencarian Global (`CTRL+K`)**: Menampilkan 20 entri pencarian sesuai prototipe Figma dan mendukung pemfilteran kata kunci secara langsung.
