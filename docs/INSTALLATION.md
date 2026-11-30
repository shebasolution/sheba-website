# Sheba Solutions – Self-Hosted Installation & cPanel Deployment Guide

This guide explains how to deploy and install **Sheba Solutions** on cPanel shared hosting, VPS, or dedicated servers using the built-in browser installation wizard—without manually editing `.env` files or running Artisan commands.

---

## 1. Minimum Hosting Requirements

- **Web Server**: Apache 2.4+ (`mod_rewrite` enabled) or Nginx
- **Database**: MySQL 5.7+ / MySQL 8.0+ or MariaDB 10.4+
- **RAM / Memory Limit**: Minimum 128 MB (`memory_limit >= 128M` recommended, `256M` preferred)
- **Disk Space**: ~200 MB free space (including bundled `vendor/` and compiled `public/build/` assets)
- **SSL**: AutoSSL / Let's Encrypt HTTPS certificate enabled in cPanel

## 2. Recommended PHP Version

- **Minimum**: PHP **8.2** (`^8.2` per `composer.json`)
- **Recommended**: PHP **8.2** or **8.3**

To switch PHP version in cPanel:
1. Open **cPanel &rarr; MultiPHP Manager**.
2. Check the box next to your domain.
3. Select **ea-php82** or **ea-php83** and click **Apply**.

## 3. Required & Recommended PHP Extensions

Verify these extensions in **cPanel &rarr; Select PHP Version (PHP Selector)**:

**Mandatory Extensions**
- `openssl`, `pdo`, `pdo_mysql`, `mbstring`, `tokenizer`, `xml`, `ctype`, `json`, `bcmath`, `fileinfo`, `curl`, `session`

**Recommended Extensions**
- `gd` or `imagick` (image resizing / QR support)
- `intl`, `zip`

## 4. cPanel Database Creation

1. Log in to cPanel and open **MySQL® Database Wizard**.
2. Create a **new empty database** (e.g., `cpuser_sheba`).
3. Create a **database user** with a strong password (e.g., `cpuser_shebaadmin`). Special characters like `#`, `$`, `@` are safely escaped by the installer.
4. On the Privileges step, check **ALL PRIVILEGES** and save.
5. Note down:
   - Host: `localhost`
   - Port: `3306`
   - Full Database Name (including cPanel prefix)
   - Full Database Username (including cPanel prefix)
   - Password

## 5. ZIP Upload & Extraction

1. Open **cPanel &rarr; File Manager**.
2. Navigate to your target directory (see Section 6 below).
3. Click **Upload** and select `sheba-solutions-cpanel.zip`.
4. Right-click the ZIP file and select **Extract**.
5. Delete the `.zip` archive after extraction completes.

## 6. Domain Document Root Configuration

### Option A: Separate Core Directory (Recommended)
Where cPanel lets you set a custom Document Root (**cPanel &rarr; Domains &rarr; Manage &rarr; New Document Root**):
```text
/home/CPANEL_USER/sheba_app/
    ├── app/
    ├── bootstrap/
    ├── config/
    ├── database/
    ├── public/          <-- Point Domain Document Root here
    ├── resources/
    ├── routes/
    ├── storage/
    ├── vendor/
    └── artisan
```
Or split into `/home/CPANEL_USER/sheba_app/` and `/home/CPANEL_USER/public_html/` (updating `require __DIR__.'/../sheba_app/vendor/autoload.php'` and `bootstrap/app.php` inside `public_html/index.php`).

### Option B: Standard `public_html/` Shared Hosting
If your host forces `/home/CPANEL_USER/public_html/`, extract the archive directly inside `public_html/`. The bundled root `.htaccess` automatically blocks direct HTTP requests to `.env`, `storage/`, `vendor/`, `app/`, `.git/`, and `composer.*`, while routing visitor requests cleanly into `public/`.

## 7. Browser-Based Installation Walkthrough

1. Open `https://yourdomain.com` in your browser.
2. You are automatically redirected to `https://yourdomain.com/install`.
3. **Step 1 (Welcome)**: Review version details and click **Start Installation**.
4. **Step 2 (Requirements Check)**: Confirm all mandatory PHP, extension, permission, and dependency checks show **Passed**. Fix any failed item via cPanel before clicking **Continue**.
5. **Step 3 (Database Configuration)**: Enter your cPanel host (`localhost`), port (`3306`), database name, username, and password, then click **Test Database Connection**. Proceed once verified against an empty database.
6. **Step 4 (Application Configuration)**: Confirm Application Name, Application URL (`https://yourdomain.com`), Environment (`production`), Timezone, Locale (`en` / `am`), and Debug Mode (`false`).
7. **Step 5 (Administrator Account)**: Create your initial `super_admin` user with a strong password (min 8 characters, uppercase, lowercase, number, symbol).
8. **Step 6 (Installation Execution)**: Click **Install Sheba Solutions**. The installer generates a fresh `APP_KEY`, writes `.env`, runs `migrate --force`, seeds essential system tables/roles/settings/offerings, creates the admin account, attempts `storage:link`, clears caches, and writes `storage/app/installed.lock`.
9. **Step 7 (Complete)**: Click **Continue to Login** and sign in at `/admin/login`. Revisiting `/install` afterward will display **"Sheba Solutions is already installed."**

## 8. File Permission Requirements

| Path | Permission | Purpose |
| :--- | :--- | :--- |
| `storage/` (recursive) | `0755` (or `0775`) | Sessions, views, logs, uploads, `installed.lock` |
| `bootstrap/cache/` | `0755` | Framework bootstrap cache |
| `public/uploads/` | `0755` | Logo, product, and media uploads |
| `.env` (after install) | `0640` | Database credentials & `APP_KEY` |

## 9. Composer Dependency Troubleshooting

The official distribution ZIP already bundles production `vendor/` dependencies so **no Composer CLI is required**. If you uploaded source-only files without `vendor/`, open **cPanel &rarr; Terminal** (or SSH) in the app root and run:

```bash
composer install --no-dev --optimize-autoloader
```

## 10. Common Installation Errors

- **500 Internal Server Error on first visit**: Switch PHP to **8.2** or **8.3** in MultiPHP Manager and confirm `.htaccess` `mod_rewrite` is enabled.
- **Database Access Denied (1045)**: Confirm the cPanel database user was added to the database with **ALL PRIVILEGES**.
- **Database already contains live data**: Fresh installation refuses to overwrite an existing database. Create an empty database or restore via backup.
- **Storage symlink skipped (`symlink()` disabled)**: On hosts disabling `symlink()`, logo/product uploads in `public/uploads/` work automatically without symlinks. If you have terminal access, run:
  ```bash
  php artisan storage:link
  ```

## 11. Post-Installation Security Checklist

- Sign in to `/admin/login` and enable **Two-Factor Authentication (2FA)** under **Admin &rarr; Security & 2FA**.
- Confirm `APP_DEBUG=false` and `APP_ENV=production` inside `.env`.
- Confirm `https://yourdomain.com/.env` and `https://yourdomain.com/storage/app/installed.lock` return **403/404** (never readable in browser).
- Configure optional AI API keys (`AI_PROVIDER`, `CLAUDE_API_KEY`, `OPENAI_API_KEY`) in **Admin &rarr; Sheba AI Center** or `.env`.

## 12. Backup & Restore Instructions (cPanel Terminal / SSH)

**Create Backup**
```bash
# 1. Export MySQL database
mysqldump -u CPANEL_DB_USER -p CPANEL_DB_NAME > backup_$(date +%F).sql

# 2. Archive .env, uploads, and installation lock
tar -czf sheba_files_backup_$(date +%F).tar.gz .env public/uploads storage/app/installed.lock storage/app/public
```

**Restore Backup**
```bash
# 1. Restore MySQL database
mysql -u CPANEL_DB_USER -p CPANEL_DB_NAME < backup_YYYY-MM-DD.sql

# 2. Restore files and clear caches
tar -xzf sheba_files_backup_YYYY-MM-DD.tar.gz
php artisan optimize:clear
```

