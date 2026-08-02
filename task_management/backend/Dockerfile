FROM php:8.3-fpm

WORKDIR /var/www

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    zip \
    curl \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libzip-dev \
    libonig-dev \
    libxml2-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install \
        pdo \
        pdo_mysql \
        mbstring \
        zip \
        gd \
        bcmath


# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer


COPY . .


RUN composer install \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader


RUN chown -R www-data:www-data \
    storage \
    bootstrap/cache


EXPOSE 9000


CMD ["php-fpm"]