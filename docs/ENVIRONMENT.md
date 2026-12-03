# Dream2Dev Environment Variables

> Never commit `.env`, `.env.production`, or `atlas-credentials.env` to Git. Keep all secrets out of source control and logs.

| Variable                | Description                                                       | Local / Dev Default     | Production Recommended                    |
| ----------------------- | ----------------------------------------------------------------- | ----------------------- | ----------------------------------------- |
| `APP_NAME`              | Application display name                                          | `Dream2Dev`             | `Dream2Dev`                               |
| `APP_ENV`               | Runtime environment (`local`, `production`, `testing`)            | `local`                 | `production`                              |
| `APP_KEY`               | Laravel 32-byte encryption key (`php artisan key:generate`)       | Generated locally       | Unique generated key                      |
| `APP_DEBUG`             | Enable detailed error output                                      | `true`                  | **`false`**                               |
| `APP_URL`               | Canonical application URL (used for sitemap & OG links)           | `http://localhost:8000` | `https://dream2dev.in` (your HTTPS URL)   |
| `AUTH_GUARD`            | Default auth guard                                                | `admin`                 | `admin`                                   |
| `AUTH_PASSWORD_BROKER`  | Default password broker                                           | `admins`                | `admins`                                  |
| `DB_CONNECTION`         | Primary Laravel database driver                                   | `mongodb`               | `mongodb`                                 |
| `MONGODB_URI`           | MongoDB Atlas SRV connection string (secret — set only in `.env`) | `mongodb+srv://...`     | `mongodb+srv://...`                       |
| `MONGODB_DATABASE`      | Primary MongoDB database name                                     | `dream2dev`             | `dream2dev`                               |
| `MONGODB_TEST_DATABASE` | Isolated MongoDB database name used by automated tests            | `dream2dev_test`        | `dream2dev_test` (CI/staging only)        |
| `SESSION_DRIVER`        | Session storage backend (`mongodb` or `array` in tests)           | `mongodb`               | `mongodb`                                 |
| `SESSION_CONNECTION`    | Database connection name used for sessions                        | `mongodb`               | `mongodb`                                 |
| `SESSION_LIFETIME`      | Session idle timeout in minutes                                   | `120`                   | `120`                                     |
| `SESSION_ENCRYPT`       | Encrypt session payloads at rest                                  | `false`                 | **`true`**                                |
| `SESSION_HTTP_ONLY`     | Prevent client JavaScript access to session cookie                | `true`                  | **`true`**                                |
| `SESSION_SAME_SITE`     | Same-site cookie policy                                           | `lax`                   | `lax`                                     |
| `SESSION_SECURE_COOKIE` | Transmit session cookies over HTTPS only                          | `false`                 | **`true`**                                |
| `CACHE_STORE`           | Cache & rate-limiter backend (`mongodb` or `array` in tests)      | `mongodb`               | `mongodb`                                 |
| `QUEUE_CONNECTION`      | Queue driver (`sync` for local dev, `mongodb` for async worker)   | `sync`                  | `mongodb`                                 |
| `FILESYSTEM_DISK`       | Default local disk for non-public storage                         | `local`                 | `local` (uploads stored on `public` disk) |
| `LOG_LEVEL`             | Minimum application log level                                     | `debug`                 | `warning` or `error`                      |
| `MAIL_MAILER`           | Mail transport driver                                             | `log`                   | Configured SMTP/SES provider              |
| `MAIL_FROM_ADDRESS`     | Sender address for outbound notifications                         | `hello@example.com`     | Verified domain address                   |
| `MAIL_FROM_NAME`        | Sender display name                                               | `"${APP_NAME}"`         | `"${APP_NAME}"`                           |
| `VITE_APP_NAME`         | App name exposed to Vite/React frontend                           | `"${APP_NAME}"`         | `"${APP_NAME}"`                           |

## Public File Storage

Admin-uploaded course thumbnails, mentor portraits, and Open Graph images are stored under `storage/app/public/uploads/` and served at `/storage/uploads/...`. Ensure the symbolic link is created in every environment:

```bash
php artisan storage:link
```
