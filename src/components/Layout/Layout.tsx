import { Outlet, ScrollRestoration, useLocation } from "react-router"
import { UiPage, UiProvider } from "nordmann-ui"

import Footer from "@/components/Footer"
import Header from "@/components/Header"
import RouterLink from "@/components/RouterLink"

// Общая часть всех страниц: провайдер ui-kit, шапка и футер.
// nordmann-ui не зависит от роутера: ссылку и текущий путь передаёт приложение.
// По ним работают переходы без перезагрузки и активный пункт меню
const Layout: React.FC = () => {
  const { pathname } = useLocation()

  return (
    // /stack/ — та же страница, что /stack: слеш на конце не мешает меню
    <UiProvider
      linkComponent={RouterLink}
      pathname={pathname.replace(/(.)\/+$/, "$1")}
    >
      <UiPage header={<Header />} footer={<Footer />}>
        <Outlet />
      </UiPage>

      <ScrollRestoration />
    </UiProvider>
  )
}

export default Layout
