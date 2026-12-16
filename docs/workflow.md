# Alur Kerja Sistem (System Workflow) SMOFBAR BPS Kabupaten Bangka Barat

Dokumen ini menjelaskan alur kerja menyeluruh Portal **SMOFBAR (Smart Office of BPS Kabupaten Bangka Barat)**, mencakup arsitektur frontend-backend, autentikasi, pembagian peran (RBAC), pengelolaan konten portal, manajemen pegawai (CSV), alur penugasan Kepala BPS, hingga keamanan dan audit log.

---

## 1. Arsitektur Umum & Alur Request

SMOFBAR terdiri dari dua repositori terpisah yang berkomunikasi melalui REST API berbasis **Laravel Sanctum (Stateful Cookie + CSRF)**:

- **Frontend (`Smofbar-bpsbabar`)**: React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI (shadcn/ui).
- **Backend (`backend-smofbar`)**: Laravel 12, MySQL, Cache (`page:{slug}`, `innovations:active`), dan Storage (`public` untuk media, `local/private` untuk impor CSV & kredensial terenkripsi).

```mermaid
flowchart LR
    U["Pengguna (Browser)"] --> FE["Frontend React + Vite"]
    FE -->|"Sanctum Cookie + XSRF-TOKEN"| API["Laravel 12 REST API"]
    API --> MW["Middleware: auth:sanctum, usable, throttle, SecurityHeaders"]
    MW --> POL["Policy / Role Gate (Super Admin / Kepala BPS / Ketua Tim)"]
    POL --> CTRL["Controllers & Services"]
    CTRL --> DB[("MySQL Database")]
    CTRL --> CACHE[("Laravel Cache")]
    CTRL --> STORE[("Storage: public & private")]
    CTRL --> LOG["ActivityLogger -> activity_logs"]
```

---

## 2. Alur Autentikasi, Sesi & Profil Mandiri

Seluruh halaman portal SMOFBAR bersifat internal dan mewajibkan login menggunakan **NIP** atau **Email BPS**.

```mermaid
flowchart TD
    A["Buka Portal SMOFBAR"] --> B{"Cek GET /api/me"}
    B -->|"401 Unauthenticated"| C["Halaman Login (/login)"]
    C -->|"POST /api/login (NIP atau Email BPS + Password)"| D{"Validasi & Rate Limit"}
    D -->|"Gagal >= batas"| E["Akun Terkunci Sementara (locked_until)"]
    D -->|"Nonaktif"| F["Ditolak 403 (Akun Nonaktif)"]
    D -->|"Berhasil"| G{"must_change_password?"}
    G -->|"Ya (Akun Baru / Hasil Reset)"| H["Wajib Ganti Kata Sandi (/ganti-password)"]
    H -->|"PUT /api/password"| I["Beranda Portal (/)"]
    G -->|"Tidak"| I
    B -->|"200 OK"| I
    I --> J{"Sesi > 8 Jam?"}
    J -->|"Ya (EnsureAccountUsable)"| C
```

### Profil Mandiri Pegawai (`ProfileModal`)
Setiap pengguna yang sudah login dapat membuka menu **Profil Saya** dari Navbar atau Sidebar Admin:
1. **Edit Data Diri (`POST /api/me/profile`)**: ubah Nama, Foto Profil (otomatis dipotong persegi & dikompresi ke WebP 512px), NIP BPS, Jabatan, Fungsi/Subbag, Pangkat, Golongan, TMT BPS Babar, No. HP, Gmail, Nama Bank, Nomor Rekening, Kendaraan Dinas, Nomor Plat, NPWP, dan NIK. Field login (`NIP` & `Email BPS`) tetap read-only.
2. **Ganti Kata Sandi (`PUT /api/password`)**: dilindungi `throttle:5,1`, wajib konfirmasi sandi lama, dan otomatis mencabut sesi login lain milik akun tersebut.

---

## 3. Matriks Hak Akses (RBAC)

Sistem memiliki **4 peran utama** dengan pemisahan wewenang yang ketat:

| Peran | Akses Portal & Subpage | Panel Admin (`/dashboard`) | Wewenang Utama | Batasan Khusus |
| :--- | :--- | :--- | :--- | :--- |
| **Super Admin** (`is_super_admin`) | Semua halaman portal | Ya | Kelola akun pegawai (CRUD, reset sandi, aktif/nonaktif, hapus permanen, Impor/Ekspor CSV), struktur anggota 12 tim, Halaman Portal, Matriks Home, Struktur Tim, Potret Statistik, Inovasi Digital, Evaluasi, Log Aktivitas | Tidak bisa merangkap Ketua Tim / Kepala BPS; tidak bisa buat/kelola penugasan; disembunyikan dari Direktori Pegawai SDM |
| **Kepala BPS** (`is_head`) | Semua halaman portal | Ya (Menu Monitoring Kepala BPS) | Buat, edit, hapus, tutup/buka kembali, minta revisi penugasan; lihat **Papan Peringkat** penyelesaian tercepat; lihat hasil Evaluasi SMOFBAR | Tidak bisa merangkap Super Admin / Ketua Tim; tidak ikut masuk sebagai penerima tugas |
| **Ketua Tim** (`team_user.role = admin`) | Semua halaman portal + lihat tugas miliknya/timnya | Ya (khusus tim yang dipimpin) | Kelola `team_cards`, `links`, dan modul khusus timnya (Produksi, Distribusi, Nerwilis, Sektoral, ZI, Mitra, SDM, Evaluasi) | Tidak bisa mengedit konten tim lain atau section `home_matriks` di Beranda |
| **Anggota Tim** (`team_user.role = member`) | Semua halaman portal + lihat tugas miliknya/timnya | Tidak | Lihat konten portal, isi Angket Evaluasi SMOFBAR (1x/periode), kerjakan & selesaikan penugasan, edit Profil Saya | Hanya dapat melihat penugasan yang ditujukan ke dirinya atau timnya |

---

## 4. Alur Sinkronisasi Portal (Beranda, Navbar & 14 Subpage)

Setiap perubahan CRUD di Panel Admin langsung tercermin di Beranda, Navbar, dan Subpage tanpa perlu reload manual:

```mermaid
sequenceDiagram
    participant Admin as Panel Admin (React)
    participant API as Laravel API
    participant Cache as Laravel Cache
    participant Bus as Frontend Cache & PortalContext
    participant UI as Beranda / Navbar / Subpage

    Admin->>API: POST / PUT / DELETE (Konten / Halaman / Card / Link / Slide)
    API->>Cache: Cache::forget("page:{slug}") / Cache::forget("innovations:active")
    API-->>Admin: 200 / 201 / 204 OK
    Admin->>Bus: api() otomatis dispatch event "smofbar:mutated"
    Bus->>Bus: clearApiQueryCache() + PortalContext refetch /api/pages
    Admin->>UI: Pengguna pindah ke Beranda / Subpage
    UI->>API: Fetch data terbaru (plain JSON array, bebas cache basi)
    API-->>UI: Render real-time (termasuk state kosong jika data dihapus)
```

### Struktur Halaman Portal
- **Beranda (`01`)**: Hero Section (animasi Ken Burns & scroll parallax CSS), Direktori 13 Unit Kerja (`BentoDirectorySection`), Matriks Kegiatan & Beban Kerja (`home_matriks`), Bagan Struktur Tim (`struktur_tim`), dan Potret Statistik (`macro-indicators` + slide `potret`).
- **Aktivitas (`15`)**: Daftar penugasan khusus penerima tugas (tanpa tombol buat/edit/hapus).
- **12 Subpage Tim Kerja (`02` sampai `12`, `14`)**: Membaca `pageRes.data.cards` (`team_cards` dengan judul, deskripsi, urutan, dan status aktif) dan `pageRes.data.links` melalui helper `src/lib/pageCards.ts`, ditambah modul khusus per tim.
- **Inovasi (`13`)**: Katalog layanan & aplikasi digital BPS Kabupaten Bangka Barat dari `/api/innovations`.
- **Proteksi Render**: Seluruh `<ActivePage />` dibungkus `PageErrorBoundary` agar kegagalan runtime tidak menghasilkan layar putih kosong.

---

## 5. Alur Manajemen Akun, Data Pegawai & Impor/Ekspor CSV

Pengelolaan pegawai dan akun disatukan di satu pintu pada menu **Pengguna & Peran Tim** (`SuperAdminUsersPanel`):

```mermaid
flowchart TD
    SA["Super Admin"] --> M1["Tambah / Edit Akun Satuan"]
    SA --> M2["Ekspor CSV (20 Kolom HR)"]
    SA --> M3["Impor CSV (2 Tahap)"]
    SA --> M4["Reset Sandi / Nonaktifkan / Hapus Permanen"]

    M1 -->|"POST/PUT /api/admin/users"| DB[("employees + users + team_user")]
    M1 -->|"Akun Baru"| PWD["Tampilkan Password Sementara (1x)"]

    M3 -->|"Tahap 1: POST /api/admin/imports"| PREV["Pratinjau: Baru, Update, Sama, Error"]
    PREV -->|"Deduplikasi Header & Lewati Baris Kosong"| CHK{"Error = 0?"}
    CHK -->|"Tidak"| FIX["Perbaiki CSV lalu Unggah Ulang"]
    CHK -->|"Ya"| APP["Tahap 2: POST /api/admin/imports/{id}/apply"]
    APP --> DB
    APP --> CRED["Unduh File Kredensial Terenkripsi (1x lalu terhapus)"]

    M4 -->|"DELETE /api/admin/users/{id}"| DEL["Hapus Permanen: user, activity_logs milik user, sessions, token, avatar, employee yatim"]
    DB --> DIR["Direktori Pegawai Aktif (Subpage Manajemen SDM - 19 Kolom, tanpa Super Admin)"]
```

### Kolom HR Pegawai yang Didukung
`Nama`, `Jabatan`, `Fungsi/Subbag`, `NIP`, `NIP BPS`, `Golongan`, `Pangkat`, `Pangkat/gol ruang` (otomatis digabung dari Pangkat + Golongan), `Nama Bank`, `Nomor Rekening`, `Kendaraan Dinas`, `Nomor Plat`, `NPWP`, `Email BPS`, `Gmail`, `NIK`, `TMT BPS Babar`, `No. HP`, `Status Pegawai`, dan `Tim Kerja`.

---

## 6. Alur Penugasan Kepala BPS & Papan Peringkat

Penugasan dikelola **khusus oleh Kepala BPS** melalui Panel Admin (`AdminActivitiesPanel`), sedangkan pegawai mengeksekusinya di subpage **Aktivitas** (`AktivitasPage`).

```mermaid
stateDiagram-v2
    [*] --> Dibuat: Kepala BPS buat penugasan di Panel Admin
    Dibuat --> Terdistribusi: Sistem generate baris activity_recipients per individu atau per tim
    Terdistribusi --> Baru: Hanya penerima tugas & Kepala BPS yang dapat melihat
    Baru --> Dikerjakan: Pegawai klik "Dikerjakan" (opsional)
    Baru --> Selesai: Pegawai lampirkan Foto WebP / Link Bukti + klik "Tandai Selesai"
    Dikerjakan --> Selesai: Pegawai lampirkan Foto WebP / Link Bukti + klik "Tandai Selesai"
    Selesai --> Dikerjakan: Kepala BPS klik "Minta Revisi" (+ catatan revisi)
    Selesai --> Ditutup: Kepala BPS klik "Tutup Penugasan" (manual) atau semua penerima selesai
    Ditutup --> [*]
```

### Aturan Kunci Penugasan
1. **Target Penugasan**:
   - `all`: per individu ke seluruh pegawai aktif (otomatis mengecualikan Super Admin & Kepala BPS).
   - `all_teams`: per tim ke seluruh 12 tim kerja.
   - `team`: ke satu atau beberapa tim kerja terpilih.
   - `user`: ke satu atau beberapa pegawai terpilih.
2. **Isolasi Progres & Visibilitas**:
   - Penyelesaian oleh Pegawai A **tidak** menutup tugas milik Pegawai B; progres tercatat per baris di `activity_recipients`.
   - Pegawai/tim lain yang bukan penerima **tidak dapat melihat** (`GET /api/activities` dipaksa filter `scopeAssignedToUser`) maupun mengubah status (`403`).
3. **Bukti Penyelesaian Wajib**:
   - Untuk mengubah status ke `Selesai`, penerima wajib melampirkan minimal **tautan bukti (`http/https`)** atau **foto bukti**.
   - Foto bukti dikompresi 2 lapis: resize & kompresi di browser (`src/lib/imageCompress.ts`, maks 1280px WebP) lalu divalidasi & di-re-encode ulang via PHP GD di server.
4. **Papan Peringkat (`HeadProgressPanel`)**:
   - Kepala BPS memilih 1 penugasan untuk melihat podium **Top 3 tercepat** (dengan foto profil pengguna) dan daftar peringkat lengkap beserta waktu penyelesaian, filter tim kerja, pencarian nama/NIP, dan pratinjau bukti.

---

## 7. Alur Modul Khusus per Tim Kerja

| Tim / Subpage | Fitur & Alur Data |
| :--- | :--- |
| **Subbagian Umum (`02`)** | Kartu & tautan dinamis (`team_cards` + `links`) untuk persuratan, CKP, anggaran, dan kelengkapan apel. |
| **Manajemen SDM (`03`)** | Kartu tautan SDM, Apresiasi Pegawai Teladan (`/api/hr/awards`), Direktori Pegawai Aktif 19 kolom (`/api/employees`), serta catatan Disiplin KJK & Evaluasi PPNPN (khusus Admin SDM). |
| **Statistik Sosial (`04`)** | Kartu & tautan dinamis Sakernas, Susenas, Podes, Kinerja & SP2020. |
| **Statistik Produksi (`05`)** | 3+ Pilar Produksi & Survei (`/api/production/pillars`), Galeri Foto per pilar (`/api/slides?contexts=produksi_hayati,produksi_mineral,produksi_industri`), serta kartu kustom tim. |
| **Statistik Distribusi (`06`)** | BRS, Survei Harga, Pariwisata (VHTS), Kendali Operasional, 2 Carousel Slide (`distribusi_dokumentasi` & `distribusi_inflasi`), serta kartu kustom tim. |
| **Nerwilis (`07`)** | Kanal Utama, Operasional, serta **Harian Ekonomi & Neraca** (`/api/news` & `/api/news/archive`) dengan sinkronisasi berita RSS/portal otomatis (`NewsFetcher` + auto-arsip berita > 7 hari) dan CRUD sumber berita. |
| **PTI (`08`)** | Layanan IT, Diseminasi, Pengolahan Survei, Pengolahan Peta, Live Spreadsheet Viewer, dan kartu dinamis tim. |
| **Lapangan & Mitra (`09`)** | Portal MITBAR, Database KEPKA, kartu kustom, serta Direktori Mitra Statistik (`/api/partners`). |
| **Pembinaan Sektoral (`10`)** | 7 modul layanan PSS/EPSS/Romantik/Metadata/Spesial, ditambah Agenda Pembinaan, Modul, dan Arsip Bimtek (`/api/sektoral`). |
| **Reformasi Birokrasi & ZI (`11`)** | Portal ZI Tahun Berjalan, Arsip ZI, Bukti Dukung 6 Pilar ZI (Pemenuhan & Reform) dengan filter tahun dinamis (`/api/zi/pillars?year=YYYY`). |
| **Tim Humas (`12`)** | Portal Sipalink Humas (dengan tombol salin tautan), kanal media sosial resmi, dan kartu kustom tim. |
| **Inovasi (`13`)** | Direktori inovasi unggulan & layanan digital (`/api/innovations`) dengan filter kategori, pencarian, detail modal, dan unggah logo (JPG/PNG/WebP). |
| **Analisis Evaluasi (`14`)** | Angket kepuasan SMOFBAR 5 dimensi (1x per periode per pegawai via `POST /api/evaluations`) + rekap rata-rata per dimensi untuk Kepala BPS, Super Admin, dan Admin Tim Evaluasi. |

---

## 8. Alur Keamanan & Audit Log

1. **Perlindungan Backend**:
   - **SSRF Protection (`NewsFetcher`)**: validasi skema `http/https`, blokir `localhost`/IP privat/IPv6 loopback/metadata, resolusi DNS fail-closed (`DNS_A | DNS_AAAA`), dan `allow_redirects: false`.
   - **Upload & Path Traversal**: blokir upload `.svg` (cegah stored XSS), re-encode gambar profil/bukti dengan GD, validasi host + `basename()` saat hapus file lokal.
   - **Rate Limiting**: `throttle:login` pada login, `throttle:5,1` pada ganti sandi & sync berita, `throttle:10,1` pada ekspor CSV.
   - **Formula Injection**: sel CSV yang diawali `=`, `+`, `-`, `@`, atau tab otomatis diberi prefix `'`.
2. **Perlindungan Frontend**:
   - Seluruh tautan dinamis dari API disanitasi via `safeHref()` (`src/lib/utils.ts`) untuk memblokir skema `javascript:` / `data:`.
   - Seluruh tautan eksternal `target="_blank"` menggunakan `rel="noopener noreferrer"`.
3. **Audit Trail (`ActivityLogger`)**:
   - Mencatat login, logout, perubahan kata sandi, perubahan profil, CRUD konten, impor/ekspor CSV, serta pembuatan/penghapusan akun ke tabel `activity_logs`, yang dapat dipantau dan diekspor oleh Super Admin di menu **Log Aktivitas**.
