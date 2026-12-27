import { usePageMeta } from "@/hooks/usePageMeta"

import SectionStarter from "./components/SectionStarter"

const Qr: React.FC = () => {
  usePageMeta("QR Codes")

  return <SectionStarter />
}

export default Qr
