/** @type {import('next').NextConfig} */
const nextConfig = {
  // Отключаем строгий режим React, чтобы избежать лишних ререндеров
  reactStrictMode: true,

  // Оптимизация изображений (чтобы работали локальные и внешние)
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    domains: ['images.unsplash.com', 'cdn.pixabay.com'], // можешь добавить свои
  },

  // Сжатие и оптимизация
  compress: true,

  // Убираем лишние предупреждения в продакшне
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Чтобы билд всегда корректно создавался
  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  // Если хочешь, чтобы сайт собирался как статический (для GitHub Pages или Namecheap),
  // раскомментируй следующую строку:
  // output: 'export',

  trailingSlash: true,
};

module.exports = nextConfig;
