import { lstatSync, realpathSync } from "node:fs"
import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const getPath = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// nordmann-ui подключён локально (npm run ui:local): node_modules/nordmann-ui —
// ссылка на соседнюю папку ../nordmann-ui, а не пакет из npm.
// Подробнее: README.md
const NORDMANN_UI_DIR = getPath("./node_modules/nordmann-ui")
const isNordmannUiLinked =
  lstatSync(NORDMANN_UI_DIR, { throwIfNoEntry: false })?.isSymbolicLink() ??
  false

if (isNordmannUiLinked) {
  console.log(
    `- nordmann-ui: локальная версия ${realpathSync(NORDMANN_UI_DIR)}`,
  )
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": getPath("./src") },
    // У локальной nordmann-ui в node_modules свой React, а два экземпляра React
    // на странице не работают: всегда берём тот, что в приложении
    dedupe: ["react", "react-dom"],
  },
  server: {
    // Dev-сервер отдаёт файлы только из папки проекта — разрешаем и папку ui-kit
    fs: { allow: isNordmannUiLinked ? [".", "../nordmann-ui"] : ["."] },
  },
})
