# Product Requirements Document (PRD): SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)

## 1. Ringkasan Eksekutif
**SMOFBAR** (*Smart Office of BPS Kabupaten Bangka Barat*) adalah portal kendali operasional terpusat milik Badan Pusat Statistik (BPS) Kabupaten Bangka Barat. Portal ini mengintegrasikan 16 kanal halaman layanan internal, matriks kegiatan tahunan, pengelolaan beban kerja organik dan mitra, administrasi persuratan SRIKANDI & SIMORAT 2025, sistem akuntansi Kemenkeu/BPS, 6 fungsi statistik teknis, pembangunan Zona Integritas (ZI), inovasi layanan *Sedan Antik*, dokumentasi kronologis *Photo of The Day* (POTD), serta evaluasi kepuasan layanan 5 dimensi.

## 2. Tujuan & Sasaran Sistem
- **Satu Sumber Kebenaran (*Single Source of Truth*)**: Menyatukan lebih dari 150 tautan operasional (Google Sheets, Google Drive, AppSheet, SAKTI, SPAN, SRIKANDI, Webmonitoring BPS) dalam satu antarmuka React SPA berkecepatan tinggi.
- **Kemudahan Pencarian Instan (`CTRL+K`)**: Menyediakan indeks pencarian instan 20 entri utama dan seluruh tautan layanan lintas fungsi.
- **Transparansi & Akuntabilitas Kinerja**: Menampilkan embed matriks kegiatan, RPD, LDS, KJK, penilaian pegawai teladan triwulanan, hingga potret statistik makro Bangka Barat (8 slide).

## 3. Arsitektur Halaman & Fitur Utama (16 Halaman + Peta Situs + Legal Trio)

| Kode | Rute SPA | Nama Halaman | Fitur & Konten Utama |
| :--- | :--- | :--- | :--- |
| `00` | `/peta-situs` | Panduan Alur Presentasi & Peta Situs | 5 Alur Presentasi Terstruktur, Matriks 16 Halaman Interaktif, Mode Pratinjau Mobile 390px |
| `01` | `/` | Beranda - SMOFBAR | Asymmetric 7-5 Split Hero, Hero Office Showcase (2 slide), Bento Unit Directory (15 kanal), Featured Matrix & Evaluasi, Struktur Tim Kerja Viewer (2 bagan), Potret Statistik Carousel (8 slide + 4 KPI makro), Civic Dark Footer |
| `02` | `/subbagian-umum` | Subbagian Umum | 13 seksi layanan & 51 tautan aktif: Persuratan SRIKANDI, SIMORAT 2025, SK KPA, CKP, LDS, POK, FRA 2022-2025, E-Monev, ATK, SEKAR, BOS, KIP App, 14 aplikasi Akuntansi, SPJ 2022-2023, Kelengkapan Apel |
| `03` | `/manajemen-sdm` | Manajemen SDM | 5 Panel Monitoring Embed: Struktur Tim Kerja 2025, Monitoring Administrasi SDM, Disiplin Pegawai [KJK], Pegawai Teladan Triwulanan, Database Pegawai |
| `04` | `/statistik-sosial` | Statistik Sosial | Survei Utama (Sakernas, Susenas, Podes), Kinerja Statistik Sosial, Link Nomor Surat, Dashboard Sensus Penduduk 2020 |
| `05` | `/statistik-produksi` | Statistik Produksi | Progres AppSheet Monevprod (Pertanian, Industri, PEK), SITOPI, Dashboard & Spreadsheet Monitoring Produksi, Updating DPP & DUTL, Link Penting 2023/2024 |
| `06` | `/statistik-distribusi` | Statistik Distribusi | 14 Tautan Entri (SHP, SHPed, Keuangan, SHK, SHKK, SHPB, SBH 2022, Pariwisata, STKU, SKU/BCS, PAW-Poldis, Drive Ninja, Nota Dinas), Panel Inflasi & Publikasi, Video Edukasi SHPed |
| `07` | `/nerwilis` | Nerwilis (Neraca Wilayah) | 3 Kanal Utama (Neraca Produksi, Neraca Pengeluaran, Analisis Lintas Sektor), Kutipan Filosofis, 8 Tautan Operasional, 12 Link Entri/Upload (SKSPPI, LNPRT, PMTB, SKSIP, SKPS, SMAK, dll.), 2 Dashboard Embed |
| `08` | `/pti` | PTI (Pengolahan & TI) | 8 Proyek PTI 2024 (BBDA 2024, SKD, Mitra, Jadwal Publikasi, Susenas, Kepka Mitra, Monitoring DDA), 10 Portal Website BPS, Data DDA 2020-2024, Yuk Ngoding, Halo IPDS, R Podes Mantap |
| `09` | `/manajemen-lapangan-dan-mitra` | Manajemen Lapangan & Mitra | Portal Monitoring MITBAR 2026 (Google Sheets Embed), Database Mitra KEPKA 2026, Penilaian Kinerja Mitra |
| `10` | `/pembinaan-sektoral` | Pembinaan Sektoral & EPSS | Nomor Surat Pembinaan Sektoral, Portal EPSS 2023, Monitoring Asistensi Pembinaan OPD |
| `11` | `/reformasi-birokrasi` | Reformasi Birokrasi (ZI) | Video Pembangunan ZI BPS Bangka Barat, 6 Pilar Pembangunan Zona Integritas (Drive), Arsip Dokumen ZI 2022-2024 |
| `12` | `/inovasi` | Inovasi (Sedan Antik) | Showcase inovasi unggulan layanan data & diseminasi statistik *Sedan Antik* (`s.bps.go.id/sedantik`) |
| `13` | `/potd` | POTD (Arsip Photo of The Day) | Hub navigasi arsip kronologis harian per periode bulanan (82 log kegiatan) |
| `14` | `/potd-maret-2024` | POTD - Maret 2024 | 30 log kronologis kegiatan harian (02 - 18 Maret 2024) + Folder Google Drive Dokumentasi BRS |
| `15` | `/potd-februari-2024` | POTD - Februari 2024 | 52 log kronologis kegiatan harian (05 - 28 Februari 2024/2025) + 4 tautan dokumentasi (IG TPID, Berita Web, Drive FGD DDA, Drive Perpisahan) |
| `16` | `/analisis-evaluasi` | Analisis Evaluasi SMOFBAR | 5 Variabel Evaluasi (Akses, Tampilan, Kemudahan, Editing, Fitur), 2 Panel Grafik Embed Hasil Angket, CTA Form Evaluasi (`s.bps.go.id/evalsmofbar`) |
| `L1` | `/privacy-policy` | Kebijakan Privasi | Kebijakan pelindungan data pribadi pegawai & mitra sesuai UU PDP No. 27/2022 |
| `L2` | `/terms-and-conditions` | Syarat & Ketentuan | Ketentuan penggunaan portal internal SMOFBAR BPS Kabupaten Bangka Barat |
| `L3` | `/data-deletion` | Hapus Data Pengguna | Formulir & prosedur permohonan penghapusan/pemutakhiran data akun/mitra internal |

## 4. Sistem Desain & Token Visual (Figma Sync)
- **Tipografi**:
  - Heading & UI: `'Plus Jakarta Sans', sans-serif` (Medium 500, SemiBold 600, Bold 700, ExtraBold 800)
  - Monospace & Badge Metadata: `'Fira Code', monospace` (Regular 400, Medium 500, SemiBold 600, Bold 700)
- **Palet Warna**:
  - `--surface-page`: `#f7f9f8`
  - `--surface-brand-deep`: `#0c343d`
  - `--surface-brand-darker`: `#092830` / `#09252c`
  - `--surface-sage`: `#e7f0e4` (Border: `#c4d5c0` / `#c5d9bf`)
  - `--surface-sunken`: `#eef3f1`
  - `--surface-footer`: `#141c1e`
  - `--action-primary`: `#134f5c`
  - `--accent-gold`: `#facc15`
  - `--text-primary`: `#0e1d21`
  - `--text-secondary`: `#3d5258`
  - `--border-subtle`: `#d6e0de`

## 5. Non-Functional Requirements (NFR)
- **Kinerja**: First Contentful Paint (FCP) < 0.8s, navigasi antar-halaman SPA instan (< 16ms), ukuran bundle teroptimasi dengan SVG vektor tajam.
- **Aksesibilitas**: Pintasan keyboard global `Ctrl+K` / `Cmd+K` untuk membuka modal pencarian dan `Escape` untuk menutup semua popover/overlay.
- **Responsivitas**: Mendukung tampilan desktop penuh (`1280px` container di dalam `1440px` frame) serta mode responsif mobile (`390px` viewport + drawer/popover menu).
