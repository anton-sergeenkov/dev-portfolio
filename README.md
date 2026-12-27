# Портфолио

## Ссылки

- https://anton-sergeenkov.vercel.app - Приложение
- https://www.npmjs.com/package/nordmann-ui - Ui-Kit Nordmann UI

---

## Команды

```bash
npm run dev      # Разработка на http://localhost:5173
npm run build    # Проверка типов и сборка в dist
npm run preview  # Посмотреть собранный сайт
npm run lint     # ESLint вместе с Prettier
npm run format   # Форматирование Prettier
npm run ui:local # Подключить локальную nordmann-ui
npm run commit   # Локальный коммит в Git
npm run push     # Коммит и отправка на GitHub
```

---

## Структура

```
├─ public/         # Файлы, доступные по прямой ссылке
├─ src/            # Код приложения
│  ├─ routes/      # Пункты меню и ссылки на CV
│  ├─ pages/       # Страницы
│  ├─ components/  # Общие компоненты
│  ├─ data/        # Контакты, соцсети, стек
│  └─ hooks/       # React-хуки
└─ @source/        # Исходники картинок, в сборку не попадают
```

---

## Деплой

- Vercel собирает сайт сам после отправки изменений на GitHub. В `vercel.json` все адреса, кроме файлов, ведут на `index.html`: страницы открывает React Router.

---

## Инструкции

- **Обновить CV** — заменить файл в `public/cv`, имя оставить прежним: `/cv/cv-en.pdf`, `/cv/cv-ru.pdf`.
- **Добавить страницу** — создать её в `src/pages`, указать адрес в `src/router.tsx`. Если она нужна в меню, добавить пункт с тем же адресом в `src/routes/routes.tsx`.
- **Поменять адрес сайта или соцсети** — исправить `src/data/contacts.ts` и заново создать QR-код: адрес записан внутри картинки. Как это сделать — в комментарии в `src/pages/Qr/components/SectionStarter/data/qr.tsx`.
