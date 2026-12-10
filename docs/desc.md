# SMOFBAR: Smart Office of BPS Kabupaten Bangka Barat

Portal Smart Office internal (**SMOFBAR**) untuk Badan Pusat Statistik Kabupaten Bangka Barat. Aplikasi ini menjadi pusat kendali kerja, direktori unit/tim kerja, akses dokumen operasional, pemantauan kegiatan statistik, dan panel administrasi terpadu.

## 1. Ringkasan Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework UI | React 19.2 + TypeScript 5.8 |
| Build Tool | Vite 6.3 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS v4.1 (`@tailwindcss/vite`) + CSS Custom Properties |
| Ikon | `@heroicons/react` v2.2 (outline) untuk UI portal, `lucide-react` pada komponen shadcn/ui admin & halaman upstream |
| Utilitas UI | `class-variance-authority`, `clsx`, `tailwind-merge` |
| Font | Geist (sans-serif) & Geist Mono via Google Fonts |
| Routing | Custom History API router (`src/lib/routes.ts`, `usePortalNavigation`) |
| Backend Integrasi | REST API client (`src/lib/api.ts`) dengan fallback data statis saat offline/gagal muat |

## 2. Arsitektur Aplikasi

Alur render utama berada di `src/App.tsx`:

1. **`AuthProvider` & `AuthGate`**:
   - Memeriksa sesi pengguna saat aplikasi dimuat.
   - `unauthenticated` diarahkan ke `/login` (`LoginPage`).
   - `password_required` diarahkan ke `/ganti-password` (`ChangePasswordPage`).
   - `authenticated` merender `AuthenticatedPortal` dan mengembalikan pengguna ke URL tujuan (`intendedPath`).
2. **`AuthenticatedPortal` & `PortalProvider`**:
   - Merender `<Navbar />` secara persisten di luar container transisi halaman (kecuali pada `/dashboard`, `/peta-situs`, dan halaman preview mobile).
   - Merender halaman aktif dari `PAGE_REGISTRY` di dalam wrapper `.page-enter`.
   - Menyediakan tiga overlay global: `MoreMenuOverlay`, `SearchModalOverlay`, dan `MobileMenuPopover`.
3. **Sinkronisasi Data**:
   - `useApiQuery` (`src/hooks/useApiQuery.ts`) mengelola pemanggilan API dengan state loading, error, dan retry melalui `ApiStateFeedback`.
   - Script `npm run sync:news` (`scripts/fetch-nerwilis-news.mjs`) digunakan untuk sinkronisasi berita harian ekonomi & neraca (Nerwilis).

## 3. Daftar Halaman & Rute

### Autentikasi & Admin
- `/login` (`LoginPage`): Form masuk portal dengan email/username dan kata sandi.
- `/ganti-password` (`ChangePasswordPage`): Pembaruan kata sandi wajib bagi akun baru/reset.
- `/dashboard` (`AdminDashboardPage`): Panel administrasi untuk pengguna dengan hak akses `can_access_admin`, mencakup:
  - `/dashboard` (`DashboardOverviewPanel`): Ringkasan metrik & aktivitas portal.
  - `/dashboard/users` (`SuperAdminUsersPanel`): Manajemen akun pengguna dan peran.
  - `/dashboard/tim/:code` (`TeamCardsCrudPanel`): CRUD kartu layanan per unit kerja.
  - `/dashboard/modul/:mod` (`TeamSpecialModulesPanel`): Pengelolaan modul khusus (berita, dokumentasi, dll.).

### Beranda (`/` - `BerandaPage`)
Tersusun atas 7 bagian utama secara berurutan:
1. `HeroSection`: Tajuk utama, deskripsi singkat, CTA navigasi cepat, dan karya visual hero (`HeroVisualArtwork`).
2. `BentoDirectorySection`: Direktori Unit Inti Portal (kartu seragam ke seluruh tim kerja).
3. `MatrixEvaluasiSection`: Matriks evaluasi & pemantauan kinerja dengan ilustrasi kartu (`MatrixCardArtwork`).
4. `StrukturTimSection`: Ringkasan struktur koordinasi tim kerja.
5. `PotretStatistikSection`: Galeri/slider potret kegiatan statistik (`PotretSlideVisual`).
6. `EvaluasiPengembanganSection`: Banner gelap evaluasi & pengembangan organisasi.
7. `HomeFooterSection`: Footer kontak resmi BPS Kabupaten Bangka Barat, tautan cepat, dan tautan media sosial.

### Subhalaman Unit Kerja (13 Unit)
| ID | Rute | Halaman | Komponen |
| --- | --- | --- | --- |
| `02` | `/subbagian-umum` | Subbagian Umum | `SubbagianUmumPage` |
| `03` | `/manajemen-sdm` | Manajemen SDM | `ManajemenSdmPage` |
| `04` | `/statistik-sosial` | Statistik Sosial | `StatistikSosialPage` |
| `05` | `/statistik-produksi` | Statistik Produksi | `StatistikProduksiPage` |
| `06` | `/statistik-distribusi` | Statistik Distribusi | `StatistikDistribusiPage` |
| `07` | `/nerwilis` | Neraca Wilayah & Analisis Statistik | `NerwilisPage` + `HarianEkonomiNeracaSection` |
| `08` | `/pti` | Pengolahan & TI (PTI) | `PtiPage` + `PtiSpreadsheetViewer` |
| `09` | `/lapangan-mitra` | Lapangan & Mitra | `LapanganMitraPage` |
| `10` | `/pembinaan-sektoral` | Pembinaan Statistik Sektoral | `PembinaanSektoralPage` |
| `11` | `/reformasi-birokrasi` | Reformasi Birokrasi | `ReformasiBirokrasiPage` |
| `12` | `/tim-humas` | Tim Humas | `TimHumasPage` |
| `13` | `/inovasi` | Inovasi | `InovasiPage` |
| `14` | `/analisis-evaluasi` | Analisis & Evaluasi | `AnalisisEvaluasiPage` |

### Legal & Utilitas
- `/privacy-policy` (`PrivacyPolicyPage`)
- `/terms-conditions` (`TermsConditionsPage`)
- `/data-deletion` (`DataDeletionPage`)
- `/peta-situs` (`PetaSitusPage`), `/preview/mobile-beranda`, `/preview/mobile-subbagian-umum`

## 4. Struktur Direktori

```text
public/
  images/logo-bps.png        # Logo resmi BPS transparan
src/
  App.tsx                    # Entry routing, AuthGate, persistent Navbar
  index.css                  # Tailwind v4 @theme, CSS tokens, animasi & aksesibilitas
  main.tsx                   # Bootstrap React root
  components/
    common/                  # ApiStateFeedback, LazyRevealSection, VisualAssets
    layout/                  # Navbar, SubpageLayout
    nerwilis/                # HarianEkonomiNeracaSection
    overlays/                # MoreMenuOverlay, SearchModalOverlay, MobileMenuPopover
    distribusi/ & pti/       # Komponen khusus subhalaman distribusi & PTI
    ui/                      # Primitif shadcn/ui untuk panel admin
  context/                   # AuthContext, PortalContext
  data/                      # Data statis portal, kartu tim, produksi/distribusi/pti/inovasi
  hooks/                     # useAnimatedOverlay, useApiQuery, useAutoSlide, usePortalNavigation
  lib/                       # api.ts, routes.ts, utils.ts
  pages/
    admin/                   # Dashboard admin & CRUD panel
    auth/                    # LoginPage, ChangePasswordPage
    home/                    # BerandaPage + 7 section Beranda
    legal/                   # Privacy, Terms, Data Deletion
    preview/                 # Peta situs & mobile preview shell
    subpages/                # 13 halaman unit kerja
  types/                     # Definisi tipe TypeScript (api.ts, smofbar.ts)
```

## 5. Perintah Pengembangan

```bash
npm install        # Instal dependensi
npm run dev        # Jalankan server pengembangan Vite
npm run build      # Cek TypeScript (tsc -b) dan build produksi (vite build)
npm run preview    # Pratinjau hasil build produksi
npm run lint       # Jalankan ESLint
npm run sync:news  # Sinkronisasi data berita Nerwilis
```
