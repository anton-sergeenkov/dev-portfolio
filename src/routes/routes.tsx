import { QrCode, Stack, User } from "@phosphor-icons/react"
import type { IUiNavDropdownItem, IUiNavMenuItem } from "nordmann-ui"

import { LIST_CONTACTS } from "@/data/contacts"

// Меню в шапке. Сами страницы — в router.tsx, пути должны совпадать:
// по текущему адресу подсвечивается активный пункт.
// leftSection видна только в мобильном меню «Menu»
export const ROUTES: IUiNavMenuItem[] = [
  {
    label: "Profile",
    href: "/",
    leftSection: <User />,
  },
  {
    label: "Technologies Stack",
    href: "/stack",
    leftSection: <Stack />,
  },
  {
    label: "QR Codes",
    href: "/qr",
    leftSection: <QrCode />,
  },
]

// CV — меню в шапке и на первом экране главной, со значком типа файла
export const ROUTES_CV: IUiNavDropdownItem[] = [
  {
    label: "English version",
    href: LIST_CONTACTS.cv_en.url,
    rightSection: "pdf",
  },
  {
    label: "Russian version",
    href: LIST_CONTACTS.cv_ru.url,
    rightSection: "pdf",
  },
]
