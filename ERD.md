# Entity Relationship Diagram (ERD) & Data Architecture: SMOFBAR

## 1. Struktur Model Data Portal SMOFBAR
Meskipun SMOFBAR beroperasi sebagai *Smart Office Portal* berbasis *Client-Side SPA* yang mengagregasi ratusan dokumen Google Workspace dan aplikasi pemerintah, seluruh metadata halaman, direktori unit kerja, tautan operasional, log kegiatan POTD, indikator statistik makro, serta indeks pencarian dimodelkan secara terstruktur dan *type-safe* di dalam aplikasi.

```mermaid
erDiagram
    PORTAL_PAGE ||--o{ PAGE_SECTION : contains
    PORTAL_PAGE ||--o{ SEARCH_INDEX_ITEM : indexed_in
    PAGE_SECTION ||--o{ SERVICE_LINK : provides
    PAGE_SECTION ||--o{ EMBED_PANEL : renders
    POTD_PERIOD ||--|{ POTD_LOG_ENTRY : records
    POTD_PERIOD ||--o{ SERVICE_LINK : attaches
    STAT_SLIDE }|--|| MACRO_INDICATOR : highlights
    EVALUATION_DIMENSION ||--o{ EVALUATION_FEEDBACK : measures

    PORTAL_PAGE {
        string id PK "00..16"
        string slug UK "/, /subbagian-umum, etc."
        string code "01..16"
        string title "Nama Halaman"
        string subtitle "Ringkasan & Tim Kerja"
        string badge "Label Fira Code Hero"
        string flowGroup "ALUR 01..05"
        boolean isPrimaryNav "Tampil di Navbar Utama"
    }

    PAGE_SECTION {
        string id PK
        string pageId FK
        string code "SEKSI 01..13 / PANEL 01..05"
        string title "Judul Seksi"
        string description "Penjelasan Operasional"
        string variant "white | sage | dark"
    }

    SERVICE_LINK {
        string id PK
        string sectionId FK
        string label "Teks Tombol / Tautan"
        string url "URL Eksternal / Rute Internal"
        string variant "primary | gold | secondary | outline"
        boolean isExternal "Target _blank"
    }

    EMBED_PANEL {
        string id PK
        string sectionId FK
        string title "Judul Embed"
        string subtitle "Deskripsi Sumber Data"
        string embedUrl "URL Google Sheets / Drive / YouTube"
        string embedType "sheets | drive | youtube | chart"
    }

    POTD_PERIOD {
        string id PK "maret-2024 | februari-2024"
        string pageCode "14 | 15"
        string title "POTD: Maret 2024"
        string dateRange "02 - 18 Maret 2024"
        int totalEntries "30 | 52"
    }

    POTD_LOG_ENTRY {
        int logNumber PK "1..52"
        string periodId FK
        string dateStr "DD/MM/YYYY"
        string activity "Deskripsi Kegiatan Harian"
        string externalUrl "Opsional Tautan Drive/IG"
    }

    STAT_SLIDE {
        int slideNumber PK "1..8"
        string code "01/08..08/08"
        string title "Sampul Utama (ST2023), dll."
        string category "Demografi | IPM | Kemiskinan | Pertanian"
        string summary "Ringkasan Visual Slide"
    }

    MACRO_INDICATOR {
        string id PK
        string value "69,60 | 206.786 | 2,75% | 41,59%"
        string label "Indeks Pembangunan Manusia, dll."
    }

    EVALUATION_DIMENSION {
        string code PK "01..05"
        string name "Akses | Tampilan | Kemudahan | Editing | Fitur"
        string description "Penjelasan Dimensi Pengukuran"
        float score "Skor Rata-rata Kepuasan (1-5)"
    }
```

## 2. Kontrak Tipe Data TypeScript (`src/types/smofbar.ts`)
- **`PageId`**: `'00' | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12' | '13' | '14' | '15' | '16' | 'privacy' | 'terms' | 'data-deletion'`
- **`SearchEntry`**: Menyimpan 20 entri pencarian cepat sesuai `script.js` asli pada prototipe Figma (`01. Home - SMOFBAR` s.d. `20. # Media Sosial`), ditambah pencarian dinamis ke seluruh tombol layanan di 16 halaman.
