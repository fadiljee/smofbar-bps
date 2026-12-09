# Redesign SMOFBAR: Gaya "Editorial Ink & Lime"

Dokumen ini menggantikan arah visual **Nordic Slate-Teal** pada `DESIGN.md` lama. Referensi: tampilan landing "Artify" (kanvas hangat, tipografi besar dan rapat, kartu sangat membulat, tombol pil hitam dengan lingkaran panah, aksen hijau lime tunggal, dan foto grayscale dengan highlight lime).

Tujuan: portal tetap **kredibel dan fungsional untuk instansi statistik**, tetapi tampil modern, lapang, dan berkarakter. Struktur halaman, rute, dan logika aplikasi (lihat `README.md`) **tidak berubah**. Yang berubah hanya lapisan visual.

---

## 1. Analisis Referensi

| Ciri visual | Wujud pada referensi | Adaptasi untuk SMOFBAR |
| --- | --- | --- |
| Kanvas hangat | Off-white krem, bukan putih murni | Pakai `canvas` krem sebagai latar semua halaman |
| Kontras ink | Hitam pekat untuk tombol, banner, footer | Menggantikan `#2F4550` sebagai warna primer |
| Satu aksen lime | Lime neon pada lingkaran, strip mata, kata kunci | Aksen tunggal, hanya untuk highlight, tidak untuk teks di latar terang |
| Radius besar | Kartu 24 sampai 32px, tombol pil | Token radius baru, dipakai konsisten |
| Foto grayscale | Patung monokrom dengan strip lime | Foto kegiatan BPS dibuat grayscale dengan strip/bentuk lime |
| Eyebrow kecil | Label uppercase bertracking lebar di atas judul | Label seksi, mis. `DIREKTORI UNIT` |
| Judul besar rapat | Display tebal, tracking negatif | Pertahankan Geist, perketat tracking |
| Tombol panah | Pil dengan lingkaran putih berisi panah | Komponen `ArrowButton` untuk semua CTA utama |
| Ornamen orbit | Garis elips tipis dengan titik/bintang | Garis orbit SVG tipis sebagai dekorasi hero dan banner |
| Chip statistik melayang | Pil putih berisi avatar + "250K+" | Chip metrik, mis. "13 unit kerja aktif" |
| Daftar thumbnail + panah | Baris pil: ikon bulat, judul, jumlah, tombol panah | Daftar tautan layanan per unit |

---

## 2. Palet Warna

Palet lama berisi 6 warna slate-teal. Palet baru hanya **3 peran**: ink, canvas, lime, ditambah netral pendukung.

| Peran | Token `@theme` | Hex | Penggunaan |
| --- | --- | --- | --- |
| Ink | `--color-ink` | `#141414` | Teks utama, tombol primer, banner gelap, footer |
| Ink Soft | `--color-ink-soft` | `#232323` | Kartu inset di dalam permukaan gelap |
| Graphite | `--color-graphite` | `#6A6A64` | Teks sekunder, metadata, label |
| Canvas | `--color-canvas` | `#F6F3EE` | Latar halaman |
| Paper | `--color-paper` | `#FFFFFF` | Kartu, input, modal, chip |
| Stone | `--color-stone` | `#E4E1DA` | Border halus, permukaan kartu foto netral |
| Stone Deep | `--color-stone-deep` | `#CFCBC2` | Border kuat, divider |
| Lime | `--color-lime` | `#D4F53C` | Aksen: lingkaran, strip foto, kata kunci di latar gelap, status aktif |
| Lime Soft | `--color-lime-soft` | `#EBFA9C` | Latar badge, hover lembut |

### Aturan penggunaan lime

1. Lime sebagai **teks** hanya di atas Ink (`#141414`). Di atas canvas atau putih, kontrasnya gagal.
2. Teks di atas blok lime selalu Ink.
3. Maksimal **satu fokus lime per layar** (satu blok besar atau beberapa elemen kecil), agar tetap premium dan tidak ramai.
4. Jangan gunakan lime untuk border tipis atau teks kecil.

### Target kontras (verifikasi ulang dengan alat sebelum rilis)

| Teks | Latar | Perkiraan | Target |
| --- | --- | --- | --- |
| Ink `#141414` | Canvas `#F6F3EE` | di atas 15:1 | AAA |
| Ink `#141414` | Lime `#D4F53C` | di atas 13:1 | AAA |
| Lime `#D4F53C` | Ink `#141414` | di atas 13:1 | AAA |
| Graphite `#6A6A64` | Canvas `#F6F3EE` | sekitar 4.9:1 | AA |
| Graphite `#6A6A64` | Paper `#FFFFFF` | sekitar 5.4:1 | AA |
| Paper `#FFFFFF` | Ink `#141414` | di atas 17:1 | AAA |

### CSS Variable (`:root`)

```css
:root {
  --surface-page: #F6F3EE;
  --surface-card: #FFFFFF;
  --surface-sunken: #E4E1DA;
  --surface-dark: #141414;
  --surface-dark-inset: #232323;

  --text-primary: #141414;
  --text-secondary: #6A6A64;
  --text-on-dark: #FFFFFF;
  --text-on-dark-muted: #B9B7B0;

  --border-subtle: #E4E1DA;
  --border-strong: #CFCBC2;

  --action-primary: #141414;
  --action-primary-hover: #2B2B2B;
  --accent-lime: #D4F53C;
  --accent-lime-soft: #EBFA9C;

  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 36px;
  --radius-pill: 999px;
}
```

### Token Tailwind v4 (`src/index.css`)

```css
@theme {
  --color-ink: #141414;
  --color-ink-soft: #232323;
  --color-graphite: #6A6A64;
  --color-canvas: #F6F3EE;
  --color-paper: #FFFFFF;
  --color-stone: #E4E1DA;
  --color-stone-deep: #CFCBC2;
  --color-lime: #D4F53C;
  --color-lime-soft: #EBFA9C;
}
```

> **Migrasi nama lama.** Token `--color-pine`, `--color-moss`, `--color-sage`, `--color-mist`, `--color-cream` sebaiknya dihapus bertahap. Selama transisi, buat alias agar komponen lama tidak rusak:
> `--color-pine → ink`, `--color-moss → graphite`, `--color-sage → stone-deep`, `--color-mist → stone`, `--color-cream → lime-soft`.

---

## 3. Tipografi

Tetap memakai **Geist** dan **Geist Mono** (tidak perlu ganti font). Karakter referensi dicapai lewat ukuran, bobot, dan tracking.

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.8rem, 5vw + 1rem, 5rem)` | Judul Hero Beranda (lebih besar dari sebelumnya) |
| `--fs-subpage-hero` | `clamp(2rem, 2.8vw + 0.9rem, 3rem)` | Judul header subhalaman |
| `--fs-section` | `clamp(1.8rem, 2.4vw + 0.9rem, 2.6rem)` | Judul seksi |
| `--fs-lead` | `clamp(1rem, 0.4vw + 0.9rem, 1.2rem)` | Subjudul / deskripsi |
| `--fs-eyebrow` | `0.6875rem` (11px) | Label seksi |

Aturan:

- **Display**: bobot 500 sampai 600, `letter-spacing: -0.04em`, `line-height: 0.98` sampai `1.05`.
- **Subjudul Hero**: warna Graphite, bobot 400 (contoh: "Collect. Support. Be inspired." berwarna abu di bawah judul hitam).
- **Eyebrow**: uppercase, `letter-spacing: 0.14em`, Graphite, bobot 500.
- **Kata kunci beraksen** pada judul di latar gelap diberi warna Lime (contoh: "Be part of the *art community*").
- **Geist Mono** untuk kode unit (`02` sampai `14`), angka metrik, dan metadata.

```css
.eyebrow {
  font-size: var(--fs-eyebrow);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-secondary);
  font-weight: 500;
}
```

---

## 4. Bentuk, Elevasi, dan Spasi

- **Radius**: kartu besar `--radius-lg` (28px), kartu kecil `--radius-md` (20px), tombol dan chip `--radius-pill`, gambar di dalam kartu mengikuti radius kartu (`overflow: hidden`).
- **Border**: 1px `--border-subtle`. Hindari bayangan tebal. Jika perlu, hanya `0 1px 2px rgb(0 0 0 / 0.04)`.
- **Spasi vertikal antar seksi**: `py-16 md:py-24`. Kartu dalam grid memakai `gap-4 md:gap-5`.
- **Container**: tetap `max-w-7xl`, `px-4 sm:px-6 lg:px-8`.
- **Frame halaman**: konten utama berada pada "lembar" canvas dengan margin tipis di sekitar (nuansa kartu besar seperti referensi). Opsional pada desktop: `rounded-t-[var(--radius-xl)]` pada pembungkus halaman.

---

## 5. Komponen Inti

### 5.1 `ArrowButton` (CTA primer)

Tombol pil Ink dengan lingkaran putih berisi panah di kanan.

```tsx
// Spesifikasi
// - tinggi 48px, padding kiri 24px, kanan 6px
// - latar var(--action-primary), teks putih, font 500, 14px
// - lingkaran 36px putih, ikon ArrowRightIcon (heroicons outline, 16px, ink)
// - hover: latar --action-primary-hover, lingkaran bergeser 2px ke kanan
// - varian "light": latar putih, teks ink, lingkaran ink dengan panah putih
```

Varian:

| Varian | Latar | Teks | Dipakai untuk |
| --- | --- | --- | --- |
| `solid` | Ink | Putih | CTA utama di latar terang ("Jelajahi unit") |
| `light` | Putih | Ink | CTA di banner gelap ("Mulai") |
| `outline` | Transparan, border Stone Deep | Ink | CTA sekunder ("Lihat semua") |
| `ghost-link` | Tanpa latar | Ink + ikon panah | Tautan "Lihat semua unit →" |

### 5.2 `CircleArrow`

Lingkaran 36 sampai 40px, border Stone Deep atau latar putih, berisi panah. Dipakai di kartu foto, baris daftar, dan chip.

### 5.3 `ImageCard` (kartu foto dengan metadata)

Seperti kartu "Aris Nova / Luna Ray / Pixel Dream".

- Rasio 3:4, radius 28px, foto mengisi penuh.
- Overlay bawah berupa **pil putih translusen** (`backdrop-blur`) berisi avatar/ikon 28px, nama unit, jumlah layanan, dan `CircleArrow`.
- Foto dikonversi grayscale (`filter: grayscale(1) contrast(1.05)`), lalu diberi **strip lime** (`mix-blend-mode: multiply`) sebagai tanda tangan visual.

### 5.4 `ListRowPill` (baris daftar)

Seperti daftar "Abstract / 3D Art / Minimalism / Fantasy".

- Tinggi 56 sampai 64px, `rounded-pill`, border Stone, latar putih.
- Kiri: thumbnail bulat 40px. Tengah: judul (14px, 500) dan metadata (12px, Graphite). Kanan: `CircleArrow`.
- Hover: border Ink, panah bergeser.

### 5.5 `StatChip`

Pil putih melayang di pojok hero. Isi: tumpukan 3 avatar/ikon bulat, angka besar (Geist Mono 18px), dan keterangan kecil.
Contoh: `13` / `unit kerja aktif`.

### 5.6 `LimeFeatureCard`

Blok lime radius 36px dengan ilustrasi grayscale besar dan garis orbit elips tipis dengan titik bintang (SVG). Satu per halaman.

### 5.7 `DarkBanner`

Banner Ink radius 36px. Kiri: judul besar putih dengan satu frasa Lime, teks pendukung `--text-on-dark-muted`, tombol `light`. Kanan: ilustrasi kaca/3D atau SVG dengan garis orbit.

### 5.8 `Eyebrow` + `SectionHeading`

Pasangan label kecil di atas dan judul besar di bawahnya. Selalu rata kiri.

---

## 6. Navbar

- Tinggi 64 sampai 72px, latar canvas transparan, tanpa border bawah (border muncul setelah scroll).
- Kiri: logo BPS (`public/images/logo-bps.png`) + wordmark "SMOFBAR" (ikon bintang kecil opsional).
- Tengah: tautan teks 13px, bobot 500, tanpa indikator titik. Item aktif Ink penuh, lainnya Graphite.
- Kanan: ikon pencarian dalam lingkaran 36px (border Stone), tombol "Lainnya", dan tombol pil Ink kecil untuk akun/admin (menggantikan posisi "Connect wallet" pada referensi).
- Tetap dipasang persisten di `AuthenticatedPortal` seperti sekarang.

---

## 7. Redesain Beranda (`BerandaPage`)

Urutan 7 seksi **tidak berubah**. Hanya tampilannya.

| # | Komponen | Padanan referensi | Perubahan |
| --- | --- | --- | --- |
| 1 | `HeroSection` | "Discover Digital Art" | Judul besar 2 baris, subjudul Graphite, `ArrowButton`. Foto/ilustrasi hero di kanan, lingkaran lime di belakang subjek, garis orbit tipis, `StatChip` melayang |
| 2 | `BentoDirectorySection` | "Featured Artists" | Kolom kiri: eyebrow `DIREKTORI UNIT`, judul, tautan "Lihat semua unit". Kolom kanan: 3 `ImageCard` unit unggulan. Seluruh 13 unit tampil sebagai grid kartu seragam di bawahnya |
| 3 | `MatrixEvaluasiSection` | "Explore popular styles" | Kiri: `LimeFeatureCard` dengan `MatrixCardArtwork` grayscale. Tengah: eyebrow, judul, deskripsi, tombol outline. Kanan: 4 `ListRowPill` (indikator evaluasi) |
| 4 | `StrukturTimSection` | (bagian baru, gaya sama) | Grid kartu putih radius 28px, kode unit Geist Mono, garis penghubung tipis antar tim |
| 5 | `PotretStatistikSection` | "Hot right now" | Judul + "Lihat semua" di kanan, 4 kartu foto 1:1 radius 28px dengan tombol hati diganti ikon sorot, caption nama kegiatan + tanggal di bawah kartu |
| 6 | `EvaluasiPengembanganSection` | "Be part of the art community" | `DarkBanner`: judul putih dengan frasa Lime, tombol `light`, ilustrasi kanan |
| 7 | `HomeFooterSection` | Footer gelap | Ink penuh: logo, tautan "Ikuti" + ikon sosial monokrom, kolom kontak resmi BPS Kabupaten Bangka Barat, input email "Tetap terhubung" dengan tombol panah bulat |

### Copywriting Hero (usulan)

- Judul: **Satu Portal.** / **Seluruh Kerja Statistik.**
- Subjudul (Graphite): *Pantau. Kolaborasi. Selesaikan.*
- CTA: `Jelajahi unit kerja →`
- Chip: `13` unit kerja aktif

---

## 8. Subhalaman Unit Kerja (`SubpageLayout`)

- Breadcrumb kecil (Graphite) di atas, lalu **eyebrow kode unit** (mis. `UNIT 07`, Geist Mono).
- Judul `--fs-subpage-hero`, deskripsi `--fs-lead` Graphite.
- Daftar tautan layanan memakai `ListRowPill` (bukan kartu persegi), dua kolom di desktop.
- Navigasi cepat antar unit di bagian bawah: baris `ImageCard` kecil atau chip pil dengan kode unit.
- Satu `LimeFeatureCard` opsional sebagai sorotan modul utama unit (mis. Nerwilis: ringkasan berita harian).

## 9. Login (`LoginPage`)

- Latar canvas dengan satu lingkaran lime besar blur-rendah di belakang kartu.
- Kartu putih `max-w-md`, radius 36px, border Stone.
- Input pil (tinggi 48px, border Stone Deep, fokus ring Ink), toggle sandi, `ArrowButton` lebar penuh.

## 10. Panel Admin (`/dashboard`)

- Sidebar putih radius 28px, item aktif latar `--accent-lime-soft` + teks Ink.
- Kartu metrik putih, angka Geist Mono, indikator tren memakai titik Lime atau Ink (jangan merah/hijau saja, tambahkan ikon/teks).
- Tabel: header Graphite uppercase kecil, baris dengan divider Stone, aksi memakai `CircleArrow` atau ikon kecil.
- Komponen shadcn/ui: ubah variabel tema (`--primary`, `--ring`, `--radius`) ke token baru, tidak perlu menulis ulang komponen.

---

## 11. Aset Visual dan Ilustrasi

Referensi memakai foto patung dan bunga. Untuk instansi, ganti dengan:

| Aset | Sumber yang disarankan |
| --- | --- |
| Hero | Foto kegiatan lapangan BPS atau pegawai (potret orang), dipotong rapi, subjek di depan lingkaran lime |
| Kartu unit | Foto aktivitas tiap unit (SE, Susenas, PTI) dalam grayscale |
| Kartu matriks | Ilustrasi 3D/vektor grafik batang, peta Bangka Barat, atau bentuk abstrak |
| Banner gelap | Bentuk kaca/gradasi abstrak atau grafik garis bercahaya dengan orbit |
| Potret statistik | Dokumentasi kegiatan resmi |

Aturan foto:

1. Hanya foto dengan izin dan resolusi cukup (minimal 1200px sisi panjang).
2. Perlakuan seragam: grayscale + satu elemen lime. Tidak boleh dicampur dengan foto berwarna penuh pada satu seksi.
3. Selalu beri `alt` bermakna. Ilustrasi dekoratif memakai `aria-hidden="true"`.
4. Format `webp`/`avif`, `loading="lazy"` kecuali hero.

Ornamen orbit (SVG):

```tsx
<svg viewBox="0 0 400 400" aria-hidden="true" className="pointer-events-none absolute">
  <ellipse cx="200" cy="200" rx="190" ry="110" fill="none"
           stroke="currentColor" strokeWidth="1" transform="rotate(-18 200 200)" />
  <path d="M330 120 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="currentColor" />
</svg>
```

---

## 12. Ikon

- Tetap `@heroicons/react/24/outline` (konsisten dengan README). Stroke 1.5.
- Ikon di dalam lingkaran: 16 sampai 20px.
- Ikon sosial: SVG monokrom putih di footer gelap, Ink di latar terang.
- Logo BPS tetap file resmi, jangan diberi filter warna.

---

## 13. Animasi dan Aksesibilitas

Gerakan (pertahankan sistem lama di `src/index.css`):

- `.page-enter`: fade 0.18s tanpa translate.
- Hover `ArrowButton`: lingkaran bergeser `translateX(2px)`, 160ms.
- Hover `ImageCard`: foto `scale(1.03)`, 400ms `cubic-bezier(0.22, 1, 0.36, 1)`.
- Orbit hero: rotasi sangat lambat (60s) opsional.
- `prefers-reduced-motion: reduce` menonaktifkan semuanya (blok yang ada tetap dipakai).

Aksesibilitas:

- Fokus: `outline: 2px solid var(--text-primary); outline-offset: 3px`. Di latar gelap: `outline-color: var(--accent-lime)`.
- Target sentuh minimum 44x44px (lingkaran panah 36px harus berada dalam area klik 44px).
- Jangan menyampaikan status hanya dengan warna lime. Sertakan teks atau ikon.
- Overlay translusen pada foto harus tetap menjaga kontras teks 4.5:1 (gunakan latar putih 85% ke atas).
- Seleksi teks: `selection:bg-[#D4F53C] selection:text-[#141414]`.
- Pertahankan `.visually-hidden`, `cursor` semantik, dan `aria-hidden` pada dekorasi.

---

## 14. Responsif

| Breakpoint | Perilaku |
| --- | --- |
| `< 640px` | Hero satu kolom, ilustrasi di bawah judul, `StatChip` di bawah CTA. `ImageCard` jadi carousel horizontal (scroll-snap). `ListRowPill` penuh lebar. Menu lewat `MobileMenuPopover` |
| `640 - 1024px` | Grid 2 kolom untuk kartu, `LimeFeatureCard` di atas daftar |
| `>= 1024px` | Layout seperti referensi: hero dua kolom, 3 `ImageCard` sejajar, grid 4 kolom untuk "potret" |

---

## 15. Rencana Implementasi

| Tahap | File utama | Pekerjaan |
| --- | --- | --- |
| 1. Token | `src/index.css` | Tambah token baru, alias token lama, ubah `--fs-*`, radius |
| 2. Primitif | `src/components/ui/` (baru: `ArrowButton`, `CircleArrow`, `ListRowPill`, `StatChip`, `Eyebrow`) | Buat komponen reusable |
| 3. Layout | `Navbar.tsx`, `SubpageLayout.tsx`, overlay | Terapkan gaya navbar dan header subhalaman |
| 4. Beranda | `pages/home/*` (7 seksi) | Redesain berurutan: Hero → Direktori → Matriks → Struktur → Potret → Banner → Footer |
| 5. Subhalaman | `pages/subpages/*` (13 halaman) | Ganti daftar tautan dengan `ListRowPill` |
| 6. Auth & Admin | `pages/auth/*`, `pages/admin/*` | Update tema shadcn dan login |
| 7. Visual | `components/common/VisualAssets.tsx` | Ilustrasi baru, orbit SVG, perlakuan foto |
| 8. QA | seluruh | Audit kontras, keyboard, mobile, `prefers-reduced-motion`, Lighthouse |
| 9. Dokumentasi | `DESIGN.md`, `README.md` | Ganti isi dengan dokumen ini, hapus nama token lama |

### Checklist definisi selesai

- [ ] Tidak ada lagi hex `#2F4550`, `#4B6B75`, `#7BA3A8`, `#AECDCB`, `#DCEAE2` di kode.
- [ ] Semua CTA utama memakai `ArrowButton`.
- [ ] Semua kartu memakai token radius, tidak ada nilai hard-coded.
- [ ] Lime tidak dipakai sebagai teks di atas latar terang.
- [ ] Seluruh pasangan teks/latar lulus WCAG AA.
- [ ] Seluruh 13 unit tetap dapat diakses dari Beranda dan Navbar.
- [ ] Tampilan 360px, 768px, dan 1440px sudah dicek.

---

## 16. Prompt Singkat untuk Asisten Coding

> Redesain portal SMOFBAR mengikuti `DESIGN-REDESIGN.md`. Ganti palet Nordic Slate-Teal menjadi Ink `#141414`, Canvas `#F6F3EE`, Lime `#D4F53C`. Buat komponen `ArrowButton`, `CircleArrow`, `ListRowPill`, `StatChip`, `ImageCard`. Redesain `BerandaPage` 7 seksi sesuai tabel di bagian 7 tanpa mengubah rute, data, atau logika autentikasi. Pertahankan Geist, heroicons, dan Tailwind v4. Kerjakan per tahap pada bagian 15, dan jalankan `npm run build` serta `npm run lint` setelah setiap tahap.