# Panduan Deploy Otomatis SMOFBAR ke cPanel (`babar.web.bps.go.id`)

Panduan ini menyiapkan deploy otomatis via **GitHub Actions (SSH + Rsync)** untuk domain bersama `https://babar.web.bps.go.id/` tanpa bentrok dengan project lain di root domain:

- **Frontend:** `https://babar.web.bps.go.id/smofbar/` → `/home/babarweb/public_html/smofbar/`
- **Backend API:** `https://babar.web.bps.go.id/smofbar-api/` → `/home/babarweb/public_html/smofbar-api/`
- **Core Laravel (aman di luar `public_html`):** `/home/babarweb/backend-smofbar/`

---

## 1. Setup SSH Key Sekali Saja (di cPanel)

1. Masuk **cPanel → Security → SSH Access → Manage SSH Keys**.
2. Klik **Generate a New Key**:
   - Key Name: `github-deploy`
   - Key Type: `ED25519` (atau `RSA` 4096)
   - Passphrase: **kosongkan** (agar GitHub Actions bisa login otomatis)
3. Kembali ke daftar Public Keys → klik **Manage** pada `github-deploy` → klik **Authorize**.
4. Di daftar Private Keys → klik **View/Download** pada `github-deploy` → salin seluruh isi private key (`-----BEGIN ... PRIVATE KEY-----` sampai `-----END ... PRIVATE KEY-----`).

---

## 2. Tambahkan 4 GitHub Secrets (di Repo Frontend & Backend)

Buka **GitHub Repo → Settings → Secrets and variables → Actions → New repository secret** (lakukan di kedua repo: `smofbar-bps` dan `backend-smofbar`):

| Secret Name | Nilai |
| --- | --- |
| `CPANEL_SSH_HOST` | Hostname / IP SSH server `venus` (mis. `babar.web.bps.go.id` atau IP server) |
| `CPANEL_SSH_PORT` | Port SSH cPanel (default `22`, ganti jika port khusus) |
| `CPANEL_SSH_USER` | `babarweb` |
| `CPANEL_SSH_KEY` | Isi lengkap private key `github-deploy` dari langkah 1 |

> Selama secrets ini belum diisi, workflow `deploy-cpanel.yml` akan otomatis *skip* dengan status hijau agar tidak mengganggu CI harian.

---

## 3. Persiapan Database & `.env` Backend (Sekali Saja di cPanel)

1. **MySQL Databases**: buat database (mis. `babarweb_smofbar`), user DB, password kuat, lalu **Add User To Database** (`ALL PRIVILEGES`).
2. Setelah workflow **Backend** jalan pertama kali (atau via File Manager), buat `/home/babarweb/backend-smofbar/.env`:

```env
APP_NAME=SMOFBAR-API
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://babar.web.bps.go.id/smofbar-api
APP_TIMEZONE=Asia/Jakarta
FRONTEND_URL=https://babar.web.bps.go.id/smofbar

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=babarweb_smofbar
DB_USERNAME=babarweb_smofbar
DB_PASSWORD=GANTI_PASSWORD_KUAT

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_DOMAIN=babar.web.bps.go.id
SESSION_PATH=/
SESSION_SECURE_COOKIE=true
SESSION_SAME_SITE=lax
SANCTUM_STATEFUL_DOMAINS=babar.web.bps.go.id
TRUSTED_PROXIES=*

FILESYSTEM_DISK=local
CACHE_STORE=file
QUEUE_CONNECTION=sync
AUTH_ONBOARDING=temp_password
SESSION_ABSOLUTE_HOURS=8
```

3. Buat file `/home/babarweb/public_html/smofbar-api/index.php`:

```php
<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

if (file_exists($maintenance = __DIR__.'/../../backend-smofbar/storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/../../backend-smofbar/vendor/autoload.php';

/** @var Application $app */
$app = require_once __DIR__.'/../../backend-smofbar/bootstrap/app.php';

$app->handleRequest(Request::capture());
```

4. Buat file `/home/babarweb/public_html/smofbar-api/.htaccess`:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On
    RewriteBase /smofbar-api/

    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

5. Jalankan sekali di **Terminal cPanel**:

```bash
cd ~/backend-smofbar
php artisan key:generate
php artisan migrate --force
php artisan db:seed --force
php artisan config:cache && php artisan route:cache && php artisan view:cache
```

---

## 4. Deploy Berikutnya 100% Otomatis

Setelah langkah 1–3 selesai:
- Setiap merge/push ke `main` di **Frontend** → otomatis build dengan `VITE_BASE_PATH=/smofbar/` + `VITE_API_URL=https://babar.web.bps.go.id/smofbar-api` dan `rsync` ke `/home/babarweb/public_html/smofbar/`.
- Setiap merge/push ke `main` di **Backend** → otomatis `composer install --no-dev`, `rsync` ke `/home/babarweb/backend-smofbar/`, dan jalankan `php artisan migrate --force` + cache refresh.
- Juga bisa dipicu manual kapan saja dari tab **GitHub Actions → Deploy ... to cPanel (SSH) → Run workflow**.
