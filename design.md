# Design System SMOFBAR: Editorial Ink & Lime

Panduan sistem desain untuk portal **SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)**. Mengusung pendekatan editorial minimalis **Ink & Lime**: kanvas hangat, tipografi besar dan rapat, kartu membulat tegas, tombol pil Ink dengan lingkaran panah, serta aksen lime tunggal yang terkendali.

## 1. Palet Warna

| Peran | Token `@theme` | CSS Variable (`:root`) | Hex | Penggunaan Utama |
| --- | --- | --- | --- | --- |
| Ink | `--color-ink` | `--text-primary`, `--surface-dark`, `--action-primary` | `#141414` | Teks utama, tombol CTA primer, banner gelap, footer |
| Ink Soft | `--color-ink-soft` | `--surface-dark-inset` | `#232323` | Kartu inset di dalam permukaan gelap |
| Graphite | `--color-graphite` | `--text-secondary`, `--text-muted` | `#6A6A64` | Teks sekunder, metadata, label, subjudul hero |
| Canvas | `--color-canvas` | `--surface-page` | `#F6F3EE` | Kanvas latar belakang seluruh halaman |
| Paper | `--color-paper` | `--surface-card` | `#FFFFFF` | Kartu utama, input, modal, chip |
| Stone | `--color-stone` | `--border-subtle`, `--surface-sunken` | `#E4E1DA` | Border kartu halus, permukaan netral |
| Stone Deep | `--color-stone-deep` | `--border-strong` | `#CFCBC2` | Border kuat, divider, outline tombol |
| Lime | `--color-lime` | `--accent-lime` | `#D4F53C` | Aksen tunggal: lingkaran hero, blok fitur, kata kunci di latar gelap |
| Lime Soft | `--color-lime-soft` | `--accent-lime-soft` | `#EBFA9C` | Latar badge aktif, hover lembut, kutipan budaya kerja |

### Aturan Penggunaan Lime
1. Lime sebagai teks hanya di atas Ink (`#141414`), tidak pernah di atas kanvas terang atau putih.
2. Teks di atas blok lime selalu Ink (`#141414`).
3. Maksimal satu fokus blok lime per layar agar tetap tenang dan kredibel.

### Verifikasi Kontras (WCAG AA)

| Teks | Latar | Rasio Kontras | Status |
| --- | --- | --- | --- |
| `#141414` | `#FFFFFF` | 18.42:1 | PASS (AAA) |
| `#141414` | `#F6F3EE` | 16.64:1 | PASS (AAA) |
| `#141414` | `#EBFA9C` | 16.39:1 | PASS (AAA) |
| `#141414` | `#D4F53C` | 14.85:1 | PASS (AAA) |
| `#D4F53C` | `#141414` | 14.85:1 | PASS (AAA) |
| `#FFFFFF` | `#141414` | 18.42:1 | PASS (AAA) |
| `#FFFFFF` | `#232323` | 15.72:1 | PASS (AAA) |
| `#B9B7B0` | `#141414` | 9.18:1 | PASS (AAA) |
| `#B9B7B0` | `#232323` | 7.83:1 | PASS (AAA) |
| `#6A6A64` | `#FFFFFF` | 5.44:1 | PASS (AA) |
| `#6A6A64` | `#F6F3EE` | 4.92:1 | PASS (AA) |

## 2. Tipografi

- **Sans-serif**: `Geist` (`--font-sans`, `.font-jakarta`, `.font-display`).
- **Monospace**: `Geist Mono` (`--font-mono`, `.font-fira` untuk kode unit `02`-`14`, angka metrik, dan metadata).

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.8rem, 5vw + 1rem, 5rem)` | Judul Hero Beranda |
| `--fs-subpage-hero` | `clamp(2rem, 2.8vw + 0.9rem, 3rem)` | Judul header subhalaman |
| `--fs-section` | `clamp(1.8rem, 2.4vw + 0.9rem, 2.6rem)` | Judul section |
| `--fs-lead` | `clamp(1rem, 0.4vw + 0.9rem, 1.2rem)` | Subjudul / deskripsi utama |
| `--fs-eyebrow` | `0.6875rem` (11px) | Label uppercase `.eyebrow` (`letter-spacing: 0.14em`) |

## 3. Bentuk, Radius & Spasi

- `--radius-sm`: `12px`
- `--radius-md`: `20px`
- `--radius-lg`: `28px` (kartu utama)
- `--radius-xl`: `36px` (blok fitur lime, banner gelap, kartu login)
- `--radius-pill`: `999px` (tombol, chip, baris daftar `ListRowPill`)
- Container utama: `max-w-7xl`, padding `px-4 sm:px-6 lg:px-8`, spasi vertikal seksi `py-16 md:py-24`.

## 4. Komponen Primitif (`src/components/ui/`)

- `ArrowButton`: CTA pil 48px dengan lingkaran panah 36px (`solid`, `light`, `outline`, `ghost-link`).
- `CircleArrow`: Lingkaran panah 36px/40px untuk kartu dan baris daftar.
- `ListRowPill`: Baris daftar pil 60px dengan ikon bulat kiri, judul, metadata, dan `CircleArrow`.
- `StatChip`: Chip statistik melayang di hero dengan tumpukan badge bulat dan angka `Geist Mono`.
- `Eyebrow` & `SectionHeading`: Pasangan label kecil uppercase dan tajuk section rata kiri.
- `OrbitOrnament`: Garis orbit elips SVG tipis dengan bintang 4 titik (`aria-hidden="true"`).

## 5. Ikon, Animasi & Aksesibilitas

- **Ikon**: `@heroicons/react/24/outline` di seluruh antarmuka milik sendiri, SVG monokrom untuk ikon media sosial, dan logo resmi `public/images/logo-bps.png`.
- **Animasi**: `.page-enter` pure-opacity `0.18s ease-out`, `.animate-orbit-slow` 60s, seluruhnya dinonaktifkan pada `@media (prefers-reduced-motion: reduce)`.
- **Aksesibilitas**: `:focus-visible` outline 2px Ink di latar terang dan Lime di `.surface-dark`, seleksi teks `selection:bg-[#D4F53C] selection:text-[#141414]`, target sentuh minimum 44px.
