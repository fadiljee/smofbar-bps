# Sumber Data Bangka Barat & Bangka Belitung: Portal, Sumber Resmi, Media Sosial, dan Fallback

Pengecekan dilakukan per 3 Desember 2026 lewat hasil pencarian web.

Legenda status:

- ✅ **Terverifikasi**: ada artikel/halaman nyata dari 2026 di hasil pencarian
- 🟡 **Terlihat, belum pasti aktif**: muncul di hasil, tetapi tanggalnya lama atau tidak jelas
- ❓ **Belum diverifikasi**: perlu dicek manual; tidak ada URL yang saya karang

URL RSS/feed **belum diuji langsung** (sandbox saya tidak bisa mengakses domain-domain ini). Selalu cek `robots.txt` dan ketentuan layanan sebelum scraping.

---

## ⚠️ Peringatan Penting: ANTARA Melarang Crawling Otomatis

Setiap artikel ANTARA 2026 memuat pernyataan hak cipta yang melarang pengambilan konten, crawling, atau pengindeksan otomatis untuk AI tanpa izin tertulis dari ANTARA.

Implikasi untuk Anda:

- Jangan menjadikan ANTARA sebagai target scraping isi artikel secara otomatis tanpa izin tertulis.
- Opsi aman: (a) minta izin/lisensi ke ANTARA, (b) hanya mencatat **judul + tautan** dari Google News RSS tanpa mengambil isi, (c) membaca manual.
- Ini mengoreksi saran saya sebelumnya yang menempatkan ANTARA sebagai target utama.

Periksa juga pernyataan serupa di portal lain sebelum mengambil isi artikel.

---

## 1. Portal Berita

### 1.1 Portal regional/lokal

| Status | Portal | Domain | Cakupan | Pola URL |
|---|---|---|---|---|
| ✅ | Bangkapos (Tribun Network) | `bangka.tribunnews.com` | Babel, kanal "Lokal" | `/lokal/<id>/<slug>` |
| ✅ | RRI Sungailiat | `rri.co.id/sungailiat` | Bangka secara umum | `/berita/<n>`, `/berita-lain/<n>` (halaman daftar) |
| ✅ | Babelpos.id | `babelpos.id` | Babel (dikutip sebagai sumber pada Januari 2026) | belum diketahui |
| ✅ ⚠️ | ANTARA (lihat peringatan di atas) | `www.antaranews.com` | Nasional + biro Babel | `/berita/<id>/<slug>` |
| 🟡 | ANTARA Babel (arsip lama) | `babel.antaranews.com` | Arsip Babel sampai 2025 | `/berita/<id>/<slug>` |
| 🟡 | iNews.id kanal Babel | `www.inews.id/regional/babel` | Artikel 2021 terlihat; aktivitas terbaru belum dicek | `/regional/babel/<slug>` |
| ❓ | Pos Belitung (Tribun) | `belitung.tribunnews.com` (kemungkinan) | Belitung; relevan untuk cakupan Babel | belum dicek |
| ❓ | Portal lokal kecil lain | - | - | isi manual setelah dicek |

Contoh URL yang terlihat:

- `https://bangka.tribunnews.com/lokal/1686441/pemkab-bangka-tengah-akan-jadikan-desa-lubuk-pabrik-sentra-bibit-bawang-merah-di-bangka-belitung`
- `https://rri.co.id/sungailiat/berita-lain/6`
- `https://www.inews.id/regional/babel/basarnas-babel-segera-buka-posko-sar-di-bangka-barat`
- `https://www.antaranews.com/berita/5835011/bangka-barat-serahkan-pengelolaan-pelabuhan-tanjungular-ke-pelindo` (hanya untuk referensi tautan)

### 1.2 Portal nasional dengan liputan Bangka Barat

| Status | Portal | Contoh/Catatan |
|---|---|---|
| ✅ | Metro TV News (`metrotvnews.com`) | Memuat berita karhutla Bangka Barat (September 2026): `https://www.metrotvnews.com/read/bmRCYqm7-236-kasus-karhutla-landa-bangka-barat-hingga-september-2026` |
| ✅ | Mongabay Indonesia (`mongabay.co.id`) | Halaman lokasi `https://mongabay.co.id/location/bangka-belitung` dan daftar `https://mongabay.co.id/list/bangka-belitung/` tersedia, **tertulis ada tautan RSS**. Fokus lingkungan (tambang timah, pesisir, satwa) |
| ✅ | VOI.id | Contoh: `https://voi.id/en/amp/561761` (kasus penyelundupan bijih timah, Polres Bangka Barat) |
| ✅ | Good News From Indonesia | Contoh: `https://www.goodnewsfromindonesia.id/berita/umum/wisma-majapahit-jadi-panggung-kreativitas-kain-cual-kisahkan-sejarah-mentok` (liputan budaya/Mentok) |
| ❓ | Kompas, detik, CNN Indonesia, Liputan6, Suara, Tempo | Biasanya hanya untuk berita yang naik skala nasional; gunakan lewat Google News/pencarian internal tiap situs |

Catatan: Mongabay adalah kandidat paling mudah karena menyediakan RSS dan halaman lokasi.

---

## 2. Sumber Resmi (Pemerintah dan Lembaga)

Berguna untuk rilis, data, dan konfirmasi fakta. Umumnya kurang masalah antibot dan tidak bersifat komersial, tetapi tetap cek ketentuan situs.

| Status | Sumber | Domain/URL | Isi |
|---|---|---|---|
| ✅ | Subdomain OPD Pemkab Bangka Barat | pola `*.bangkabaratkab.go.id`; contoh terverifikasi: `https://www.dkpp.bangkabaratkab.go.id/` (Dinas Ketahanan Pangan dan Pertanian) | Berita/pengumuman per dinas |
| ❓ | Situs utama Pemkab, DPRD, Diskominfo, Polres, KPU, Bawaslu Bangka Barat | kemungkinan di bawah `bangkabaratkab.go.id`, belum diverifikasi | Rilis resmi, agenda |
| ✅ | BPS Kabupaten Bangka Barat | `https://bangkabaratkab.bps.go.id/` | Berita resmi statistik, publikasi (data tabel, bukan berita harian) |
| ✅ | Ombudsman RI Perwakilan Babel | `https://ombudsman.go.id/perwakilan/news/...` | Kabar pelayanan publik Babel/Bangka Barat; sering menyalin berita dari Babelpos/Bangkapos |
| ✅ | Direktorat Jenderal Pajak | `https://pajak.go.id/id/berita/...` | Hanya bila ada kegiatan pajak Bangka Barat |
| ❓ | Pemprov Babel, Polda Babel, PT Timah, Basarnas, BPBD, BMKG | belum dicari | Kebencanaan, cuaca, pertambangan |

Catatan: situs resmi pemerintah umumnya punya bagian "Berita" dengan struktur HTML sederhana, jadi cocok untuk scraping ringan dengan jeda wajar.

---

## 3. Media Sosial dan Platform Lain

Saya **tidak mencantumkan nama akun** karena belum bisa memverifikasinya. Tabel di bawah menjelaskan seberapa layak tiap platform diambil datanya.

| Platform | Cara pengambilan yang sah | Kelayakan | Catatan |
|---|---|---|---|
| **YouTube** | RSS per channel: `https://www.youtube.com/feeds/videos.xml?channel_id=<ID_CHANNEL>`; atau YouTube Data API v3 (kuota gratis) | ✅ Mudah dan stabil | Cocok untuk kanal Pemkab, Polres, TV lokal. Dapat judul, tanggal, deskripsi |
| **Telegram (kanal publik)** | Halaman pratinjau web `https://t.me/s/<nama_kanal>` atau Telegram API resmi | ✅ Cukup mudah | Hanya kanal publik; cek ketentuan dan privasi anggota |
| **Google Alerts / Google News** | Alert dengan keluaran RSS atau email | ✅ Mudah | Menangkap web luas, bukan sosmed |
| **Threads** | API resmi Meta untuk akun yang memberi izin | 🟡 Terbatas | Bukan untuk memantau akun orang lain secara bebas |
| **X (Twitter)** | API berbayar | 🟡 Mahal | Scraping bebas melanggar ketentuan dan sering diblokir |
| **Facebook** | Graph API (Page milik sendiri) / Meta Content Library (peneliti) | 🔴 Sulit | Antibot berlapis, melanggar ketentuan layanan bila di-scrape; lihat pembahasan sebelumnya |
| **Instagram** | Instagram Graph API (akun bisnis sendiri) | 🔴 Sulit | Alasan sama dengan Facebook |
| **TikTok** | API resmi terbatas | 🔴 Sulit | Tidak disarankan untuk scraping |
| **Forum/komentar warga** | - | 🔴 Hindari | Data pribadi warga; sensitif menurut UU PDP |

Rekomendasi untuk media sosial:

1. Mulai dari **YouTube RSS** dan **Telegram publik** untuk kanal resmi.
2. Untuk Facebook/Instagram, gunakan **portal berita** yang mengutip unggahan, atau layanan social listening berbayar, bukan scraping langsung.
3. Simpan hanya konten kanal **institusi/publik**, bukan data personal warga.

---

## 4. Urutan Metode Pengambilan (Utama ke Fallback)

| Tingkat | Metode | Kapan dipakai | Catatan |
|---|---|---|---|
| 1 | **RSS feed** | Portal menyediakan feed (contoh kandidat: Mongabay) | Paling stabil; pakai conditional GET (`ETag` / `If-Modified-Since`) |
| 2 | **News sitemap** (`/news-sitemap.xml`) | Tidak ada RSS | Biasanya artikel 48 jam terakhir |
| 3 | **Halaman tag/topik** "Bangka Barat" | Tidak ada feed/sitemap | Parsing HTML; rentan berubah desain |
| 4 | **Google News RSS** | Jaring pengaman lintas portal | Ambil judul + tautan; link berupa redirect Google |
| 5 | **Pencarian internal situs** | Portal punya fitur cari (`?s=` atau `/search`) | Cocok untuk backfill |
| 6 | **Halaman daftar berpaginasi** (contoh RRI) | Tidak ada opsi lain | Paling rapuh; batasi halaman per siklus |
| 7 | **Playwright (headless)** | Konten dirender JavaScript | Lebih berat; hanya bila perlu |
| 8 | **API resmi platform** (YouTube, Telegram) | Untuk media sosial | Ikuti kuota dan ketentuan |
| 9 | **Input manual / alert email** | Portal kecil atau memblokir bot | Google Alerts atau catat tautan manual |
| 10 | **Minta izin/lisensi** | Sumber melarang crawling (contoh ANTARA) | Jalur paling aman secara hukum |

### Google News RSS (fallback lintas portal)

```
https://news.google.com/rss/search?q=("Bangka Barat" OR Mentok OR Muntok)+when:1d&hl=id&gl=ID&ceid=ID:id
```

Variasi:

```
# Per kecamatan
q=(Jebus OR Tempilang OR Kelapa OR "Simpang Teritip" OR Parittiga)+"Bangka Barat"+when:1d

# Per topik
q="Bangka Barat"+(timah OR tambang OR pelabuhan OR karhutla OR pemkab)+when:1d

# Dibatasi ke satu portal
q="Bangka Barat"+site:bangka.tribunnews.com+when:1d
q="Bangka Barat"+site:babelpos.id+when:1d
```

Catatan: URL hasil berupa redirect Google, jadi resolve dulu ke URL asli sebelum disimpan. Untuk sumber yang melarang crawling, simpan hanya judul, tanggal, dan tautan.

---

## 5. Cara Mengecek RSS / Sitemap Tiap Sumber

1. Buka halaman utama, lihat sumber halaman (`view-source:`), cari `application/rss+xml` atau `application/atom+xml`.
2. Buka `https://<domain>/robots.txt`, cari baris `Sitemap:` dan path yang dilarang.
3. Coba `/sitemap.xml`, `/news-sitemap.xml`, `/feed`, `/rss`, `/rss.xml`.
4. Cari halaman tag atau topik "Bangka Barat", "Mentok", "Muntok".
5. Baca bagian hak cipta/ketentuan di footer atau halaman artikel, apakah ada larangan crawling.
6. Isi tabel pencatatan di bawah.

### Tabel pencatatan (isi setelah dicek)

| Sumber | RSS | News sitemap | Tag Bangka Barat | robots.txt | Larangan crawling? | Tanggal cek |
|---|---|---|---|---|---|---|
| bangka.tribunnews.com | | | | | | |
| rri.co.id/sungailiat | | | | | | |
| babelpos.id | | | | | | |
| mongabay.co.id | (tertulis ada) | | `/location/bangka-belitung` | | | |
| metrotvnews.com | | | | | | |
| voi.id | | | | | | |
| goodnewsfromindonesia.id | | | | | | |
| inews.id/regional/babel | | | | | | |
| antaranews.com | | | | | **Ya (tertulis di artikel)** | |
| bangkabaratkab.go.id (OPD) | | | | | | |
| bangkabaratkab.bps.go.id | | | | | | |
| ombudsman.go.id (Perwakilan Babel) | | | | | | |

---

## 6. Kata Kunci Filter Relevansi

**Wilayah:** Bangka Barat, Mentok, Muntok, Simpang Teritip, Jebus, Kelapa, Tempilang, Parittiga

**Ejaan:** Perda Kabupaten Bangka Barat No. 1 Tahun 2023 menetapkan penulisan resmi **"Mentok"**, tetapi media masih memakai "Muntok" juga (contoh: artikel ANTARA 2026 masih menulis "Muntok"). **Masukkan keduanya.**

**Penanda tambahan (terlihat di hasil pencarian):** Pelabuhan Tanjungular, Pelabuhan Tanjungkalian, Rutan Mentok, Polres Bangka Barat, Pemkab Bangka Barat, DPRD Bangka Barat, Bupati Markus, Wakil Bupati Yus Derahman, KPU/Bawaslu Bangka Barat, BPBD Bangka Barat, Desa Belo Laut, Pelangas, Sinarmanik.

> Nama pejabat sebaiknya diperiksa ulang secara berkala karena berganti.

**Saran skor:**

| Kondisi | Skor |
|---|---|
| Kata kunci wilayah di judul | +3 |
| Kata kunci wilayah di isi | +1 per kata kunci |
| Baris pembuka bergaya "Mentok, Babel" / "Bangka Barat, Babel" | +3 |
| Ambang simpan sebagai Bangka Barat | skor ≥ 3 |
| Skor 0 tetapi dari portal regional | simpan dengan label `babel_umum` |

---

## 7. Alur Harian (Ringkas)

```
Setiap 30-60 menit:
  1. Ambil RSS / sitemap / tag page / YouTube RSS / Google News RSS
  2. Normalisasi URL (buang utm_*), buang yang sudah ada di DB
  3. Untuk sumber yang BOLEH di-scrape: ambil HTML, ekstrak judul/tanggal/isi (trafilatura)
     Untuk sumber yang melarang: simpan judul + tautan saja
  4. Hitung skor relevansi + label wilayah + label jenis (berita/resmi/video)
  5. Simpan ke database (url, judul, tanggal terbit, sumber, jenis, isi, skor, diambil, hash isi)
  6. Log per sumber: ditemukan / baru / gagal
  7. Jika satu sumber nol artikel berulang kali, kirim peringatan
Sekali sehari:
  - Cek ulang artikel < 24 jam untuk mendeteksi revisi (bandingkan hash isi)
```

---

## 8. Aturan Etika dan Kepatuhan

- Periksa `robots.txt`, ketentuan layanan, dan pernyataan hak cipta tiap sumber. **Beberapa sumber (contoh ANTARA) secara eksplisit melarang crawling otomatis.**
- Beri jeda 1-3 detik antar request, satu koneksi per host.
- Gunakan User-Agent yang jelas, misalnya `BabelNewsBot/1.0 (kontak@email.anda)`.
- Isi artikel dilindungi hak cipta. Untuk tampilan publik, gunakan judul, ringkasan, dan tautan ke sumber.
- Jangan mengambil konten di balik login atau paywall.
- Jangan mengumpulkan data pribadi warga dari media sosial (UU PDP). Batasi pada akun institusi/publik.
- Untuk Facebook, Instagram, dan TikTok, gunakan jalur resmi atau pihak ketiga berlisensi.

---

## 9. Checklist Sebelum Produksi

- [ ] Semua sumber di tabel pencatatan sudah dicek RSS / sitemap / robots.txt / larangan crawling
- [ ] Sumber yang melarang crawling ditandai "judul + tautan saja" atau diurus izinnya
- [ ] Metode tertinggi tiap sumber sudah ditentukan
- [ ] Daftar kata kunci disesuaikan (nama pejabat terkini, kedua ejaan Mentok/Muntok)
- [ ] URL kanal YouTube/Telegram resmi dikumpulkan secara manual dan diverifikasi
- [ ] Dedup dan normalisasi URL diuji
- [ ] Logging dan peringatan "nol artikel" aktif
- [ ] Jadwal cron / runner dipilih (VPS + cron disarankan)
- [ ] Keputusan: simpan isi penuh atau ringkasan saja