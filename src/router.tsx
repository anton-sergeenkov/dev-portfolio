import { createBrowserRouter } from "react-router"

import Layout from "@/components/Layout"
import Home from "@/pages/Home"
import NotFound from "@/pages/NotFound"
import Qr from "@/pages/Qr"
import Stack from "@/pages/Stack"

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/stack", element: <Stack /> },
      { path: "/qr", element: <Qr /> },
      { path: "*", element: <NotFound /> },
    ],
  },
])
