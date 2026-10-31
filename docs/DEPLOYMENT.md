# Sheba Solutions - cPanel Production Deployment Guide

This guide is designed for **cPanel hosting environments without a background Node.js process**. The application is pre-compiled into static production assets (`public/build`), meaning the server only requires standard PHP 8.2+ and MySQL.

---

## 1. Prerequisites Checklist

### 1.1 PHP Version & Required Extensions
Ensure your cPanel account uses **PHP 8.2 or PHP 8.3** via **cPanel > Select PHP Version**.
Verify the following extensions are enabled:
- [x] `bcmath`
- [x] `ctype`
- [x] `curl`
- [x] `dom` / `xml`
- [x] `fileinfo`
- [x] `gd`
- [x] `json`
- [x] `mbstring`
- [x] `openssl`
- [x] `pcre`
- [x] `pdo_mysql`
- [x] `tokenizer`

### 1.2 PHP INI Directives
Set in **cPanel > MultiPHP INI Editor**:
```ini
upload_max_filesize = 32M
post_max_size = 32M
memory_limit = 256M
max_execution_time = 120
```

---

## 2. Directory Structure on cPanel

For security, the Laravel core code must reside **outside** of `public_html` so that configuration files, logs, and database credentials cannot be accessed directly via a web browser.

```
/home/username/
├── sheba_website/            <-- All Laravel backend code, app, vendor, storage
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── resources/
│   ├── routes/
│   ├── storage/
│   ├── vendor/
│   ├── .env                  <-- Production environment file
│   └── artisan
│
└── public_html/              <-- ONLY the contents of public/
    ├── build/                <-- Static Vite assets (CSS, JS, manifest)
    ├── uploads/              <-- Media library uploads (writable)
    ├── .htaccess             <-- Gzip, caching, and URL rewriting rules
    ├── index.php             <-- Front controller
    ├── robots.txt
    └── favicon.ico
```

---

## 3. Step-by-Step Installation

### Step 1: Create MySQL Database & User
1. Go to **cPanel > MySQL® Databases**.
2. Create a database: e.g. `username_sheba_db`.
3. Create a user: e.g. `username_sheba_usr` with a strong password.
4. Add User to Database with **ALL PRIVILEGES**.

### Step 2: Upload Files
1. In your local repository, run:
   ```bash
   npm run build
   composer install --no-dev --optimize-autoloader
   ```
2. Compress the project into a `.zip` archive (excluding `node_modules` and `.git`).
3. In **cPanel > File Manager**, upload the archive to `/home/username/`.
4. Extract the archive into `/home/username/sheba_website`.
5. Move the contents of `/home/username/sheba_website/public/` directly into `/home/username/public_html/`.

### Step 3: Connect `public_html/index.php` to Core
Edit `/home/username/public_html/index.php`:
```php
// Update the autoload and bootstrap paths:
require __DIR__.'/../sheba_website/vendor/autoload.php';

$app = require_once __DIR__.'/../sheba_website/bootstrap/app.php';
```

### Step 4: Configure `.env`
Create `/home/username/sheba_website/.env`:
```env
APP_NAME="Sheba Solutions"
APP_ENV=production
APP_KEY=base64:... # Generate via 'php artisan key:generate'
APP_DEBUG=false
APP_URL=https://yourdomain.com

LOG_CHANNEL=daily
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=username_sheba_db
DB_USERNAME=username_sheba_usr
DB_PASSWORD="your_strong_password"

BROADCAST_CONNECTION=log
CACHE_STORE=file
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

# Anthropic Claude API (optional - system falls back to internal knowledge if unset)
CLAUDE_API_KEY=""

# WhatsApp Business Escalation
WHATSAPP_NUMBER="251911000000"
```

### Step 5: Run Database Migrations & Initial Data
Via **cPanel Terminal** (or SSH):
```bash
cd /home/username/sheba_website
php artisan migrate --force
php artisan db:seed --force
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Step 6: Fix Permissions
In cPanel File Manager:
- Ensure `/home/username/sheba_website/storage` is writable (`chmod 775`).
- Ensure `/home/username/sheba_website/bootstrap/cache` is writable (`chmod 775`).
- Ensure `/home/username/public_html/uploads` is writable (`chmod 775`).

---

## 4. Setting Up Scheduled Cron Jobs

To ensure automatic lead cleanup, sitemap regeneration, and background tasks:
1. Go to **cPanel > Cron Jobs**.
2. Set frequency to **Every Minute (`* * * * *`)**.
3. Command:
   ```bash
   /usr/local/bin/php /home/username/sheba_website/artisan schedule:run >> /dev/null 2>&1
   ```

---

## 5. SSL & Security

1. Enable **AutoSSL** in **cPanel > SSL/TLS Status** for your primary domain and `www`.
2. The included `.htaccess` automatically redirects all HTTP traffic to HTTPS.
3. Access administrative backend at `https://yourdomain.com/admin/login`.
   - Default credentials: `admin@shebasolutions.com` // `password`
   - Immediately change password and configure TOTP 2FA under `/admin/security`.
