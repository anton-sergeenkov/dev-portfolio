import type { IUiProjectCardsItem } from "nordmann-ui"

import coverLetscode from "./img/letscode.svg"
import coverBerserker from "./img/berserker.svg"
import coverHabr from "./img/habr.svg"
import coverHike from "./img/hike.svg"
import coverJedicoffee from "./img/jedicoffee.svg"
import coverNordmann from "./img/nordmann.svg"
import coverUikit from "./img/ui-kit.svg"
import coverJediPanda from "./img/jedi-panda.svg"
import coverNordicRunes from "./img/nordic-runes.svg"

export const LIST_PROJECTS_DEV: IUiProjectCardsItem[] = [
  {
    title: "Let's Code School",
    href: "https://letscode-dev.vercel.app",
    src: coverLetscode,
    description:
      "Educational project: frontend development courses and mentoring",
    links: [
      { label: "Website", href: "https://letscode-dev.vercel.app" },
      { label: "YouTube", href: "https://www.youtube.com/c/letscode-dev" },
    ],
  },
  {
    title: "Nordmann Ui-Kit",
    href: "https://nordmann-ui.vercel.app",
    src: coverUikit,
    description: "Ui-Kit for Developers",
    links: [
      {
        label: "StoryBook",
        href: "https://nordmann-ui.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/anton-sergeenkov/nordmann-ui",
      },
      {
        label: "NPM",
        href: "https://www.npmjs.com/package/nordmann-ui",
      },
    ],
  },
  {
    title: "Jedi Panda Game",
    href: "https://jedi-panda-game.vercel.app",
    src: coverJediPanda,
    description:
      "A pixelated action platformer in the browser about a ronin panda with a lightsaber",
    links: [
      {
        label: "Game Online",
        href: "https://jedi-panda-game.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/anton-sergeenkov/jedi-panda-game",
      },
    ],
  },
  {
    title: "Nordmann VSCode Themes",
    href: "https://open-vsx.org/namespace/nordmann",
    src: coverNordmann,
    description: "Color themes for VSCode",
    links: [
      {
        label: "Themes OpenVSX",
        href: "https://open-vsx.org/namespace/nordmann",
      },
      {
        label: "GitHub",
        href: "https://github.com/anton-sergeenkov/vscode-theme-nordmann",
      },
    ],
  },
  {
    title: "Nordic Runes Font",
    href: "https://anton-sergeenkov.github.io/nordic-runes-font/",
    src: coverNordicRunes,
    description: "A runic display font for large lettering",
    links: [
      {
        label: "Website",
        href: "https://anton-sergeenkov.github.io/nordic-runes-font/",
      },
      {
        label: "GitHub",
        href: "https://github.com/anton-sergeenkov/nordic-runes-font",
      },
    ],
  },
  {
    title: "Habr Publications",
    href: "https://habr.com/ru/users/anton-sergeenkov/articles/",
    src: coverHabr,
    description: "Development publications on website Habr",
    links: [
      {
        label: "Habr",
        href: "https://habr.com/ru/users/anton-sergeenkov/articles/",
      },
    ],
  },
]

export const LIST_PROJECTS_FUN: IUiProjectCardsItem[] = [
  {
    title: "Berserker Blog",
    // Адрес с www: ссылки на https://dzen.ru скрывают блокировщики рекламы,
    // и карточка остаётся без картинки и ссылки. На localhost этого не видно
    href: "https://www.dzen.ru/berserker",
    src: coverBerserker,
    description: "Blog about Scandinavian and Slavic mythology",
    links: [{ label: "Yandex Dzen", href: "https://www.dzen.ru/berserker" }],
  },
  {
    title: "Hike 'n' Ride",
    href: "https://t.me/hike_n_ride",
    src: coverHike,
    description: "A project about traveling, hiking and mountains",
    links: [
      {
        label: "Telegram Channel",
        href: "https://t.me/hike_n_ride",
      },
    ],
  },
  {
    title: "Jedi Coffee",
    href: "https://www.instagram.com/jedi.coffee/",
    src: coverJedicoffee,
    description: "I'm just taking pictures of coffee cups",
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/jedi.coffee/",
      },
    ],
  },
]
