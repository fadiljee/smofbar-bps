# SMOFBAR: Smart Office of BPS Kabupaten Bangka Barat

Portal Smart Office internal (**SMOFBAR**) untuk Badan Pusat Statistik Kabupaten Bangka Barat. Aplikasi ini menjadi pusat kendali kerja, direktori unit/tim kerja, akses dokumen operasional, manajemen penugasan pegawai, pemantauan berita daerah (Nerwilis & Statistik Sosial), dan panel administrasi terpadu.

## 1. Ringkasan Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework UI | React 19.2 + TypeScript 5.8 |
| Build Tool | Vite 6.4 (`@vitejs/plugin-react`), mendukung subfolder deploy via `VITE_BASE_PATH` |
| Styling | Tailwind CSS v4.1 (`@tailwindcss/vite`) + CSS Custom Properties, Apple Liquid Glass (`LiquidGlassIcon`, overlay kaca), dan tombol 3D tactile bevel |
| Animasi | `motion/react` (transisi halaman, tab panel, modal, dan toast notifikasi) |
| Ikon | `lucide-react` (ikon seragam lintas portal & panel admin) |
| Utilitas UI | `@radix-ui/*` (Dialog, Select, Tabs, Checkbox), `class-variance-authority`, `clsx`, `tailwind-merge` |
| Font | Plus Jakarta Sans, Geist & Fira Code |
| Routing | Custom History API router (`src/lib/routes.ts`, `usePortalNavigation`) dengan helper `withBasePath` |
| Backend Integrasi | Laravel 12 REST API + Sanctum (`fadiljee/backend-smofbar`) via `src/lib/api.ts` |

## 2. Arsitektur Aplikasi

Alur render utama berada di `src/App.tsx`:

1. **`AuthProvider` & `AuthGate`**:
   - Memeriksa sesi pengguna saat aplikasi dimuat.
   - `unauthenticated` diarahkan ke `/login` (`LoginPage`).
   - `password_required` diarahkan ke `/ganti-password` (`ChangePasswordPage`).
   - `authenticated` merender `AuthenticatedPortal` dan mengembalikan pengguna ke URL tujuan (`intendedPath`).
2. **`AuthenticatedPortal` & `PortalProvider`**:
   - Merender `<Navbar />` (termasuk `NavbarNotificationBell` untuk penugasan masuk) secara persisten di luar container transisi halaman (kecuali pada `/dashboard`, `/peta-situs`, dan halaman preview mobile).
   - Merender halaman aktif dari `PAGE_REGISTRY` (lazy-loaded per rute) di dalam wrapper `.page-enter`.
   - Menyediakan overlay global: `MoreMenuOverlay`, `SearchModalOverlay` (`Ctrl+K`), `MobileMenuPopover`, dan `TaskNotificationToast` (pojok kanan bawah bergaya iOS Stacked Liquid Glass).
3. **Sinkronisasi Data**:
   - `useApiQuery` (`src/hooks/useApiQuery.ts`) mengelola pemanggilan API dengan cache TTL, state loading, error, dan retry melalui `ApiStateFeedback`.
   - Script `npm run sync:news` (`scripts/fetch-nerwilis-news.mjs`) mengambil RSS berita Bangka Barat (Ekonomi/Nerwilis dan Statistik Sosial) lalu mendorong payload ke endpoint `POST /api/news/ingest`.

## 3. Daftar Halaman & Rute

### Autentikasi & Admin
- `/login` (`LoginPage`): Form masuk portal dengan NIP/email dan kata sandi.
- `/ganti-password` (`ChangePasswordPage`): Pembaruan kata sandi wajib bagi akun baru/reset.
- `/dashboard` (`AdminDashboardPage`): Panel administrasi untuk Super Admin, Kepala BPS, dan Ketua Tim Kerja:
  - `DashboardOverviewPanel`: Ringkasan KPI, shortcut aksi cepat, dan status sistem.
  - `AdminActivitiesPanel` & `HeadProgressPanel`: Manajemen penugasan pegawai/tim, pemantauan progres penerima, dan papan peringkat.
  - `SuperAdminUsersPanel`: Manajemen akun pengguna, peran, dan impor massal CSV.
  - `TeamCardsCrudPanel`: CRUD kartu layanan & tautan per unit kerja.
  - `TeamSpecialModulesPanel`: Pengelolaan modul khusus tim (Berita Nerwilis, Berita Sosial, Agenda PSS, Bukti Dukung ZI, Pilar Produksi, Mitra Lapangan).
  - `SuperAdminNewsSyncPanel`: Monitoring riwayat sinkronisasi berita, status ingest, dan arsip.
  - `SuperAdminPotretHomePanel`, `AdminSlidesPanel`, `AdminHrPanel`, `AdminEvaluationsPanel`, `ActivityLogsPanel`.

### Beranda (`/` - `BerandaPage`)
Tersusun atas 7 bagian utama secara berurutan:
1. `HeroSection`: Tajuk utama, CTA navigasi cepat, 3 kartu statistik bawah, dan karya visual hero (`HeroVisualArtwork`).
2. `BentoDirectorySection`: Direktori Unit Inti Portal dengan ikon Apple Liquid Glass ke seluruh tim kerja.
3. `MatrixEvaluasiSection`: Matriks evaluasi & pemantauan kinerja dengan ilustrasi kartu (`MatrixCardArtwork`).
4. `StrukturTimSection`: Ringkasan struktur koordinasi tim kerja.
5. `PotretStatistikSection`: 4 kartu indikator makro daerah + galeri/slider potret kegiatan statistik.
6. `EvaluasiPengembanganSection`: Banner gelap evaluasi & pengembangan organisasi.
7. `HomeFooterSection`: Footer kontak resmi BPS Kabupaten Bangka Barat, tautan cepat, dan tautan media sosial.

### Subhalaman Unit Kerja & Aktivitas (14 Halaman)
| ID | Rute | Halaman | Komponen |
| --- | --- | --- | --- |
| `02` | `/subbagian-umum` | Subbagian Umum | `SubbagianUmumPage` |
| `03` | `/manajemen-sdm` | Manajemen SDM | `ManajemenSdmPage` |
| `04` | `/statistik-sosial` | Statistik Sosial | `StatistikSosialPage` + `HarianEkonomiNeracaSection (variant="sosial")` |
| `05` | `/statistik-produksi` | Statistik Produksi | `StatistikProduksiPage` |
| `06` | `/statistik-distribusi` | Statistik Distribusi | `StatistikDistribusiPage` |
| `07` | `/nerwilis` | Neraca Wilayah & Analisis Statistik | `NerwilisPage` + `HarianEkonomiNeracaSection (variant="nerwilis")` |
| `08` | `/pti` | Pengolahan & TI (PTI) | `PtiPage` + `PtiSpreadsheetViewer` |
| `09` | `/lapangan-mitra` | Lapangan & Mitra | `LapanganMitraPage` |
| `10` | `/pembinaan-sektoral` | Pembinaan Statistik Sektoral | `PembinaanSektoralPage` |
| `11` | `/reformasi-birokrasi` | Reformasi Birokrasi | `ReformasiBirokrasiPage` |
| `12` | `/tim-humas` | Tim Humas | `TimHumasPage` |
| `13` | `/inovasi` | Inovasi | `InovasiPage` |
| `14` | `/analisis-evaluasi` | Analisis & Evaluasi | `AnalisisEvaluasiPage` |
| `15` | `/aktivitas` | Aktivitas & Penugasan | `AktivitasPage` |

### Legal & Utilitas
- `/privacy-policy` (`PrivacyPolicyPage`)
- `/terms-conditions` (`TermsConditionsPage`)
- `/data-deletion` (`DataDeletionPage`)
- `/peta-situs` (`PetaSitusPage`), `/preview/mobile-beranda`, `/preview/mobile-subbagian-umum`

## 4. Deployment cPanel & Sinkronisasi Berita Self-Hosted (PC Kantor 24 Jam)

### Topologi Produksi (`babar.web.bps.go.id` / `venus.bps.go.id`)
Aplikasi di-deploy sebagai subfolder bersama project lain pada cPanel BPS:
- **Frontend**: `https://babar.web.bps.go.id/smofbar/` -> `/home/babarweb/public_html/smofbar/` (dibuild dengan `VITE_BASE_PATH=/smofbar/` dan `VITE_API_URL=https://babar.web.bps.go.id/smofbar-api`).
- **Backend (Laravel 12, PHP 8.5)**:
  - Core Laravel (di luar `public_html`): `/home/babarweb/backend-smofbar/`
  - Entrypoint API publik: `https://babar.web.bps.go.id/smofbar-api/` -> `/home/babarweb/public_html/smofbar-api/` (termasuk symlink `storage`).

### Batasan Jaringan Server cPanel BPS
- **Outbound dari `venus.bps.go.id`**: port `22` dan `443` keluar ke `github.com` serta portal berita RSS diblokir firewall BPS, sehingga `git clone`/`git pull` maupun `php artisan news:sync` tidak dapat menarik data langsung dari server cPanel.
- **Inbound dari luar negeri (GitHub Actions)**: permintaan HTTPS dari IP GitHub Actions diblokir perimeter firewall BPS (`HTTP 403 Perimeter URL Block`) dan port SSH `22` tertutup dari internet publik.
- **Akses dari jaringan internal / VPN BPS**: HTTPS ke `https://babar.web.bps.go.id/smofbar-api/...` dan cPanel (`:2083`) dapat diakses normal.

### Mekanisme Sync & Scraping Berita (PC Windows Kantor 24 Jam)
Karena batasan firewall di atas, sinkronisasi berita dijalankan dari 1 PC Windows kantor yang aktif 24 jam menggunakan **Node.js LTS** (tanpa `npm install`) dan **Windows Task Scheduler**:

1. **Pengambilan RSS XML**: `scripts/fetch-nerwilis-news.mjs` mengirim HTTP GET ke 7 feed RSS (Google News Ekonomi, Wilayah, Kecamatan, Portal Regional Babel, Sosial & Kesejahteraan, Desa & Pendidikan, serta Mongabay Babel) dengan jeda 1,2 detik antar feed.
2. **Filter & Klasifikasi Lokal**:
   - Menyaring berita yang relevan secara geografis dengan Kabupaten Bangka Barat (menghindari false positive daerah lain).
   - Mendeteksi kecamatan (`Mentok`, `Parittiga`, `Jebus`, `Kelapa`, `Tempilang`, `Simpang Teritip`, atau `Bangka Barat`).
   - Mengklasifikasikan kategori Nerwilis (`ekonomi`, `pertambangan`, `pertanian`, `perikanan`, `lingkungan`, `pemerintahan`, `umum`) dan 6 kategori Statistik Sosial (`ketenagakerjaan`, `kemiskinan`, `kesehatan`, `pendidikan`, `kependudukan`, `sosial`).
   - Melakukan deduplikasi judul dan menyimpan cache lokal `nerwilis-news.json`.
3. **Push via HTTPS (`POST /api/news/ingest`)**: PC kantor mengirim hingga 250 berita dalam 1 request JSON ke `https://babar.web.bps.go.id/smofbar-api/api/news/ingest` dengan header autentikasi `X-Sync-Token` (`NEWS_INGEST_TOKEN`).
4. **Penyimpanan di Backend Laravel**: `NewsSyncController::ingest` memvalidasi token, memastikan seluruh kategori default tersedia (`NewsCategory::ensureDefaults()`), membuang berita kriminal, menyimpan berita secara idempoten (`insertOrIgnore` berbasis `url_hash` & `title_hash`), dan mencatat log ke `news_sync_logs`. Berita berusia lebih dari 7 hari otomatis masuk ke tabel `news_archives`.

#### Contoh Konfigurasi Task Scheduler Windows
Simpan `fetch-nerwilis-news.mjs` dan `run-sync.bat` di `C:\smofbar-sync\`:

```bat
@echo off
cd /d C:\smofbar-sync
set NEWS_INGEST_URL=https://babar.web.bps.go.id/smofbar-api/api/news/ingest
set NEWS_INGEST_TOKEN=ISI_TOKEN_NEWS_INGEST
set NEWS_SYNC_TRIGGER=windows-pc
node --use-system-ca fetch-nerwilis-news.mjs >> C:\smofbar-sync\sync.log 2>&1
```

Daftarkan jadwal harian (contoh 07:00 WIB) lewat PowerShell Administrator:
```powershell
schtasks /create /tn "SMOFBAR-News-Sync" /tr "C:\smofbar-sync\run-sync.bat" /sc daily /st 07:00 /ru SYSTEM /rl HIGHEST /f
```

### Mekanisme Auto Pull GitHub & Auto Deploy ke cPanel dari PC Kantor
PC kantor 24 jam juga dapat berfungsi sebagai jembatan CI/CD antara GitHub dan cPanel `venus.bps.go.id`:
- **Jalur 1 — GitHub Self-Hosted Runner + SSH Internal (jika port 22 terbuka dari jaringan kantor)**:
  - Pasang GitHub Self-Hosted Runner di PC kantor (hanya butuh outbound HTTPS 443 ke GitHub).
  - Setiap merge ke `main`, runner otomatis menjalankan `git pull`, `npm run build` (`VITE_BASE_PATH=/smofbar/`), lalu sinkronisasi file ke `public_html/smofbar/` dan `backend-smofbar/` lewat SSH/SCP internal.
- **Jalur 2 — cPanel API Token via HTTPS Port 2083 (jika port 22 juga tertutup dari kantor)**:
  - Buat token pada menu **Manage API Tokens** di cPanel.
  - Skrip di PC kantor melakukan `git pull`, build `dist/`, membuat arsip ZIP, lalu mengunggah dan mengekstrak file melalui cPanel UAPI (`https://venus.bps.go.id:2083/execute/Fileman/upload_files`) tanpa memerlukan SSH.

## 5. Struktur Direktori

```text
docs/
  desc.md                    # Ringkasan arsitektur, fitur, dan operasional SMOFBAR
  deploy-cpanel.md           # Panduan detail deploy subfolder cPanel
public/
  images/logo-bps.png        # Logo resmi BPS transparan
scripts/
  fetch-nerwilis-news.mjs    # Pengambil RSS Bangka Barat (Nerwilis + Sosial) & push ingest
src/
  App.tsx                    # Entry routing, AuthGate, persistent Navbar, TaskNotificationToast
  index.css                  # Tailwind v4 @theme, CSS tokens, tombol 3D tactile, animasi
  main.tsx                   # Bootstrap React root
  components/
    common/                  # ApiStateFeedback, TaskNotificationCenter, BackToTopButton, VisualAssets
    layout/                  # Navbar, SubpageLayout
    nerwilis/                # HarianEkonomiNeracaSection (variant nerwilis & sosial)
    overlays/                # MoreMenuOverlay, SearchModalOverlay, MobileMenuPopover
    distribusi/ & pti/       # Komponen khusus subhalaman distribusi & PTI
    ui/                      # Primitif UI (button, badge, dialog, liquid-glass-icon, pagination, select, table)
  context/                   # AuthContext, PortalContext
  data/                      # Data statis portal, kartu tim, produksi/distribusi/pti/inovasi
  hooks/                     # useAnimatedOverlay, useApiQuery, useAutoSlide, usePortalNavigation
  lib/                       # api.ts, routes.ts, pageCards.ts, utils.ts
  pages/
    admin/                   # Dashboard admin, penugasan, progres, sync berita & CRUD panel
    auth/                    # LoginPage, ChangePasswordPage
    home/                    # BerandaPage + 7 section Beranda
    legal/                   # Privacy, Terms, Data Deletion
    preview/                 # Peta situs & mobile preview shell
    subpages/                # 14 halaman unit kerja & Aktivitas
  types/                     # Definisi tipe TypeScript (api.ts, smofbar.ts)
```

## 6. Perintah Pengembangan

```bash
npm install        # Instal dependensi
npm run dev        # Jalankan server pengembangan Vite
npm run build      # Cek TypeScript (tsc -b) dan build produksi (vite build)
npm run preview    # Pratinjau hasil build produksi
npm run lint       # Jalankan ESLint
npm run sync:news  # Sinkronisasi data berita Nerwilis & Statistik Sosial
```
