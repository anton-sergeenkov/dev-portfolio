import { usePageMeta } from "@/hooks/usePageMeta"

import SectionStarter from "./components/SectionStarter"

const Stack: React.FC = () => {
  usePageMeta("Technologies Stack")

  return <SectionStarter />
}

export default Stack
