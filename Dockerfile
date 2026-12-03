# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim AS node_base

FROM php:8.5-fpm-bookworm AS builder

WORKDIR /var/www/html

# Install system build dependencies and PHP extensions required by Laravel + MongoDB
# Note: opcache, mbstring, and xml are already built into php:8.5-fpm-bookworm core
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    pkg-config \
    libssl-dev \
    libzip-dev \
    libpng-dev \
    libjpeg62-turbo-dev \
    libwebp-dev \
    libfreetype6-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp \
    && docker-php-ext-install -j"$(nproc)" \
        bcmath \
        gd \
        pcntl \
        zip \
    && pecl install mongodb \
    && docker-php-ext-enable mongodb \
    && rm -rf /var/lib/apt/lists/* /tmp/pear

# Install Composer from official image
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Copy Node.js 22 LTS runtime for Vite production build
COPY --from=node_base /usr/local /usr/local

# Install Composer production dependencies first for optimal Docker layer caching
COPY composer.json composer.lock ./
RUN composer install \
    --no-dev \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader \
    --no-scripts

# Install frontend dependencies cleanly from lockfile
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source (excluding .env, credentials, tests, and local caches via .dockerignore)
COPY app ./app
COPY bootstrap ./bootstrap
COPY config ./config
COPY database ./database
COPY public ./public
COPY resources ./resources
COPY routes ./routes
COPY artisan vite.config.ts tsconfig.json components.json ./

# Ensure writable directories exist and run Composer autoload + Laravel package discovery
# using temporary build-only env vars (never persisted as image ENV or credentials)
RUN mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && APP_ENV=production \
       APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
       DB_CONNECTION=mongodb \
       MONGODB_URI=mongodb://127.0.0.1:27017 \
       CACHE_STORE=array \
       SESSION_DRIVER=array \
       LOG_CHANNEL=stderr \
       composer dump-autoload --optimize --no-dev

# Compile Vite + Wayfinder assets without connecting to external MongoDB during build
RUN APP_ENV=production \
    APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
    DB_CONNECTION=mongodb \
    MONGODB_URI=mongodb://127.0.0.1:27017 \
    CACHE_STORE=array \
    SESSION_DRIVER=array \
    LOG_CHANNEL=stderr \
    npm run build

# -----------------------------------------------------------------------------
# Production Runtime Stage (PHP 8.5 FPM + Nginx, tuned for Render Free 512MB RAM)
# -----------------------------------------------------------------------------
FROM php:8.5-fpm-bookworm AS runtime

WORKDIR /var/www/html

# Install runtime shared libraries, Nginx, and envsubst (gettext-base)
RUN apt-get update && apt-get install -y --no-install-recommends \
    nginx \
    gettext-base \
    ca-certificates \
    libssl3 \
    libzip4 \
    libpng16-16 \
    libjpeg62-turbo \
    libwebp7 \
    libfreetype6 \
    libxml2 \
    libonig5 \
    && rm -rf /var/lib/apt/lists/*

# Reuse compiled PHP extensions and INI enablement from builder stage
COPY --from=builder /usr/local/lib/php/extensions/ /usr/local/lib/php/extensions/
COPY --from=builder /usr/local/etc/php/conf.d/ /usr/local/etc/php/conf.d/

# Copy tuned PHP and PHP-FPM configurations
COPY docker/php.ini /usr/local/etc/php/conf.d/99-dream2dev.ini
COPY docker/php-fpm.conf /usr/local/etc/php-fpm.d/zz-dream2dev.conf

# Copy application source, production vendor/, and compiled Vite build
COPY --from=builder /var/www/html/app ./app
COPY --from=builder /var/www/html/bootstrap ./bootstrap
COPY --from=builder /var/www/html/config ./config
COPY --from=builder /var/www/html/database ./database
COPY --from=builder /var/www/html/public ./public
COPY --from=builder /var/www/html/resources ./resources
COPY --from=builder /var/www/html/routes ./routes
COPY --from=builder /var/www/html/vendor ./vendor
COPY --from=builder /var/www/html/artisan ./artisan
COPY --from=builder /var/www/html/composer.json ./composer.json
COPY --from=builder /var/www/html/composer.lock ./composer.lock

# Prepare Laravel writable directories and public storage symlink
RUN mkdir -p \
        storage/app/public/uploads/courses \
        storage/app/public/uploads/mentor \
        storage/app/public/uploads/seo \
        storage/framework/cache/data \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache \
    && rm -f public/storage \
    && ln -s /var/www/html/storage/app/public /var/www/html/public/storage \
    && chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

# Copy Nginx template and startup script
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY docker/start.sh /usr/local/bin/start.sh
RUN chmod +x /usr/local/bin/start.sh \
    && rm -f /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf

ENV PORT=10000

EXPOSE 10000

CMD ["/usr/local/bin/start.sh"]
