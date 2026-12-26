// quiet: dotenv 17+ пишет в консоль при каждом вызове config()
require("dotenv").config({ quiet: true })

const fs = require("node:fs")
const path = require("node:path")

// nordmann-ui подключён локально (npm run ui:local): node_modules/nordmann-ui —
// ссылка на соседнюю папку ../nordmann-ui, а не пакет из npm.
// Подробнее: nordmann-ui/docs/docs/Local Package.mdx
const NORDMANN_UI_DIR = path.join(__dirname, "node_modules", "nordmann-ui")
const isNordmannUiLinked = (() => {
  try {
    return fs.lstatSync(NORDMANN_UI_DIR).isSymbolicLink()
  } catch {
    return false
  }
})()

// Сообщение один раз за запуск: дочерние процессы сборки наследуют переменную
if (isNordmannUiLinked && !process.env.NORDMANN_UI_LINKED_NOTICE) {
  process.env.NORDMANN_UI_LINKED_NOTICE = "1"
  console.log(
    `- nordmann-ui: локальная версия ${fs.realpathSync(NORDMANN_UI_DIR)}`,
  )
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Страница экспортируется как <путь>/index.html, адреса со слешем на конце: /stack/.
  // Next.js 16 кладёт рядом с каждой страницей папку с данными для предзагрузки
  // (stack/__next.*.txt). Без trailingSlash рядом оказались бы stack.html и папка stack/,
  // и статический хостинг (GitHub Pages) отвечал бы на /stack редиректом на /stack/
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // CSS подключается в порядке импорта: стили nordmann-ui из layout идут раньше
  // стилей страниц, и className страниц переопределяет стили компонентов.
  // Опция работает только со сборщиком webpack, поэтому dev и build запускаются
  // с флагом --webpack (в Next.js 16 по умолчанию Turbopack)
  experimental: {
    cssChunking: "strict",
  },
  webpack: (config) => {
    if (!isNordmannUiLinked) return config

    // Next.js считает node_modules неизменяемыми: не следит за файлами
    // и кэширует модули по версии пакета. Для ссылки на nordmann-ui — исключение,
    // иначе пересборка ../nordmann-ui/dist не видна без перезапуска и очистки .next.
    // Зависимости внутри пакета (nordmann-ui/node_modules) остаются неизменяемыми
    config.snapshot = {
      ...config.snapshot,
      managedPaths: [/^(.+?[\\/]node_modules[\\/](?!nordmann-ui(?:[\\/]|$)))/],
    }
    config.watchOptions = {
      ...config.watchOptions,
      // По умолчанию Next.js игнорирует **/node_modules/**, **/.git/**, **/.next/**
      ignored:
        /[\\/](?:\.git|\.next)(?:[\\/]|$)|[\\/]node_modules[\\/](?!nordmann-ui(?:[\\/]|$))|[\\/]node_modules[\\/]nordmann-ui[\\/]node_modules(?:[\\/]|$)/,
    }
    return config
  },
}

module.exports = nextConfig
