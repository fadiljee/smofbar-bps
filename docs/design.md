# DESIGN.md — SMOFBAR (Smart Office BPS Kabupaten Bangka Barat)

Panduan desain resmi SMOFBAR. Gaya visual mengikuti referensi **soft-minimal SaaS**: kanvas abu-abu sangat terang, kartu putih bersudut sangat bulat, satu warna aksen **teal/mint**, tipografi tebal dengan *tracking* rapat, bayangan lembut, dan kartu fitur yang sedikit miring.

> Aturan emas: **satu aksen (teal), satu keluarga font (Inter), satu bahasa bentuk (sudut bulat + bayangan lembut).** Jangan menambah warna, font, atau radius baru di luar dokumen ini.

---

## 1. Prinsip Desain

1. **Tenang & lega** — latar abu-abu muda, banyak ruang kosong, konten dipusatkan.
2. **Kartu adalah satuan utama** — setiap blok informasi berada di dalam kartu putih dengan radius besar.
3. **Teal hanya untuk aksi & penekanan** — tombol utama, kursor aktif, grafik terpilih, dan chip sorotan. Selebihnya netral.
4. **Hierarki lewat bobot, bukan warna** — judul hitam pekat (700), keterangan abu-abu (400), kata kunci dalam kartu dipertebal hitam.
5. **Satu momen memorable per halaman** — misalnya trio kartu miring di Beranda. Bagian lain tetap rata dan rapi.
6. **Konsisten di seluruh 13 unit kerja** — semua subhalaman memakai kerangka (`SubpageLayout`) dan komponen kartu yang sama.

---

## 2. Warna

### 2.1 Token Warna

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--color-page` | `#EBEBEB` | Latar luar / di belakang kanvas |
| `--color-canvas` | `#F5F5F5` | Latar utama halaman |
| `--color-surface` | `#FFFFFF` | Kartu, navbar, tombol sekunder, input |
| `--color-surface-soft` | `#F0F0F0` | Isi dalam kartu fitur (ujung gradien bawah), baris tabel selang-seling |
| `--color-line` | `#E6E6E6` | Garis pembagi, border tipis, garis panduan kolom |
| `--color-ink` | `#1C1C1C` | Judul, teks utama, tombol gelap (badge "New") |
| `--color-body` | `#3D3D3D` | Paragraf deskripsi |
| `--color-muted` | `#9B9B9B` | Label kartu, teks pendukung, atribusi |
| `--color-muted-soft` | `#C9C9C9` | Teks nonaktif, batang grafik tidak terpilih, logo mitra |
| `--color-brand` | `#4DB6AC` | Tombol utama ("View Plans", "Get an Invite") |
| `--color-brand-strong` | `#0F9D8A` | Teks sorotan (chip), ikon aktif, tautan |
| `--color-brand-soft` | `#86CDB9` | Tombol dalam kartu ("Create Event"), batang grafik terpilih |
| `--color-brand-tint` | `#DDF1EC` | Latar chip sorotan, hover item menu, badge info |
| `--color-brand-line` | `#7FD1C3` | Garis putus-putus indikator pada grafik |
| `--color-accent-coral` | `#F2826B` | Ikon avatar kategori (hanya sebagai variasi kecil) |
| `--color-success-tint` | `#D6F5DC` | Tag status berhasil / lunas / selesai |
| `--color-success-ink` | `#2E9E4F` | Teks pada tag status berhasil |

### 2.2 Aturan Pemakaian

- Teks di atas `--color-brand` memakai **putih**; ukuran minimal 14px/500 agar kontras terjaga. Untuk teks kecil di atas teal, gunakan `--color-brand-strong` pada latar `--color-brand-tint`.
- Teks tidak boleh lebih terang dari `--color-muted` (#9B9B9B) untuk konten yang harus dibaca; `--color-muted-soft` hanya untuk elemen dekoratif/nonaktif.
- Warna status tambahan (peringatan, galat) dipakai hemat di panel admin: `warning #F5A524` pada latar `#FFF3DC`, `danger #E5484D` pada latar `#FDE8E8`.
- **Dilarang**: gradien warna-warni, hitam murni `#000` untuk latar besar, aksen kedua selain coral kecil.

---

## 3. Tipografi

### 3.1 Font

| Peran | Font | Catatan |
| --- | --- | --- |
| Utama (semua teks) | **Inter** | Tampilan sama dengan referensi: bersih, geometris-netral |
| Display (judul besar) | **Inter Tight** (fallback: Inter) | Tracking lebih rapat untuk judul hero |
| Angka/kode | **Inter** dengan `font-variant-numeric: tabular-nums` | Pengganti Geist Mono; tidak perlu font monospace |

> **Migrasi:** ganti Geist & Geist Mono pada `index.html`/`index.css` dengan Inter & Inter Tight.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700&display=swap" rel="stylesheet" />
```

### 3.2 Skala Tipografi

| Token | Ukuran (desktop / mobile) | Bobot | Line-height | Tracking | Pemakaian |
| --- | --- | --- | --- | --- | --- |
| `display` | 72px / 40px | 700 | 1.02 | -0.04em | Judul hero Beranda |
| `h1` | 48px / 32px | 700 | 1.1 | -0.035em | Judul halaman unit kerja |
| `h2` | 32px / 24px | 700 | 1.15 | -0.03em | Judul bagian (section) |
| `h3` | 20px / 18px | 600 | 1.3 | -0.02em | Judul kartu & testimoni |
| `body-lg` | 18px / 16px | 400 | 1.55 | -0.01em | Deskripsi hero |
| `body` | 15px / 14px | 400 | 1.6 | 0 | Paragraf umum |
| `small` | 13px | 500 | 1.5 | 0 | Navigasi, tombol, atribusi |
| `label` | 12px | 600 | 1.3 | 0.01em, huruf kapital | Label kartu (mis. `WE MAKE IT EASY`), warna `muted` |

### 3.3 Gaya Judul Hero

- Dua baris, **rata tengah**, bobot 700, warna `--color-ink`.
- Baris kedua diberi **gradien teks halus** dari `#1C1C1C` ke `#6B6B6B` (hanya pada judul hero, tidak di tempat lain).
- Satu kata kunci dibungkus **chip sorotan** (lihat §6.4) dengan teks `--color-brand-strong`.

```css
.text-fade {
  background: linear-gradient(180deg, #1c1c1c 35%, #6b6b6b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### 3.4 Aturan Teks

- Panjang baris paragraf maksimal **60–70 karakter** (`max-w-xl`/`max-w-2xl`).
- Penulisan **sentence case** untuk judul dan tombol, kecuali `label` kartu.
- Dalam kalimat kartu, kata kunci diberi `font-weight: 600` dan `color: ink`, sisanya `muted`.

---

## 4. Bentuk, Radius, Bayangan, Jarak

### 4.1 Radius

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--radius-xs` | 8px | Tag status, avatar kotak kecil |
| `--radius-sm` | 12px | Tombol, input, item menu |
| `--radius-md` | 20px | Kartu kecil, popover, tabel |
| `--radius-lg` | 28px | Kartu standar, panel admin |
| `--radius-xl` | 40px | Kartu fitur besar (trio miring), kanvas utama |
| `--radius-pill` | 999px | Navbar, badge pengumuman, chip |

### 4.2 Bayangan

```css
--shadow-xs: 0 1px 2px rgba(20, 20, 20, 0.04);
--shadow-sm: 0 2px 8px rgba(20, 20, 20, 0.06);
--shadow-card: 0 12px 32px -8px rgba(20, 20, 20, 0.10), 0 2px 6px rgba(20, 20, 20, 0.04);
--shadow-float: 0 24px 48px -12px rgba(20, 20, 20, 0.16);
--shadow-brand: 0 6px 16px -4px rgba(77, 182, 172, 0.45), inset 0 -3px 0 rgba(0, 0, 0, 0.08);
--ring-card: 0 0 0 4px #ffffff;           /* cincin putih tebal pada kartu fitur */
```

- Tombol utama memakai `--shadow-brand` (efek "tombol timbul" dengan sisi bawah lebih gelap).
- Kartu fitur besar memakai **cincin putih 4px + `--shadow-card`**.

### 4.3 Jarak (skala 4px)

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

| Konteks | Nilai |
| --- | --- |
| Padding kartu kecil | 16px |
| Padding kartu standar | 24px (mobile 20px) |
| Padding kartu fitur besar | 28–32px |
| Gap antar-kartu | 24px (mobile 16px) |
| Jarak antar-section | 96px (mobile 64px) |
| Jarak navbar dari atas | 24px |

---

## 5. Kerangka Layout (Div & Grid)

### 5.1 Struktur Halaman

```text
┌──────────────────────────── page (#EBEBEB) ────────────────────────────┐
│  ┌────────────────────────── canvas (#F5F5F5, radius 40) ────────────┐  │
│  │ |            |        [ Navbar pill – sticky ]         |          | │  │
│  │ | guide      |                                         | guide    | │  │
│  │ | line       |         [ Badge pengumuman ]            | line     | │  │
│  │ |            |        Judul besar rata tengah          |          | │  │
│  │ |            |        Deskripsi + [CTA][CTA]           |          | │  │
│  │ |            |   [Kartu]   [Kartu]   [Kartu]  (3 kol) |          | │  │
│  │ ─────────────── divider horizontal (#E6E6E6) ─────────────────── │  │
│  │ |            |   Testimoni + baris logo                |          | │  │
│  │ └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Wrapper Standar

```tsx
// Wrapper halaman
<div className="min-h-screen bg-page p-3 sm:p-6">
  <div className="canvas relative mx-auto max-w-[1200px] overflow-hidden rounded-[40px] border-[6px] border-white bg-canvas shadow-card">
    {/* garis panduan kolom */}
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[14%] w-px bg-line hidden lg:block" />
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[14%] w-px bg-line hidden lg:block" />

    <Navbar />
    <main className="relative z-10">{children}</main>
  </div>
</div>
```

### 5.3 Container & Section

```tsx
// Container konten
<div className="mx-auto w-full max-w-[1040px] px-5 sm:px-8">…</div>

// Section dasar
<section className="py-16 sm:py-24 border-b border-line last:border-b-0">
  <div className="container-smofbar">…</div>
</section>
```

### 5.4 Grid

| Pola | Kelas | Dipakai pada |
| --- | --- | --- |
| Trio kartu | `grid grid-cols-1 md:grid-cols-3 gap-6` | Fitur Beranda, ringkasan unit |
| Direktori unit | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6` | `BentoDirectorySection` |
| Metrik admin | `grid grid-cols-2 lg:grid-cols-4 gap-4` | `DashboardOverviewPanel` |
| Dua kolom konten | `grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8` | Subhalaman unit kerja |
| Baris logo | `grid grid-cols-2 sm:grid-cols-5 items-center gap-6` | Mitra / tautan instansi |

**Aturan anti-berantakan**

1. Semua kartu dalam satu baris **sama tinggi**: gunakan `grid` + `h-full` pada kartu, bukan `flex` dengan tinggi acak.
2. Kartu memakai `min-w-0` agar teks panjang tidak melebarkan grid; teks panjang gunakan `break-words`.
3. Isi kartu disusun `flex flex-col` dengan `mt-auto` untuk meletakkan label/aksi di dasar kartu.
4. Jangan menumpuk lebih dari **dua tingkat** kartu di dalam kartu.
5. Gunakan hanya kelipatan 4px untuk jarak; jangan `margin` ad-hoc (`mt-[13px]`).
6. Pada mobile semua grid berubah menjadi **1 kolom**, kartu miring dilurukan (`rotate-0`).

---

## 6. Komponen

### 6.1 Navbar (Pil Melayang)

- Bentuk pil putih, tinggi 52px, `max-w-[560px]` di desktop, di tengah, `sticky top-6`.
- Isi: logo BPS + **SMOFBAR** (kiri) · tautan (tengah) · tombol utama (kanan).
- Tautan aktif: teks `ink` 600 dengan **titik kecil 4px** di bawahnya; tautan lain `muted` 500.
- Mobile: tombol menu membuka `MobileMenuPopover` (kartu putih radius 28px).

```tsx
<header className="sticky top-6 z-40 flex justify-center px-4">
  <nav className="flex w-full max-w-[640px] items-center justify-between gap-4 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-black/5">
    <a className="flex items-center gap-2 pl-2 font-semibold tracking-tight text-ink">
      <img src="/images/logo-bps.png" alt="" className="h-6 w-6" /> SMOFBAR
    </a>
    <ul className="hidden items-center gap-5 text-[13px] font-medium text-muted md:flex">
      <li className="relative text-ink">Beranda<span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ink" /></li>
      <li>Unit Kerja</li><li>Dokumen</li><li>Kegiatan</li><li>Peta situs</li>
    </ul>
    <a className="btn-brand">Masuk</a>
  </nav>
</header>
```

### 6.2 Badge Pengumuman

Pil kecil di atas judul hero: sisi kiri **tag gelap** (`ink`, teks putih, "Baru"), sisi kanan teks 13px dengan tautan bergaris bawah dan ikon `ChevronRight`.

```tsx
<a className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/70 py-1 pl-1 pr-3 text-[13px] text-body ring-1 ring-black/5 backdrop-blur">
  <span className="rounded-full bg-ink px-2.5 py-1 text-[12px] font-semibold text-white">Baru</span>
  Pantau kegiatan statistik lewat <u>Matriks Evaluasi</u>
  <ChevronRightIcon className="h-3.5 w-3.5" />
</a>
```

### 6.3 Tombol

| Varian | Gaya |
| --- | --- |
| **Utama** (`btn-brand`) | `bg-brand text-white rounded-xl px-5 py-3 text-[13px] font-semibold shadow-brand`, hover: `brightness-105`, aktif: `translate-y-px` |
| **Sekunder** (`btn-white`) | `bg-white text-ink rounded-xl px-4 py-3 shadow-sm ring-1 ring-black/5`, bisa berisi avatar bulat 24px di kiri |
| **Dalam kartu** (`btn-mint`) | `bg-brand-soft text-white rounded-2xl px-6 py-3 font-semibold` |
| **Gelap** | `bg-ink text-white rounded-xl` — hanya untuk aksi destruktif/konfirmasi penting |
| **Ghost** | `text-muted hover:text-ink hover:bg-white rounded-xl` |

- Tinggi minimal 40px (touch target 44px di mobile).
- Fokus: `outline: 2px solid var(--color-brand-strong); outline-offset: 2px`.
- Ikon di tombol: 16px, `stroke-width 1.75`.

### 6.4 Chip Sorotan (Highlight)

Kata kunci di judul hero berada dalam kotak mint bersudut bulat dengan tepi putih tipis dan bayangan halus.

```tsx
<span className="mx-1 inline-block rounded-[22px] bg-brand-tint px-5 py-1 text-brand-strong shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8),0_8px_24px_-8px_rgba(77,182,172,0.35)]">
  Terpadu
</span>
```

### 6.5 Kartu Fitur Miring (Trio Hero)

Kartu besar bergaya referensi: sudut 40px, cincin putih, isi gradien abu muda, **label kecil huruf kapital** + kalimat dengan kata kunci tebal. Rotasi: kiri `-4deg`, tengah `0deg`, kanan `3deg`.

```tsx
<article className="group relative h-[260px] overflow-hidden rounded-[40px] bg-gradient-to-b from-[#E9E9E9] to-[#F7F7F7] p-7 shadow-card ring-4 ring-white
                   md:-rotate-[4deg] md:odd:translate-y-3">
  {/* area ilustrasi: UI mini, chat, atau grafik */}
  <div className="h-[130px]">…</div>

  <div className="absolute inset-x-7 bottom-7">
    <p className="text-[12px] font-semibold uppercase tracking-wide text-muted">Kami permudah</p>
    <p className="mt-1 text-[17px] font-medium leading-snug text-muted">
      Satu portal, <b className="font-semibold text-ink">semua tim kerja</b> terhubung.
    </p>
  </div>
</article>
```

Variasi isi ilustrasi (mengikuti referensi):

| Kartu | Isi ilustrasi | Contoh SMOFBAR |
| --- | --- | --- |
| Kiri | Panel putih + tombol mint | "Buka Dokumen" / "Tambah Kegiatan" |
| Tengah | Dua bubel chat bertumpuk (avatar bulat, nama kecil, tag hijau) | Aktivitas & catatan tim terbaru |
| Kanan | 4 batang grafik, 1 batang mint terpilih, garis putus-putus teal | Progres kegiatan statistik |

Bayangan batang terpilih: `background: linear-gradient(#86CDB9, #BFE6DB)`; batang lain `#E3E3E3`. Garis putus `border-top: 2px dashed #7FD1C3`.

### 6.6 Kartu Standar (Direktori Unit & Konten)

Kartu putih bersih untuk daftar 13 unit kerja dan modul.

```tsx
<a className="card group flex h-full min-w-0 flex-col rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-card">
  <div className="flex items-center justify-between">
    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-tint text-brand-strong">
      <UsersIcon className="h-5 w-5" />
    </span>
    <span className="rounded-full bg-surface-soft px-2.5 py-1 text-[12px] font-medium text-muted">Tim 04</span>
  </div>

  <h3 className="mt-5 text-[20px] font-semibold tracking-tight text-ink">Statistik Sosial</h3>
  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">
    Survei kependudukan, kesejahteraan, dan indikator sosial wilayah.
  </p>

  <div className="mt-auto pt-6 flex items-center gap-1.5 text-[13px] font-semibold text-brand-strong">
    Buka halaman <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
  </div>
</a>
```

Aturan:
- Tinggi sama (`h-full`), ikon 44px di atas, judul, deskripsi maksimal 3 baris, aksi menempel di dasar.
- Hover hanya menaikkan bayangan — **tanpa** menggeser/memperbesar kartu.
- Ikon: `@heroicons/react` outline 20–24px, kotak ikon `rounded-2xl` bertint mint.

### 6.7 Kartu Metrik (Dashboard)

```tsx
<div className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-black/5">
  <p className="text-[13px] font-medium text-muted">Pengguna aktif</p>
  <p className="mt-2 text-[32px] font-bold leading-none tracking-tight text-ink tabular-nums">128</p>
  <span className="mt-3 inline-flex rounded-full bg-success-tint px-2 py-0.5 text-[12px] font-medium text-success-ink">+12 bulan ini</span>
</div>
```

### 6.8 Kartu Panel Admin (Tabel, Form, CRUD)

- Panel: `rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5`.
- Header panel: judul `h3` kiri, aksi (tombol utama/ghost) kanan; pembatas `border-b border-line pb-4`.
- **Tabel**: header `text-[12px] font-semibold text-muted` tanpa latar; baris `border-b border-line`, tinggi 52px; baris hover `bg-canvas`.
- **Input**: `h-11 rounded-xl bg-canvas px-4 text-[14px] ring-1 ring-line focus:ring-2 focus:ring-brand-strong focus:bg-white`.
- **Tag status**: `rounded-full px-2.5 py-0.5 text-[12px] font-medium` (sukses = `success`, belum = `surface-soft/muted`).
- Sidebar admin: kartu putih `rounded-[28px]`, item aktif `bg-brand-tint text-brand-strong rounded-xl`.

### 6.9 Bubel Chat / Aktivitas

```tsx
<div className="flex items-start gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
  <img className="h-9 w-9 rounded-full object-cover" alt="" />
  <div className="min-w-0">
    <p className="text-[11px] text-muted">Olivia M.</p>
    <p className="text-[13px] font-medium leading-snug text-ink">Terima kasih atas fitur edit pesanan.</p>
  </div>
</div>
```

Tumpuk 2–3 bubel dengan offset (`-translate-x-3`, `translate-y-2`) dan bubel terakhir di-`blur-[2px] opacity-60`.

### 6.10 Testimoni & Baris Logo

- Avatar bulat 64px di atas, judul `h3` tengah, kutipan 13px `body` max-w 420px, atribusi 12px `muted`.
- Baris logo: monokrom `muted-soft`; item aktif jadi **kartu putih `rounded-2xl` dengan garis bawah hitam 3px**, logo menjadi `ink`.

### 6.11 Footer (`HomeFooterSection`)

- Latar `canvas`, divider atas `border-t border-line`.
- 4 kolom: identitas BPS Kab. Bangka Barat · tautan cepat · legal (Privacy, Terms, Data Deletion) · media sosial.
- Teks `small` `muted`; tautan hover `ink`. Ikon sosial dalam lingkaran putih 36px.

### 6.12 Banner Gelap (`EvaluasiPengembanganSection`)

Satu-satunya blok gelap: `rounded-[40px] bg-ink p-10 text-white`, judul putih 700, deskripsi `#BDBDBD`, tombol `btn-brand` di kanan. Gunakan hanya satu kali per halaman.

---

## 7. Pemetaan ke Halaman SMOFBAR

| Bagian | Pola desain |
| --- | --- |
| `HeroSection` | Badge pengumuman → judul `display` dengan chip sorotan → deskripsi → dua CTA → trio kartu miring |
| `BentoDirectorySection` | Grid 3 kolom kartu standar §6.6 (13 unit, 1 kolom di mobile) |
| `MatrixEvaluasiSection` | Dua kolom: teks + kartu grafik (batang mint terpilih, garis putus teal) |
| `StrukturTimSection` | Kartu putih lebar dengan baris tim; pemisah `border-line`, avatar bulat |
| `PotretStatistikSection` | Slider kartu foto `rounded-[28px]` dengan cincin putih, indikator titik `muted-soft`/`ink` |
| `EvaluasiPengembanganSection` | Banner gelap §6.12 |
| `HomeFooterSection` | Footer §6.11 |
| Subhalaman unit kerja | `SubpageLayout`: navbar pil → judul `h1` rata kiri + chip → grid 2 kolom kartu konten |
| `/login`, `/ganti-password` | Satu kartu putih `rounded-[28px]` di tengah kanvas, `max-w-[420px]`, tombol utama lebar penuh |
| `/dashboard/*` | Sidebar kartu + grid metrik + panel tabel/form |

---

## 8. Token CSS (Tailwind v4)

Tempel ke `src/index.css` (menggantikan token warna/font/radius lama).

```css
@import "tailwindcss";

@theme {
  /* Font */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Inter Tight", "Inter", ui-sans-serif, system-ui, sans-serif;

  /* Warna */
  --color-page: #ebebeb;
  --color-canvas: #f5f5f5;
  --color-surface: #ffffff;
  --color-surface-soft: #f0f0f0;
  --color-line: #e6e6e6;
  --color-ink: #1c1c1c;
  --color-body: #3d3d3d;
  --color-muted: #9b9b9b;
  --color-muted-soft: #c9c9c9;
  --color-brand: #4db6ac;
  --color-brand-strong: #0f9d8a;
  --color-brand-soft: #86cdb9;
  --color-brand-tint: #ddf1ec;
  --color-brand-line: #7fd1c3;
  --color-coral: #f2826b;
  --color-success-tint: #d6f5dc;
  --color-success-ink: #2e9e4f;

  /* Radius */
  --radius-xs: 8px;
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 40px;

  /* Bayangan */
  --shadow-sm: 0 2px 8px rgba(20, 20, 20, 0.06);
  --shadow-card: 0 12px 32px -8px rgba(20, 20, 20, 0.1), 0 2px 6px rgba(20, 20, 20, 0.04);
  --shadow-brand: 0 6px 16px -4px rgba(77, 182, 172, 0.45), inset 0 -3px 0 rgba(0, 0, 0, 0.08);
}

@layer base {
  html { font-family: var(--font-sans); background: var(--color-page); color: var(--color-body); -webkit-font-smoothing: antialiased; }
  h1, h2, h3 { color: var(--color-ink); letter-spacing: -0.03em; }
  :focus-visible { outline: 2px solid var(--color-brand-strong); outline-offset: 2px; }
}

@layer components {
  .container-smofbar { @apply mx-auto w-full max-w-[1040px] px-5 sm:px-8; }
  .card { @apply rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5; }
  .card-feature { @apply rounded-[40px] bg-gradient-to-b from-[#E9E9E9] to-[#F7F7F7] p-7 shadow-card ring-4 ring-white; }
  .btn { @apply inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-semibold transition; }
  .btn-brand { @apply btn bg-brand text-white shadow-brand hover:brightness-105 active:translate-y-px; }
  .btn-white { @apply btn bg-white text-ink shadow-sm ring-1 ring-black/5 hover:bg-canvas; }
  .btn-mint { @apply btn rounded-2xl bg-brand-soft text-white; }
  .chip { @apply inline-flex items-center rounded-full bg-brand-tint px-2.5 py-1 text-[12px] font-medium text-brand-strong; }
  .label-kartu { @apply text-[12px] font-semibold uppercase tracking-wide text-muted; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

---

## 9. Gerak (Motion)

- Gerak hanya **menjawab aksi pengguna** (hover, buka menu, ganti slide) dengan durasi 150–250ms, easing `cubic-bezier(.2,.8,.2,1)`.
- Satu animasi masuk di Beranda: trio kartu miring muncul dari bawah sekali saat halaman dimuat (`translate-y-4 → 0`, 400ms). Tidak ada animasi masuk pada section lain.
- Hormati `prefers-reduced-motion`.

---

## 10. Responsif

| Breakpoint | Perilaku |
| --- | --- |
| `< 640px` | 1 kolom, `display` 40px, navbar menjadi pil dengan tombol menu, kartu tidak miring, padding kanvas 12px |
| `640–1023px` | Grid 2 kolom, trio kartu menjadi 1 kolom atau scroll horizontal dengan *snap* |
| `≥ 1024px` | Layout penuh, garis panduan kolom tampil, kartu miring aktif |

---

## 11. Aksesibilitas

- Kontras teks isi minimal **4.5:1** (`body` #3D3D3D di atas #F5F5F5 ✔; `muted` hanya untuk teks sekunder ≥ 13px).
- Semua elemen interaktif punya fokus terlihat dan dapat diakses keyboard.
- Ikon dekoratif `aria-hidden`, ikon fungsional diberi label.
- Jangan mengandalkan warna saja untuk status: sertakan teks/ikon pada tag.
- Target sentuh minimal 44×44px di mobile.

---

## 12. Do & Don't

| ✅ Lakukan | ❌ Hindari |
| --- | --- |
| Kartu putih, radius 28–40px, bayangan lembut | Border tebal berwarna, bayangan hitam pekat |
| Satu aksen teal untuk aksi | Menambah warna biru/ungu/oranye baru |
| Inter dengan tracking rapat pada judul | Mencampur Geist, serif, atau monospace |
| Kartu satu baris sama tinggi (`h-full`) | Tinggi kartu acak, margin ad-hoc |
| Kata kunci tebal hitam di kalimat abu-abu | Menebalkan seluruh kalimat |
| Satu banner gelap per halaman | Banyak blok hitam/ gradien ramai |
| Miring hanya pada trio kartu hero | Memiringkan kartu di panel admin atau tabel |

---

## 13. Checklist Sebelum Merge

- [ ] Hanya memakai token warna di §2 dan font Inter/Inter Tight.
- [ ] Radius kartu sesuai hierarki §4.1 (tidak ada nilai di luar skala).
- [ ] Semua grid memakai pola §5.4 dan runtuh ke 1 kolom di mobile.
- [ ] Kartu dalam satu baris sama tinggi; aksi menempel di dasar kartu.
- [ ] Tombol utama memakai `btn-brand`; fokus keyboard terlihat.
- [ ] Tidak ada animasi masuk selain yang tercantum di §9.
- [ ] `npm run lint` dan `npm run build` lolos.