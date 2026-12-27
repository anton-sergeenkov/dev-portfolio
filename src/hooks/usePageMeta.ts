import { useEffect } from "react"

const TITLE = "Anton Sergeenkov. Frontend Developer (React / Vue)"

// Заголовок вкладки и описание страницы. Начальные значения — в index.html:
// их видят те, кто не выполняет JS, например превью ссылок в мессенджерах
export const usePageMeta = (description: string, title = TITLE) => {
  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
  }, [description, title])
}
