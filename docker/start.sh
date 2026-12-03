#!/usr/bin/env bash
set -euo pipefail

export PORT="${PORT:-10000}"

# Validate required runtime configuration before caching config or starting services
if [ -z "${APP_KEY:-}" ]; then
    echo "ERROR: APP_KEY environment variable is required and must be configured." >&2
    exit 1
fi

if [ "${DB_CONNECTION:-mongodb}" = "mongodb" ] && [ -z "${MONGODB_URI:-}" ]; then
    echo "ERROR: MONGODB_URI environment variable is required when DB_CONNECTION=mongodb." >&2
    exit 1
fi

# Render dynamic Nginx site config for Render's PORT
envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Ensure writable directories and storage symlink exist
mkdir -p \
    /var/www/html/storage/app/public/uploads/courses \
    /var/www/html/storage/app/public/uploads/mentor \
    /var/www/html/storage/app/public/uploads/seo \
    /var/www/html/storage/framework/cache/data \
    /var/www/html/storage/framework/sessions \
    /var/www/html/storage/framework/views \
    /var/www/html/storage/logs \
    /var/www/html/bootstrap/cache

chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

if [ ! -L /var/www/html/public/storage ]; then
    rm -rf /var/www/html/public/storage
    ln -s /var/www/html/storage/app/public /var/www/html/public/storage
fi

# Cache Laravel configuration, routes, and views using runtime environment variables
php /var/www/html/artisan config:cache
php /var/www/html/artisan route:cache
php /var/www/html/artisan view:cache

# Validate Nginx configuration before starting processes
nginx -t

# Start PHP-FPM in background (non-daemonized via -D is overridden when daemonize=no, so pass -F & trap)
php-fpm -F &
PHP_FPM_PID=$!

nginx -g 'daemon off;' &
NGINX_PID=$!

shutdown() {
    kill -TERM "$NGINX_PID" 2>/dev/null || true
    kill -TERM "$PHP_FPM_PID" 2>/dev/null || true
    wait "$NGINX_PID" "$PHP_FPM_PID" 2>/dev/null || true
    exit 0
}

trap shutdown SIGTERM SIGINT

wait -n "$PHP_FPM_PID" "$NGINX_PID"
shutdown
