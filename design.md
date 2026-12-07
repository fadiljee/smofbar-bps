# Design System SMOFBAR

Panduan sistem desain untuk portal **SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)**. Mengusung pendekatan editorial minimalis bernuansa **Nordic Slate-Teal**: tenang, kredibel untuk instansi statistik, dengan kontras tinggi dan hierarki tipografi yang tegas.

## 1. Palet Warna

Seluruh antarmuka portal dibangun di atas 6 warna inti Nordic Slate-Teal ditambah 2 langkah gelap turunan untuk permukaan inset di dalam banner/footer gelap.

| Peran | Token `@theme` | CSS Variable (`:root`) | Hex | Penggunaan Utama |
| --- | --- | --- | --- | --- |
| Deep Slate Charcoal | `--color-pine` | `--surface-brand-deep`, `--text-primary`, `--surface-footer` | `#2F4550` | Teks utama, tombol CTA primer, permukaan banner gelap, footer |
| Muted Petrol Slate | `--color-moss` | `--action-primary`, `--text-secondary`, `--text-muted` | `#4B6B75` | Teks sekunder, label, hover CTA primer, aksen slate tegas |
| Soft Seafoam Slate | `--color-sage` | `--action-primary-hover`, `--border-strong` | `#7BA3A8` | Border kuat, ikon aksen, highlight grafis |
| Pale Glacier Mist | `--color-mist` | `--surface-sage`, `--border-subtle`, `--accent-lime` | `#AECDCB` | Border kartu halus, latar pill/badge pada permukaan gelap, aksen kartu |
| Frost Mint Tint | `--color-cream` | `--surface-sunken`, `--accent-gold-hover` | `#DCEAE2` | Permukaan sunken lembut, teks terang di atas `#2F4550`, latar hover lembut |
| Warm Alabaster Canvas | `--color-canvas` | `--surface-page` | `#F5F6EF` | Kanvas latar belakang seluruh halaman |
| Pure White | - | `--surface-card` | `#FFFFFF` | Permukaan kartu utama, modal, dan input form |
| Deeper Slate Inset | - | `--surface-brand-deeper` | `#23353E` | Kartu inset di dalam section/footer `#2F4550` |
| Mid-Dark Slate Surface | - | - | `#39535E` | Border/hover permukaan gelap di dalam `#2F4550` |

### Verifikasi Kontras (WCAG AA)

Seluruh pasangan teks dan latar utama telah terverifikasi lulus WCAG AA (rasio minimum 4.5:1 untuk teks normal):

| Teks | Latar | Rasio Kontras | Status |
| --- | --- | --- | --- |
| `#2F4550` | `#FFFFFF` | 10.06:1 | PASS (AAA) |
| `#2F4550` | `#F5F6EF` | 9.25:1 | PASS (AAA) |
| `#2F4550` | `#DCEAE2` | 8.10:1 | PASS (AAA) |
| `#2F4550` | `#AECDCB` | 5.94:1 | PASS (AA) |
| `#4B6B75` | `#FFFFFF` | 5.74:1 | PASS (AA) |
| `#4B6B75` | `#F5F6EF` | 5.28:1 | PASS (AA) |
| `#4B6B75` | `#DCEAE2` | 4.62:1 | PASS (AA) |
| `#FFFFFF` | `#2F4550` | 10.06:1 | PASS (AAA) |
| `#F5F6EF` | `#2F4550` | 9.25:1 | PASS (AAA) |
| `#DCEAE2` | `#2F4550` | 8.10:1 | PASS (AAA) |
| `#AECDCB` | `#2F4550` | 5.94:1 | PASS (AA) |
| `#FFFFFF` | `#4B6B75` | 5.74:1 | PASS (AA) |

## 2. Tipografi

- **Sans-serif utama**: `Geist`, fallback `system-ui, -apple-system, sans-serif` (`--font-sans`, kelas `.font-jakarta` & `.font-display`).
- **Monospace**: `Geist Mono`, fallback `ui-monospace, monospace` (`--font-mono`, kelas `.font-fira` untuk kode unit, badge angka, dan metadata teknis).

### Skala Fluida (`src/index.css`)

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.35rem, 3.6vw + 1rem, 3.75rem)` | Judul utama Hero Beranda |
| `--fs-subpage-hero` | `clamp(1.85rem, 2.4vw + 0.9rem, 2.65rem)` | Judul header setiap subhalaman unit kerja |
| `--fs-section` | `clamp(1.7rem, 2.1vw + 0.85rem, 2.35rem)` | Judul section Beranda |
| `--fs-lead` | `clamp(0.95rem, 0.35vw + 0.85rem, 1.075rem)` | Paragraf pembuka / deskripsi utama |

- `.font-display` menerapkan `letter-spacing: -0.035em` agar tajuk besar terasa rapat dan modern.
- Seleksi teks menggunakan `selection:bg-[#aecdcb] selection:text-[#2f4550]`.

## 3. Tata Letak & Pola Halaman

- **Container Utama**: Lebar maksimum `max-w-7xl` terpusat dengan padding horizontal responsif (`px-4 sm:px-6 lg:px-8`).
- **Persistent Topbar (`Navbar.tsx`)**:
  - Dipasang di level `AuthenticatedPortal` (`src/App.tsx`) agar tidak ikut berkedip atau ter-remount saat perpindahan halaman.
  - Menampilkan logo resmi BPS transparan (`public/images/logo-bps.png`), navigasi utama tanpa indikator titik hover, tombol menu "Lainnya", tombol pencarian cepat (`SearchModalOverlay`), serta aksi akun/admin.
- **Beranda (`BerandaPage.tsx`)**:
  - Ritme bergantian antara kanvas terang `#F5F6EF`, kartu putih `#FFFFFF` ber-border `#AECDCB`, highlight `#DCEAE2`, dan penutup gelap `#2F4550` (`EvaluasiPengembanganSection` & `HomeFooterSection`).
  - **Direktori Unit Inti (`BentoDirectorySection.tsx`)**: Seluruh kartu unit kerja menggunakan skema warna seragam agar tidak ada bias hierarki visual antar unit.
- **Subhalaman Unit Kerja (`SubpageLayout.tsx`)**:
  - Struktur konsisten: Breadcrumb & header unit -> konten utama / daftar tautan layanan -> navigasi cepat antar unit.
- **Halaman Masuk (`LoginPage.tsx`)**:
  - Kartu terpusat (`max-w-md`) dengan latar gradien halus bernuansa `#DCEAE2` -> `#F5F6EF`, ikon pintu masuk terpusat, input ber-ikon, toggle visibilitas sandi, dan tombol CTA `#2F4550`.

## 4. Sistem Ikon & Aset Visual

- **Ikon UI Portal**: Menggunakan `@heroicons/react/24/outline` secara konsisten di seluruh komponen milik sendiri (`Navbar`, `SubpageLayout`, `Beranda`, `Overlays`, `Auth`, dan 7 subhalaman job-desk).
- **Ikon Media Sosial**: SVG monokrom bergaya Tailwind UI di `SocialIconBadge` (`src/components/common/VisualAssets.tsx`).
- **Ilustrasi Editorial**: Komponen SVG tematik (`HeroVisualArtwork`, `MatrixCardArtwork`, `PotretSlideVisual`) yang terikat langsung dengan palet Nordic Slate-Teal.
- **Logo Instansi**: Menggunakan file PNG transparan resmi `public/images/logo-bps.png`.

## 5. Animasi & Aksesibilitas

### Gerakan (`src/index.css`)
- **Transisi Halaman (`.page-enter`)**: Pure opacity fade-in `0.18s ease-out` tanpa pergeseran `translateY` sehingga perpindahan halaman bersih dan tidak terasa kaku.
- **Scroll Reveal & Stagger**: `.animate-scroll-reveal` (`0.5s cubic-bezier(0.22, 1, 0.36, 1)`) dan `.stagger-card` (`0.44s`).
- **Overlay Menu**: `.mega-item-animate` (`0.36s`) dan `.mega-header-animate` (`0.3s`).
- **Reduced Motion**: Blok `@media (prefers-reduced-motion: reduce)` menonaktifkan seluruh animasi dan smooth-scroll secara otomatis.

### Interaksi & Aksesibilitas
- **Focus Ring**: Semua elemen interaktif memakai `:focus-visible` dengan `outline: 2px solid var(--action-primary)` dan `outline-offset: 2px`.
- **Cursor Semantik**: Elemen aktif (`a[href]`, `button:not(:disabled)`, `[role="button"]`, `[role="tab"]`) memakai `cursor: pointer`; elemen nonaktif (`:disabled`, `[aria-disabled="true"]`) memakai `cursor: not-allowed`.
- **Screen Reader**: Utility `.visually-hidden` tersedia untuk label bantu aksesibilitas; ikon dekoratif diberi `aria-hidden="true"`.
