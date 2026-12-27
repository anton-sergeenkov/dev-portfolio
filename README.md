# Портфолио

https://anton-sergeenkov.vercel.app

React, TypeScript, Vite, React Router. Компоненты — из [nordmann-ui](https://www.npmjs.com/package/nordmann-ui).

## Команды

```bash
npm run dev      # разработка на http://localhost:5173
npm run build    # проверка типов и сборка в dist
npm run preview  # посмотреть собранный сайт
npm run lint     # ESLint вместе с Prettier
npm run format   # форматирование Prettier
npm run ui:local # подключить локальную nordmann-ui
npm run push     # коммит и отправка на GitHub
```

## Структура

```
public/          файлы, доступные по прямой ссылке: cv/cv-en.pdf, cv/cv-ru.pdf, favicon.ico
src/
  router.tsx     страницы и их адреса
  routes/        пункты меню и ссылки на CV
  pages/         страницы: Home, Stack, Qr, NotFound
  components/    Layout (провайдер, шапка, футер), Header, Footer, RouterLink
  data/          контакты, соцсети, стек
  hooks/         usePageMeta — заголовок вкладки и описание страницы
@source/         исходники картинок, в сборку не попадают
```

## Как сделать

**Обновить CV** — заменить файл в `public/cv`, имя оставить прежним: `/cv/cv-en.pdf`, `/cv/cv-ru.pdf`.

**Добавить страницу** — создать её в `src/pages`, указать адрес в `src/router.tsx`. Если она нужна в меню, добавить пункт с тем же адресом в `src/routes/routes.tsx`.

**Поменять адрес сайта или соцсети** — исправить `src/data/contacts.ts` и заново создать QR-код: адрес записан внутри картинки. Как это сделать — в комментарии в `src/pages/Qr/components/SectionStarter/data/qr.tsx`.

## Локальная nordmann-ui

Нужна, чтобы видеть изменения ui-kit на сайте без публикации в npm. Папка `nordmann-ui` должна лежать рядом с проектом, в ней должен быть выполнен `npm i`.

**Включить** (один раз):

```bash
npm run ui:local
```

**Запустить в двух терминалах:**

```bash
npm run build:watch # в nordmann-ui
npm run dev         # здесь
```

При запуске появится строка `- nordmann-ui: локальная версия …`.

**Выключить** — вернуть пакет из npm:

```bash
npm i
```

- `package.json` и `package-lock.json` при этом не меняются
- Любой `npm i` возвращает пакет из npm. После него снова выполнить `npm run ui:local`
- Vercel всегда собирает сайт с пакетом из npm. Чтобы изменения ui-kit попали на сайт, нужно опубликовать пакет и выполнить `npm i nordmann-ui@latest --prefer-online`

## Деплой

Vercel собирает сайт сам после отправки изменений на GitHub. В `vercel.json` все адреса, кроме файлов, ведут на `index.html`: страницы открывает React Router.
