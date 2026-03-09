FROM php:8.2-apache
RUN apt-get update && apt-get install -y iputils-ping && rm -rf /var/lib/apt/lists/*
COPY index.php /var/www/html/
EXPOSE 80
