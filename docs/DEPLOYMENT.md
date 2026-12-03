# Dream2Dev Production Deployment & Operations Guide

## 1. Server & Runtime Requirements

- **PHP:** `8.5+` with extensions: `mongodb`, `openssl`, `mbstring`, `pdo`, `tokenizer`, `xml`, `ctype`, `json`, `fileinfo`
- **Node.js:** `22+` (build step only, to compile Vite assets)
- **Web Server:** Nginx or Apache forwarding to PHP-FPM (`public/` as document root)
- **Database:** MongoDB Atlas (M0+ or dedicated cluster) with TLS enabled

## 2. MongoDB Atlas Configuration Checklist

1. **Network Access:** Restrict IP Access List to your production application server's static outbound IP(s). Never leave `0.0.0.0/0` open in production.
2. **Database User:** Create a dedicated least-privilege database user (`readWrite` on the `dream2dev` database only).
3. **TLS Verification:** Keep TLS enabled in `MONGODB_URI` (`mongodb+srv://...`); never disable certificate verification.
4. **Indexes:** Run index synchronization on deployment:
    ```bash
    php artisan mongodb:indexes
    ```

## 3. Production `.env` Checklist

Verify the following settings before starting traffic:

```dotenv
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.example

DB_CONNECTION=mongodb
MONGODB_URI="mongodb+srv://..."
MONGODB_DATABASE=dream2dev

SESSION_DRIVER=mongodb
SESSION_CONNECTION=mongodb
SESSION_ENCRYPT=true
SESSION_HTTP_ONLY=true
SESSION_SAME_SITE=lax
SESSION_SECURE_COOKIE=true

CACHE_STORE=mongodb
QUEUE_CONNECTION=mongodb
LOG_LEVEL=warning
```

## 4. Build, Permissions & Deployment Steps

```bash
# 1. Install backend dependencies without dev packages
composer install --no-dev --optimize-autoloader

# 2. Install frontend dependencies & build production assets
npm ci
npm run build

# 3. Create public storage symlink for CMS image uploads
php artisan storage:link

# 4. Ensure MongoDB indexes & initial non-admin seed data (idempotent)
php artisan mongodb:indexes
php artisan db:seed --force

# 5. Cache framework configuration & routes
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 6. Create initial administrator interactively (once)
php artisan admin:create
```

### Directory Permissions

Ensure the PHP-FPM process user owns or has write permissions on:

- `storage/` (including `storage/app/public/uploads`, `storage/framework`, `storage/logs`)
- `bootstrap/cache/`

## 5. Security & Rate-Limiting Verification

- Public registration (`/register`, `/login`, `/dashboard`, `/settings/*`) is disabled (`404`).
- Admin routes (`/admin/*`) require the `admin` MongoDB session guard and `is_active === true`.
- Rate limiters protect `POST /enquiries` (`5/min`, `15/hour`), `POST /admin/login` (`5/min` per email+IP, `15/min` per IP), and 2FA challenge/confirmation endpoints (`5/min` per session+IP).
- Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, HTTPS/HSTS) should be enforced at the reverse proxy (Nginx/Cloudflare).

## 6. Backup & Restore Recommendations

- Enable **MongoDB Atlas Continuous Cloud Backups** or scheduled snapshots on your Atlas cluster.
- Periodic logical export example (`mongodump` / `mongorestore`):
    ```bash
    mongodump --uri="$MONGODB_URI" --db=dream2dev --out=/secure/backups/dream2dev-$(date +%F)
    ```
- Back up `storage/app/public/uploads/` alongside database backups so uploaded course/mentor images remain consistent with document URLs.

## 7. Known Limitations & Planned Scope

- **v1 Intentional Boundaries:** No student login, payments, LMS video progress tracking, certificates, or quizzes.
- **Image Uploads:** Stored on the local `public` filesystem disk (`storage/app/public/uploads/`); multi-node horizontal scaling should switch `ImageUpload` to an S3-compatible object storage disk.
- **Phase 8 Pending:** Full end-to-end security penetration & QA certification is scheduled as Phase 8.
