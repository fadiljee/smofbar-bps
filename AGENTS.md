# Workflow Git: Auto Commit, PR & Merge ke `main`

Setiap selesai menyelesaikan permintaan yang mengubah file di repository ini:

1. **Verifikasi**: Pastikan `npm run build` (`tsc -b && vite build`) lulus sebelum commit.
2. **Stage & Commit**: Stage perubahan yang relevan (jangan pernah commit `node_modules/` atau `dist/`) dengan pesan Conventional Commits yang ringkas dan jelas.
3. **Push ke Branch Kerja**: Push branch aktif saat ini ke `origin` (`fadiljee/smofbar-bps`).
4. **Buat PR ke `main`**: Jalankan `gh pr create --base main --head <branch> --fill` (atau gunakan PR aktif jika sudah ada untuk branch tersebut).
5. **Langsung Merge ke `main`**: Jalankan `gh pr merge <nomor-pr> --merge` agar perubahan langsung masuk ke `main` pada `origin`.
6. **Pengecualian**:
   - Lewati seluruh langkah ini jika prompt bersifat read-only (pertanyaan/audit tanpa perubahan file) atau jika build gagal.
   - **Khusus branch `prod/smof`**: JANGAN pernah membuat PR atau merge `prod/smof` ke `main` (branch ini adalah mirror khusus dari repo utama `jmyyyr14/Smofbar-bpsbabar:main` untuk deploy production).
